'use server'

import { redirect } from 'next/navigation'
import { getToken, setAccessToken, removeTokens } from './auth/session';

export const getPlans = async () => {

    console.log('Plans List fetched')

    return fetch(`${process.env.BACKEND_BASE_URL}/plans/`)
        .then(res => res.json())
        .catch(err => console.log(err));
}




export async function fetchWithAuth(
    url: string,
    options: RequestInit = {}
) {
    let access = await getToken('access')
    const refresh = await getToken('refresh')

    if (!access && !refresh) {
        redirect('/login')
    }

    // First API request
    const makeRequest = (token: string) => {
        const headers = new Headers(options.headers)

        headers.set('Authorization', `Bearer ${token}`)

        return fetch(url, {
            ...options,
            headers,
            cache: 'no-store',
        })
    }

    let response: Response

    if (access) {
        response = await makeRequest(access.value)
    } else {
        response = new Response(null, { status: 401 })
    }

    // Access token expired
    if (response.status !== 401) {
        return response
    }

    if (!refresh) {
        await removeTokens()
        redirect('/login')
    }

    // Refresh access token
    try {
        const refreshResponse = await fetch(
            `${process.env.BACKEND_BASE_URL}/auth/refresh/`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                cache: 'no-store',
                body: JSON.stringify({
                    refresh: refresh.value,
                }),
            }
        )

        if (!refreshResponse.ok) {
            throw new Error('Refresh failed')
        }

        const refreshed = await refreshResponse.json()

        if (!refreshed.access) {
            throw new Error('New access token missing')
        }

        await setAccessToken({
            name: 'access',
            value: refreshed.access,
        })

        if (refreshed.refresh) {
            await setAccessToken({
                name: 'refresh',
                value: refreshed.refresh,
            })
        }

        // Retry original request
        response = await makeRequest(refreshed.access)

        if (response.status === 401) {
            await removeTokens()
            redirect('/login')
        }

        return response

    } catch (error) {
        await removeTokens()
        redirect('/login')
    }
}
