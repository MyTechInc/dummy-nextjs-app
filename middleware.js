import { NextResponse } from "next/server";

export function middleware(request) {
  const isAuthorized = request.cookies.get("session")?.value === "valid";

  if (request.nextUrl.pathname.startsWith("/admin") && !isAuthorized) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
