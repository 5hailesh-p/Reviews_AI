 
import { cookies } from "next/headers"


export async function getToken(token: string) {
    const cookieStore = await cookies();

    return cookieStore.get(token)

}

export async function setAccessToken(token: { name: string, value: string }) {

    const cookieStore = await cookies();
    cookieStore.set(token.name, token.value, {
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        sameSite: 'lax',
        path: '/',
        maxAge: token.name === "refresh" ? 60 * 60 * 24 * 7 : 60 * 15
    })

}

export async function removeTokens() {

    const cookieStore = await cookies();

    cookieStore.delete('refresh')
    cookieStore.delete('access')

}




