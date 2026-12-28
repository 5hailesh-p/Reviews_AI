import { getToken } from "@/lib/auth/session";
import { NextRequest, NextResponse } from "next/server";

const publicRoutes = ["/login", "/register"];
const protectedRoutes = ["/dashboard"];

export async function proxy(req: NextRequest) {
 
    const { pathname } = req.nextUrl;

    const token = await getToken("access");
    const refresh = await getToken("refresh");

    const isPublicRoute =
        publicRoutes.includes(pathname) || pathname.startsWith("/r/");

    const isProtectedRoute = protectedRoutes.some(route =>
        pathname.startsWith(route)
    );

    if (isProtectedRoute && !token) {
        return NextResponse.redirect(new URL("/login", req.url));
    }

    if (isPublicRoute && token && publicRoutes.includes(pathname)) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    if (!token && refresh) {
        return NextResponse.redirect(new URL("/api/auth/refresh", req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/dashboard/:path*", "/login", "/register", '/((?!api|_next/static|_next/image|.*\\.png$).*)'],
};

