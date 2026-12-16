import 'server-only'
import { getToken } from './auth/session'
import { redirect } from 'next/navigation'
import { cache } from 'react'



export const getCurrentUser = cache(async () => {


    let access = await getToken('access')
    const refresh = await getToken('refresh')

    const res = await fetch(`${process.env.BACKEND_BASE_URL}/auth/me/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        redirect(`/api/auth/refresh?next=/dashboard`)
    }
 
    const data = await res.json();
 
    return { success: true, message: "DAL runs", data: data }

})


