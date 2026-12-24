
import { getToken, removeTokens, setAccessToken } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req: NextRequest) {
    
    const request = await getToken('refresh')
    if (!request) {
        console.log('else refreshed ')
        await removeTokens()
        return NextResponse.redirect(new URL("/login", req.url))
    }

    try {

        const refreshed = await fetch(`${process.env.BACKEND_BASE_URL}/auth/refresh/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            cache: 'no-store',
            body: JSON.stringify({ refresh: request.value })
        })
            .then(r => r.json())
            .catch(e => console.log(e))
        if (!refreshed.access) {
            console.log('!refreshed ')
            await removeTokens()
            return NextResponse.redirect(new URL("/login", req.url))
        }
        console.log('refreshshing ')
        await setAccessToken({ name: "access", value: refreshed.access })
        await setAccessToken({ name: "refresh", value: refreshed.refresh })
        console.log('refreshed ')
        return NextResponse.redirect(new URL("/dashboard", req.url))

    }
    catch (error) {
        console.log('Refresh Token ', error)
        await removeTokens()
        return NextResponse.redirect(new URL("/login", req.url))
    }


}