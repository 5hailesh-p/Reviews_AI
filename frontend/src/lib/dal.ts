import 'server-only'
import { getToken } from './auth/session'
import { redirect } from 'next/navigation'
import { cache } from 'react'


const access = await getToken('access')

export const getCurrentUser = cache(async () => {



    const res = await fetch(`${process.env.BACKEND_BASE_URL}/auth/me/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        console.log(res)
        redirect(`/api/auth/refresh`)
    }

    const data = await res.json();

    return { success: true, message: "successfully fetched", data: data }

})



export const getDashboard = cache(async () => {
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/dashboard/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        console.log(res)
        redirect(`/api/auth/refresh`)
    }
    const data = await res.json();
    return { success: true, message: "successfully fetched",  data }

})
 


export const getProfile= cache(async () => {
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/profile/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {

        console.log(res)
        redirect(`/api/auth/refresh`)
    }
    const data = await res.json();
    return { success: true, message: "successfully fetched",  data }

})
 

