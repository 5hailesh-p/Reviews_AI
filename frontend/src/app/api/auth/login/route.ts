import { api_base_url } from "@/lib/constant";
import { loginSchema } from "@/lib/validators";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const validator = loginSchema.safeParse(body);
  if (!validator.success) {
    return NextResponse.json({
      success: false,
      message: "bad Credential",
    });
  }

  const data = await fetch(`${api_base_url}/auth/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })
    .then((res) => res.json())
    .catch((err) => {
      console.log(err);
    });

    

  if (!data.user) {
    return NextResponse.json({
      success: false,
      message: data.detail || "Login Failed !",
    }, { status: data.status })
  }

  const res = NextResponse.json({
    success: true,
    user: data.user,
    message: "Logged In",
  });


  res.cookies.set("access", data.access, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 15
  })
  res.cookies.set("refresh", data.refresh, {
    httpOnly: true,
    secure: process.env.NODE_ENV == "production",
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  })

  return res
}
