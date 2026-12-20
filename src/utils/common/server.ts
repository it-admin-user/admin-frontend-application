import { cookies } from "next/headers";
import { CookieStorageKeys } from "@/app/enum";

export const getAccessAndRefreshTokens = async (): Promise<{
  accessToken: string;
  refreshToken: string;
}> => {
  const cookieStore = await cookies();

  const accessToken =
    cookieStore.get(CookieStorageKeys.ACCESS_TOKEN)?.value || "";
  const refreshToken =
    cookieStore.get(CookieStorageKeys.REFRESH_TOKEN)?.value || "";

  return { accessToken, refreshToken };
};
