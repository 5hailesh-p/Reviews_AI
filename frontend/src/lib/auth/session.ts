import { cookies } from "next/headers"


export async function getToken(token: string) {
    const cookieStore = await cookies();

    const res = cookieStore.get(token)
    return res
}

export async function setAccessToken(token: { name: string, value: string }) {

    const cookieStore = await cookies();
    const res = cookieStore.set(token.name, token.value, {
        httpOnly: true,
        secure: process.env.NODE_ENV == "production",
        sameSite: 'lax',
        path: '/',
        maxAge: token.name === "refresh" ? 60 * 60 * 24 * 7 : 60 * 15
    })
    return res
}

export async function removeTokens() {

    const cookieStore = await cookies();
    const acc = cookieStore.delete('access')
    const ref = cookieStore.delete('refresh')
    return { acc, ref }
}


 

