import "server-only";

import { cookies } from "next/headers";
import { CookieStorageKeys } from "../enum";
import type { ClientListItem } from "../interface";

export const getAccessToken = async () =>
  (await cookies()).get(CookieStorageKeys.ACCESS_TOKEN)?.value;

export const getClientList = async (): Promise<{
  success: boolean;
  message: string;
  data: ClientListItem[];
}> => {
  try {
    const res = await fetch(
      `${process.env.CLIENT_API_URL}/api/clients/client-list`,
      {
        headers: { Authorization: `Bearer ${await getAccessToken()}` },
      },
    );

    const result = await res.json();

    if (!res.ok || result.code !== 1) {
      return {
        success: false,
        message: result.message || "Failed to load clients",
        data: [],
      };
    }

    return {
      success: true,
      message: result.message || "Clients fetched successfully",
      data: result.data ?? [],
    };
  } catch (error) {
    console.error("Get Client List Error:", error);

    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
};

export const getLockedPermissions = async (
  userId: number,
): Promise<{
  success: boolean;
  message: string;
  data: number[];
}> => {
  try {
    const res = await fetch(
      `${process.env.CLIENT_API_URL}/api/users/locked-permissions?userId=${userId}`,
      {
        headers: { Authorization: `Bearer ${await getAccessToken()}` },
        cache: "no-store",
      },
    );

    const result = await res.json();

    if (!res.ok || result.code !== 1) {
      return {
        success: false,
        message: result.message || "Failed to load locked permissions",
        data: [],
      };
    }

    return {
      success: true,
      message: result.message || "Locked permissions fetched successfully",
      data: Array.isArray(result.data) ? result.data : [],
    };
  } catch (error) {
    console.error("Get Locked Permissions Error:", error);

    return {
      success: false,
      message: "Something went wrong",
      data: [],
    };
  }
};
