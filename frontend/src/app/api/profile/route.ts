import { getToken } from "@/lib/auth/session";
import { verifyUser } from "@/lib/dal";
import { profileFromSchema } from "@/lib/validators";
import { NextRequest, NextResponse } from "next/server";



export async function PATCH(req: NextRequest) {

    const body = await req.json()

    const validator = profileFromSchema.safeParse(body)

    if (!validator.success) {
        return NextResponse.json({
            success: false,
            message: 'Bad Credentials'
        })
    }
    await verifyUser()
    const access = await getToken("access")
    const data = await fetch(`${process.env.BACKEND_BASE_URL}/profile/`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`
        },
        body: JSON.stringify(body)
    })
        .then(r => r.json())
        .catch(e => console.log(e))

     return NextResponse.json({
        success:true,
        data:data,
     })

}
