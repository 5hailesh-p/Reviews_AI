
import { NextResponse } from "next/server";
import { getToken, removeTokens, setAccessToken } from "./auth/session";



export const getPrice = async () => {

    console.log('Plans List fetched')

    return fetch(`${process.env.BACKEND_BASE_URL}/plans/`)
        .then(res => res.json())
        .catch(err => console.log(err));
}

 