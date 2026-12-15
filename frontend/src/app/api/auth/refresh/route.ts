
import { removeTokens, setAccessToken } from "@/lib/auth/session";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
    // const refreshToken = req.cookies.get("refresh")?.value;

    // if (!refreshToken) {
    //     const response = NextResponse.json(
    //         { success: false, message: "Please login again" },
    //         { status: 401 }
    //     );

    //     response.cookies.delete("access");
    //     response.cookies.delete("refresh");

    //     return response;
    // }

    // try {
    //     // Use native fetch, NOT apiFetch
    //     const djangoResponse = await fetch(
    //         `${process.env.BACKEND_BASE_URL}/auth/refresh/`,
    //         {
    //             method: "POST",
    //             headers: {
    //                 "Content-Type": "application/json",
    //             },
    //             body: JSON.stringify({
    //                 refresh: refreshToken,
    //             }),
    //             cache: "no-store",
    //         }
    //     );

    //     const data = await djangoResponse.json();

    //     if (!djangoResponse.ok || !data.access) {
    //         const response = NextResponse.json(
    //             {
    //                 success: false,
    //                 message: "Refresh failed",
    //             },
    //             { status: 401 }
    //         );

    //         response.cookies.delete("access");
    //         response.cookies.delete("refresh");

    //         return response;
    //     }
    //     const response = NextResponse.json({
    //         success: true,
    //         message: "Token refreshed successfully",
    //     });

    //     const cookieOptions = {
    //         httpOnly: true,
    //         secure: process.env.NODE_ENV === "production",
    //         sameSite: "lax" as const,
    //         path: "/",
    //     };

    //     response.cookies.set("access", data.access, {
    //         ...cookieOptions,
    //         maxAge: 60 * 15,
    //     });
    //     if (data.refresh) {
    //         response.cookies.set("refresh", data.refresh, {
    //             ...cookieOptions,
    //             maxAge: 60 * 60 * 24 * 7,
    //         });
    //     }

    //     return response;
    // } catch (error) {
    //     console.error("Refresh error:", error);

    //     return NextResponse.json(
    //         { success: false, message: "Internal server error" },
    //         { status: 500 }
    //     );
    // }



    const request = await req.json()
    if (request.value) {
        const refreshed = await fetch(`${process.env.BACKEND_BASE_URL}/auth/refresh/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ refresh: request.value })
        })
            .then(r => r.json())
            .catch(e => console.log(e))
        if (!refreshed.access) {
            return NextResponse.json({ success: false, "message": "refresh failed" })
        }
        await setAccessToken({ name: "access", value: refreshed.access })
        await setAccessToken({ name: "refresh", value: refreshed.refresh })
        return NextResponse.json({ success: true, refreshed })
    } else {
        await removeTokens()
        return NextResponse.json({ success: false, "message": "relogin" })
    }

}