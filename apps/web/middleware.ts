import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

// process.env.JWT_SECRET undefined gelmesi ihtimaline karşı Edge Runtime çökmesini önleyen fallback
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "fallback-secret-if-missing");

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Next.js request objesindeki header'lar salt okunur (readonly) olduğu için klonlanmalıdır
  const requestHeaders = new Headers(request.headers);

  // Protect admin routes
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("token")?.value;
    if (!token) return NextResponse.redirect(new URL("/auth/login", request.url));

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      if (payload.role !== "admin") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }
  }

  // Protect profile
  if (pathname.startsWith("/profile")) {
    const token = request.cookies.get("token")?.value;
    if (!token) return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // i18n routing - Güncellenmiş Header ileti mekanizması
  const locale = request.cookies.get("locale")?.value || "en";
  requestHeaders.set("x-locale", locale);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/admin/:path*", "/profile/:path*", "/((?!api|_next/static|_next/image|favicon.ico).*)"],
};