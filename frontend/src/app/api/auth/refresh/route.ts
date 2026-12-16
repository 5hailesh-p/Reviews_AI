
import { getToken, removeTokens, setAccessToken } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";


export async function GET(req: NextRequest) {
    const request = await getToken('refresh')
    if (request) {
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
            await removeTokens()
            redirect('/login')
        }
        await setAccessToken({ name: "access", value: refreshed.access })
        await setAccessToken({ name: "refresh", value: refreshed.refresh })
        redirect('/dashboard')
    } else {
        await removeTokens()
        redirect('/login')
    }

}