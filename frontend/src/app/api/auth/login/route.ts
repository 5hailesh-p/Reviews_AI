import { setAccessToken } from "@/lib/auth/session";
import { api_base_url } from "@/lib/constant";
import { loginSchema } from "@/lib/validators";
import { cookies } from "next/headers";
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

  const data = await fetch(`${process.env.BACKEND_BASE_URL}/auth/login/`, {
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


  await setAccessToken({ name: "access", value: data.access })
  await setAccessToken({ name: "refresh", value: data.refresh })


  const res = NextResponse.json({
    success: true,
    user: data.user,
    message: "Logged In",
  });
  
  return res
}
