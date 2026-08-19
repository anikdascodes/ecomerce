import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl;
  const hostname = request.headers.get("host") || "";

  // Check if subdomain is admin (e.g. admin.localhost:3000, admin.aura-atelier.vercel.app, admin.yourbrand.com)
  const isAdminSubdomain =
    hostname.startsWith("admin.") ||
    hostname.startsWith("portal.") ||
    url.searchParams.get("subdomain") === "admin";

  // Ignore static files, images, API routes
  if (
    url.pathname.startsWith("/_next") ||
    url.pathname.startsWith("/api") ||
    url.pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // If visiting admin subdomain
  if (isAdminSubdomain) {
    if (!url.pathname.startsWith("/admin")) {
      url.pathname = `/admin${url.pathname === "/" ? "" : url.pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
