import { apiFetch } from "@/lib/api";
import { getToken, removeTokens } from "@/lib/auth/session";
import { NextRequest, NextResponse } from "next/server";




export async function POST(req: NextRequest) {

    const access = await getToken("access")
    const refresh = await getToken("refresh")
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${access?.value}`,
            
        },
        body: JSON.stringify({ refresh: refresh?.value }),
    })
    // const res = await apiFetch(`/auth/logout`, {
    //     method: 'POST',
    //     headers: {
    //         "Content-Type": "application/json",
    //         "Authorization": `Bearer ${access?.value}`,
            
    //     },
    //     body: JSON.stringify({ refresh: refresh?.value }),
    // })
        .then(re => re.json())
        .catch(e => console.log(e))

    if (!res) {
        return NextResponse.json({
            success: false,
            message: "try again ",
            data: res

        })
    }

    await removeTokens()

    return NextResponse.json({
        success: true,
        message: res.message || "logout Successfully",
        data: res?.detail

    })

}