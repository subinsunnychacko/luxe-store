import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/admin")) {
    const adminToken = request.cookies.get("luxe_admin_token")?.value;

    if (!adminToken || adminToken !== "luxe_admin_authenticated") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.searchParams.set("adminLogin", "true");
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
