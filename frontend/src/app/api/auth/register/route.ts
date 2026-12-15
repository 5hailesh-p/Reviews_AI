// import { apiFetch } from "@/lib/api";
import { setAccessToken } from "@/lib/auth/session";
import { registerSchema } from "@/lib/validators";
import { NextRequest, NextResponse } from "next/server";



export async function POST(req: NextRequest) {
    const body = await req.json();

    const validator = registerSchema.safeParse(body)

    if (!validator) {
        return NextResponse.json({
            success: false,
            message: 'Bad Credentials'
        })
    }


    const data = await fetch(`${process.env.BACKEND_BASE_URL}/auth/register/`, {
        method: 'POST',
        headers: {
            "Content-Type": 'application/json'
        },
        body: JSON.stringify(body)
    })
        .then(res => res.json())
        .catch(err => console.log(err))



    // if(data){
    //     console.log(data)
    // }

    if (!data.user) {
        return NextResponse.json({
            success: false,
            message: data.detail || " Email Already Exist! "
        })
    }

    await setAccessToken({
        name: 'access',
        value: data.access
    })
    await setAccessToken({
        name: 'refresh',
        value: data.refresh
    })

    const res = NextResponse.json({
        success: true,
        message: "Signup Successfull",
        user: data.user
    })

    return res
}