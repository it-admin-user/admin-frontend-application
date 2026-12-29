"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { CookieStorageKeys } from "@/app/enum";
import { LOGIN_ROUTES } from "@/app/utils/routes";
import type {
  ApiFieldError,
  ClientDetails,
  CreateClientPayload,
  LoginPayload,
  LoginResponse,
} from "@/interfaces";
import { getFetcher } from "@/utils/fetcher/fetcher";
import { getAccessToken } from "./server";

const ACCESS_TOKEN_MAX_AGE = 60 * 60 * 24;
const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7;

export const login = async (data: LoginPayload) => {
  try {
    const res = await fetch(`${process.env.API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result: LoginResponse = await res.json();

    if (!res.ok || !result.data) {
      return {
        success: false,
        message: result.message || "Invalid user ID or password",
      };
    }

    const cookieStore = await cookies();
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
      path: "/",
    };
    cookieStore.set(CookieStorageKeys.ACCESS_TOKEN, result.data.accessToken, {
      ...cookieOptions,
      maxAge: ACCESS_TOKEN_MAX_AGE,
    });
    cookieStore.set(CookieStorageKeys.REFRESH_TOKEN, result.data.refreshToken, {
      ...cookieOptions,
      maxAge: REFRESH_TOKEN_MAX_AGE,
    });

    cookieStore.set("roleType", String(result.data.roleType), {
      ...cookieOptions,
      maxAge: ACCESS_TOKEN_MAX_AGE,
    });

    cookieStore.set("userId", result.data.userId ?? data.userId, {
      ...cookieOptions,
      maxAge: ACCESS_TOKEN_MAX_AGE,
    });

    return {
      success: true,
      message: result.message || "Login successful",
    };
  } catch (error) {
    console.error("Login Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const clearCookies = async (): Promise<void> => {
  const cookieStore = await cookies();
  cookieStore.delete(CookieStorageKeys.ACCESS_TOKEN);
  cookieStore.delete(CookieStorageKeys.REFRESH_TOKEN);
  cookieStore.delete("roleType");
  cookieStore.delete("userId");

  redirect(LOGIN_ROUTES.login);
};

export const createClient = async (data: CreateClientPayload) => {
  try {
    const res = await fetch(`${process.env.API_URL}/clients`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${await getAccessToken()}`,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      const fieldErrors: ApiFieldError[] = result.errors ?? [];
      const fieldMessage: string = fieldErrors
        .map(({ message }) => message)
        .join(", ");

      return {
        success: false,
        message: fieldMessage || result.message || "Failed to create client",
      };
    }

    return {
      success: true,
      message: result.message || "Client created successfully",
      data: result.data,
    };
  } catch (error) {
    console.error("Create Client Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const updateClientStatus = async (id: number, userStatus: boolean) => {
  try {
    const res = await fetch(`${process.env.API_URL}/clients/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${await getAccessToken()}`,
      },
      body: JSON.stringify({ userStatus }),
    });

    const result = await res.json();

    if (!res.ok || result.code !== 1) {
      return {
        success: false,
        message: result.message || "Failed to update user status",
      };
    }

    return {
      success: true,
      message: result.message || "User status updated",
    };
  } catch (error) {
    console.error("Update Client Status Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const updateSportsPermissions = async (
  id: number,
  sportIds: number[],
) => {
  try {
    const res = await fetch(
      `${process.env.API_URL}/users/${id}/application-permissions`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await getAccessToken()}`,
        },
        body: JSON.stringify({ permissions: sportIds }),
      },
    );

    const result = await res.json();

    if (!res.ok || result.code !== 1) {
      return {
        success: false,
        message: result.message || "Failed to update sports permissions",
      };
    }

    return {
      success: true,
      message: result.message || "Sports permissions updated successfully",
    };
  } catch (error) {
    console.error("Update Sports Permissions Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const getClientUserDetails = async (
  id: number | string,
  isFullDetails?: boolean,
) => {
  try {
    const { data, message, code } = await getFetcher<ClientDetails>({
      path: `/clients/${id}`,
      query: { details: isFullDetails ? "full" : undefined },
      needAccessToken: true,
    });

    if (!code || !data) {
      return {
        success: false,
        message: message || "Failed to fetch client details",
        data: null,
      };
    }

    return {
      success: true,
      message: message || "",
      data: data as ClientDetails,
    };
  } catch (error) {
    console.error("Get Client User Details Error:", error);
    return { success: false, message: "Something went wrong", data: null };
  }
};
