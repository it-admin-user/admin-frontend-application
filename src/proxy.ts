import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { CookieStorageKeys } from "./app/enum";
import { LOGIN_ROUTES } from "./app/utils/routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.has(CookieStorageKeys.REFRESH_TOKEN);
  const isLoggedIn = accessToken;
  const isLoginPage = pathname === LOGIN_ROUTES.login;

  if (!isLoggedIn && !isLoginPage) {
    return NextResponse.redirect(new URL(LOGIN_ROUTES.login, request.url));
  }

  if (isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL(LOGIN_ROUTES.home, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
