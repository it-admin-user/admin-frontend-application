import "server-only";

import { cookies } from "next/headers";
import { getFetcher } from "@/utils/fetcher/fetcher";
import { CookieStorageKeys } from "../app/enum";
import type { ClientListItem, ProfitLossSummary } from "../interfaces";

export const getAccessToken = async () =>
  (await cookies()).get(CookieStorageKeys.ACCESS_TOKEN)?.value;

export const getClientList = async ({
  slug,
}: {
  slug: string;
}): Promise<{
  success: boolean;
  message: string;
  data: ClientListItem[];
}> => {
  try {
    const { data, message, code } = await getFetcher<ClientListItem[]>({
      path: `/clients/client-list/${slug}`,
      needAccessToken: true,
    });
    if (code !== 1) {
      return {
        success: false,
        message: message || "Failed to load clients",
        data: [],
      };
    }
    return {
      success: true,
      message: message || "Clients fetched successfully",
      data: data ?? [],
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
    const { data, message, code } = await getFetcher<number[]>({
      path: `/users/locked-permissions?userId=${userId}`,
      needAccessToken: true,
    });

    console.log("message", message);
    if (code !== 1) {
      return {
        success: false,
        message: message || "Failed to load locked permissions",
        data: [],
      };
    }
    return {
      success: true,
      message: message || "Locked permissions fetched successfully",
      data: data ?? [],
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

// export const getLockedPermissions = async (
//   userId: number,
// ): Promise<{
//   success: boolean;
//   message: string;
//   data: number[];
// }> => {
//   try {
//     const res = await fetch(
//       `${process.env.API_URL}/users/locked-permissions?userId=${userId}`,
//       {
//         headers: { Authorization: `Bearer ${await getAccessToken()}` },
//         cache: "no-store",
//       },
//     );

//     const result = await res.json();

//     if (!res.ok || result.code !== 1) {
//       return {
//         success: false,
//         message: result.message || "Failed to load locked permissions",
//         data: [],
//       };
//     }

//     return {
//       success: true,
//       message: result.message || "Locked permissions fetched successfully",
//       data: Array.isArray(result.data) ? result.data : [],
//     };
//   } catch (error) {
//     console.error("Get Locked Permissions Error:", error);

//     return {
//       success: false,
//       message: "Something went wrong",
//       data: [],
//     };
//   }
// };

export const getProfitLossSummery = async (): Promise<{
  success: boolean;
  message: string;
  data: ProfitLossSummary | null;
}> => {
  try {
    const { data, message, code } = await getFetcher<ProfitLossSummary>({
      path: "/pnl/my-summary",
      needAccessToken: true,
    });
    if (code !== 1) {
      return {
        success: false,
        message: message || "Failed to load clients",
        data: null,
      };
    }
    return {
      success: true,
      message: message || "summary fetched successfully",
      data,
    };
  } catch (error) {
    console.error("Get summary Error:", error);

    return {
      success: false,
      message: "Something went wrong",
      data: null,
    };
  }
};
