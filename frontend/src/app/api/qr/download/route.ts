import { getToken } from "@/lib/auth/session";
import { redirect } from "next/navigation";
import { NextRequest, NextResponse } from "next/server";



export async function GET(req: NextRequest) {
    const access = await getToken('access')

    const res = await fetch(`${process.env.BACKEND_BASE_URL}/dashboard/qr/?download=1`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
            accept: "image/png, application/octet-stream",
        },
        cache: "no-store",
    })

    if (res.status === 401) {
        redirect('/api/auth/refresh')
    }

    if (!res.ok) {
        return NextResponse.json(
            { error: "Failed to download QR code" },
            { status: res.status }
        );
    }
 
    const imageBuffer = await res.arrayBuffer();
 
    return new NextResponse(imageBuffer, {
        status: 200,
        headers: {
            "Content-Type": res.headers.get("content-type") || "image/png",
            "Content-Disposition":
                res.headers.get("content-disposition") ||
                'attachment; filename="review-qr.png"',
            "Cache-Control": "no-store",
        },
    });
}