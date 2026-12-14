'use client'
import { LoginFormtype, loginSchema } from "@/lib/validators"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    LogIn,
    CheckCircle2,
    CircleX,
} from "lucide-react";
import { useState } from "react";
import { redirect } from "next/navigation";

type respnType = {
    success?: boolean,
    message?: string
}
export default function LoginForm() {
    const [showPassword, setShowPassword] = useState(false)
    const [respn, setRespn] = useState<respnType>()

    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting,
        }
    } = useForm<LoginFormtype>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        }
    })



    const onSubmit = async (data: LoginFormtype) => {

        const req = await fetch('/api/auth/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .catch(err => {
                console.log(err)
            })
        if (req?.success) {
            reset();
            setRespn(req);
            redirect('/dashboard')
        } else {
            setRespn(req)
        }
    }


    return (
        <>
            <form
                onSubmit={handleSubmit((onSubmit))}
                className="space-y-5 m-5"
                noValidate
            >

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type="email"
                            placeholder="you@example.com"
                            {...register("email")}
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors?.email
                                ? "border-destructive"
                                : "border-input"
                                }`}
                        />
                    </div>

                    {errors?.email && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-semibold text-foreground">
                            Password
                        </label>

                        <a
                            href="/forgot-password"
                            className="text-xs font-medium text-primary transition hover:underline"
                        >
                            Forgot password?
                        </a>
                    </div>

                    <div className="relative">
                        <LockKeyhole
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            {...register("password")}
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-12 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors?.password
                                ? "border-destructive"
                                : "border-input"
                                }`}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? (
                                <EyeOff size={18} />
                            ) : (
                                <Eye size={18} />
                            )}
                        </button>
                    </div>

                    {errors?.password && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {isSubmitting ? (
                        <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            Logging In...
                        </>
                    ) : (
                        <>
                            <LogIn size={17} />
                            Login to Account
                        </>
                    )}
                </button>

                {respn && (
                    <div className={`flex items-center gap-3 rounded-xl border border-${respn?.success ? 'success' : 'destructive'}/20 bg-${respn?.success ? 'success' : 'destructive'}/10 p-4`}>

                        {respn?.success
                            ? <CheckCircle2 size={19} className={`text-success`} />
                            : <CircleX size={19} className={`text-destructive`} />}
                        <p className={`text-sm font-medium text-${respn?.success ? 'success' : 'destructive'}`}>
                            {
                                respn?.message
                            }

                        </p>
                    </div>
                )}

                <p className="pt-2 text-center text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <a
                        href="/register"
                        className="font-semibold text-primary hover:underline"
                    >
                        Create account
                    </a>
                </p>

            </form>

        </>
    )
}
