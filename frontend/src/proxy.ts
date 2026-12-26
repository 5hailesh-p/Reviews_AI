import { getToken } from "@/lib/auth/session";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {

    // console.log("proxy called")
    const { pathname } = req.nextUrl;
    const token = await getToken('access');
    const refresh = await getToken('refresh');

    // console.log("PROXY:", pathname);
    // console.log("ACCESS TOKEN:", !!token);
    // console.log("REFRESH TOKEN:", !!refresh);


    if (!token && refresh) {
    // if (!token) {
        return NextResponse.redirect(new URL('/api/auth/refresh', req.url))
    }
    
    if (pathname.startsWith('/dashboard') && !token) {
        return NextResponse.redirect(new URL('/login', req.url))
    }

    if (pathname === '/login' && token) {
        return NextResponse.redirect(new URL('/dashboard', req.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ["/dashboard/:path*", "/login", '/((?!api|_next/static|_next/image|.*\\.png$).*)'],

}