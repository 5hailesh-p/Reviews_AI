import { getToken } from "@/lib/auth/session";
import { verifyUser } from "@/lib/dal";
import { profileFromSchema } from "@/lib/validators";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";



export async function PATCH(req: NextRequest) {


    const formData = await req.formData()
    // formData.append('remove_logo',"true")
    // console.log('formData',formData)
    const body = {
        id: Number(formData.get("id")),
        name: formData.get("name"),
        slug: formData.get("slug"),
        category: formData.get("category"),
        services: formData.get("services"),
        description: formData.get("description"),
        google_review_url: formData.get("google_review_url"),
        logo: formData.get("logo"),
        owner_name: formData.get("owner_name"),
        email: formData.get("email"),
        review_page_url: formData.get("review_page_url"),
    };

    const validator = profileFromSchema.safeParse(body)

    if (!validator.success) {
        return NextResponse.json({
            success: false,
            message: 'Bad Credentials'
        })
    }
    // await verifyUser()
    const access = await getToken("access")
    const data = await fetch(`${process.env.BACKEND_BASE_URL}/profile/`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${access?.value}`
        },
        // body: JSON.stringify(body)
        body: formData,
    })
    .then((r) => {
        if(r.ok){
            revalidatePath('dashboard/profile')
        }
        return r.json()
    })
    .catch(e => console.log(e))

    // console.log(await data.json())

    return NextResponse.json({
        success: !!data,
        message: "updated successfully",
        data: data,
    })

}
