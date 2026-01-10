import { NextResponse } from "next/server";

export function middleware(req: {
  cookies: { get: (arg0: string) => any };
  nextUrl: { pathname: string };
  url: string | URL | undefined;
}) {
  const token = req.cookies.get("Authorization");
  const { pathname } = req.nextUrl;

  if (token?.value && (pathname === "/login" || pathname === "/signup")) {
    const homeUrl = new URL("/", req.url);
    return NextResponse.redirect(homeUrl);
  }

  if (token?.value && pathname.startsWith("/auth")) {
    const dashboardUrl = new URL("/dashboard", req.url);
    return NextResponse.redirect(dashboardUrl);
  }

  if (!token?.value && pathname.startsWith("/kyc")) {
    const signInUrl = new URL("/auth/login", req.url);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/auth/:path*",
    "/api/:path*",
    "/kyc/:path*",
    "/login",
    "/signup",
  ],
};
