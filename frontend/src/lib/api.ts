'use server'

import { getToken } from "./auth/session";
import { api_base_url } from "./constant";



export const getPrice = async () => {

    console.log('Plans List fetched')

    return fetch(`${api_base_url}/plans/`)
        .then(res => res.json())
        .catch(err => console.log(err));
}

export const apiFetch = async (
    endPoint: string,
    options: RequestInit = {}
) => {

    let access = await getToken('access');
    const refresh = await getToken('refresh');

    const makeReq = (token?: string) => {
        const headers = new Headers(options.headers)
        if (!token) {
            headers.set("Authorization", `Bearer ${access?.value}`)
        }

        return fetch(`${process.env.BACKEND_BASE_URL}${endPoint}`, {
            ...options,
            headers,
            cache: 'no-store',
        });
    }

    let response = await makeReq(access?.value);

    if (response.status === 401 && refresh?.value) {
        const refreshed = await fetch(`${process.env.BACKEND_BASE_URL}/auth/refresh`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(refresh.value)
        });

        if (!refreshed.ok) {
            return response
        }

        const data = await refreshed.json();

        console.log(data)

    }


    return response;


}
