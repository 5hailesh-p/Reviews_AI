import 'server-only'
import { getToken } from './auth/session'
import { redirect } from 'next/navigation'
import { cache } from 'react'

export const verifyUser = async () => {
    const access = await getToken('access')
    if (!access) {
        redirect(`/api/auth/refresh`)
    }
}

export const getCurrentPlan = cache(async () => {
    const access = await getToken('access')

    await verifyUser();

    const res = await fetch(`${process.env.BACKEND_BASE_URL}/plans/current/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        // console.log(res)
        // redirect(`/api/auth/refresh`)
        redirect(`/login`)
    }

    const data = await res.json();

    return { success: true, message: "successfully fetched", data: data }

})

export const getCurrentUser = cache(async () => {
    const access = await getToken('access')

    await verifyUser();

    const res = await fetch(`${process.env.BACKEND_BASE_URL}/auth/me/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        // console.log(res)
        // redirect(`/api/auth/refresh`)
        redirect(`/login`)
    }

    const data = await res.json();

    return { success: true, message: "successfully fetched", data: data }

})



export const getDashboard = cache(async () => {
    const access = await getToken('access')

    await verifyUser();
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/dashboard/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {
        // console.log(res)
        redirect(`/login`)
        // redirect(`/api/auth/refresh`)
    }
    const data = await res.json();
    return { success: true, message: "successfully fetched", data }

})



export const getProfile = cache(async () => {
    const access = await getToken('access')

    await verifyUser();
    const res = await fetch(`${process.env.BACKEND_BASE_URL}/profile/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${access?.value}`,
        }
    })

    if (res.status === 401) {

        // console.log(res)
        redirect(`/login`)
        // redirect(`/api/auth/refresh`)
    }
    const data = await res.json();
    return { success: true, message: "successfully fetched", data }

})


