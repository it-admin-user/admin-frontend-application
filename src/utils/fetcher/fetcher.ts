import "server-only";

import { appEnv } from "@/config/env";
import { logColors, logger } from "@/utils/logger";
import { getAccessAndRefreshTokens } from "../common/server";
import { getRestFinalData } from "./utils";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RestFetchParameters {
  path: string;
  method?: HttpMethod;
  query?: Record<string, string | number | boolean | undefined>;
  payload?: Record<string, unknown>;
  needToConvertPayloadToNumber?: boolean;
  optionalAccessToken?: boolean;
  accessTokenFromFetcher?: string;
  needAccessToken?: boolean;
  noTimeout?: boolean;
  cacheConfig?: {
    revalidateTag?: string;
    revalidationTime?: number;
  };
}

interface RestFetchResult<T> {
  data: T | null;
  message: string;
  code: 0 | 1;
  statusCode: number | undefined;
}

// API success hone par backend ka response
interface ApiSuccessResponse<T> {
  data?: T;
  message?: string;
}

// API fail hone par backend ka response
interface ApiErrorResponse {
  message?: string;
  error?: unknown;
}

const TIMEOUT_MS: number = 10000;

// Sirf is file ke andar use hota hai. Bahar se get/post/put/patchFetcher use karo.
const restFetchHandler = async <T = never>(
  parameters: RestFetchParameters,
): Promise<RestFetchResult<T>> => {
  const {
    path,
    method = "GET",
    query = {},
    payload = {},
    needAccessToken = false,
    accessTokenFromFetcher = "",
    optionalAccessToken = false,
    noTimeout = false,
  } = parameters;

  const API_BASE_URL: string = appEnv.API_BASE_URL;
  let timeoutId: NodeJS.Timeout | undefined;

  try {
    let finalAccessToken: string = "";
    if (accessTokenFromFetcher) {
      finalAccessToken = accessTokenFromFetcher;
    } else if (needAccessToken || optionalAccessToken) {
      const { accessToken: fetchedToken } = await getAccessAndRefreshTokens();

      finalAccessToken = fetchedToken;
    }

    if (needAccessToken && !finalAccessToken) {
      logger.info(
        `API: ${method} ${API_BASE_URL}${path} skipped (no access token)`,
      );

      return getRestFinalData<T>({
        data: null,
        message: "Unauthorized",
        code: 0,
        statusCode: 401,
      });
    }

    const url: URL = new URL(`${API_BASE_URL}${path}`);
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }

    let fetchSignal: AbortSignal | undefined;
    if (!noTimeout) {
      const controller: AbortController = new AbortController();
      fetchSignal = controller.signal;

      timeoutId = setTimeout(() => {
        controller.abort();
      }, TIMEOUT_MS);
    }

    const options: RequestInit = {
      method,
      // GET request me body allowed nahi hai
      ...(method !== "GET" && { body: JSON.stringify(payload) }),
      ...(fetchSignal && { signal: fetchSignal }),
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(finalAccessToken && {
          Authorization: `Bearer ${finalAccessToken}`,
        }),
      },
    };

    const res: Response = await fetch(url, options);
    // Poora URL (base + path + query) log me, jaise: API: 200 GET http://localhost:5002/api/clients/1?details=full
    const baseMessage: string = `API: ${res.status} ${method} ${logColors.default(url.toString())}`;

    if (!res.ok) {
      const resData: ApiErrorResponse = await res.json().catch(() => ({}));
      const resErrorMessage: string = resData.message || "";
      const errorLogMessage: string = `${baseMessage} (${resErrorMessage})`;
      logger.error(errorLogMessage);
      logger.info({
        ...(resData.error ? { Error: resData.error } : {}),
        Payload: payload,
      });

      return getRestFinalData<T>({
        data: null,
        message: resData.message || "Something went wrong",
        code: 0,
        statusCode: res.status,
      });
    }

    logger.info(baseMessage);

    const resData: ApiSuccessResponse<T> = await res.json().catch(() => ({}));

    return getRestFinalData<T>({
      data: resData.data ?? null,
      message: resData.message || "",
      code: 1,
      statusCode: res.status,
    });
  } catch (err) {
    const error: Error =
      err instanceof Error ? err : new Error("unknown error");

    if (error.name === "AbortError" || error.name === "TimeoutError") {
      logger.error(
        `Fetcher Request Aborted: ${method} ${path} (after ${TIMEOUT_MS / 1000}s)`,
      );
    } else {
      logger.error(`Fetcher: ${method} ${path} (${error.message})`);
    }

    return getRestFinalData<T>({
      data: null,
      message: "Something went wrong [client error]",
      code: 0,
      statusCode: undefined,
    });
  } finally {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  }
};

// method har helper khud set karta hai, isliye caller se nahi lete
type FetcherParameters = Omit<RestFetchParameters, "method">;

export const getFetcher = async <T = never>(
  parameters: FetcherParameters,
): Promise<RestFetchResult<T>> => {
  return restFetchHandler<T>({ ...parameters, method: "GET" });
};

// @public => abhi kahin use nahi, lekin fetcher API ka hissa hai (knip ise unused nahi batayega)
/** @public */
export const postFetcher = async <T = never>(
  parameters: FetcherParameters,
): Promise<RestFetchResult<T>> => {
  return restFetchHandler<T>({ ...parameters, method: "POST" });
};

/** @public */
export const putFetcher = async <T = never>(
  parameters: FetcherParameters,
): Promise<RestFetchResult<T>> => {
  return restFetchHandler<T>({ ...parameters, method: "PUT" });
};

/** @public */
export const patchFetcher = async <T = never>(
  parameters: FetcherParameters,
): Promise<RestFetchResult<T>> => {
  return restFetchHandler<T>({ ...parameters, method: "PATCH" });
};
