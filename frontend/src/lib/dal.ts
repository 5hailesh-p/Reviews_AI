"use server"
import { getToken } from "./auth/session";
import { cache } from "react";

export const getCurrentUser = cache(async () => {

    console.log('dal ')
    const access = await getToken('access');
    const refresh = await getToken('refresh');

    if (!access && refresh) {
        const set = await fetch(`/api/auth/refresh`,{method:'POST'})
    }
    const data = await fetch(`${process.env.BACKEND_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: {
            "Content-Type": 'application/json',
            "Authorization": `Bearer ${access?.value}`,
        }
    })
        .then(r => r.json())
        .catch(er => console.log(er))



    console.log(data)

    if (!data) {
        return {
            success: false,
            message: "Failed"
        }
    }

    return {
        success: true,
        message: "successfull",
        data: data
    }
})