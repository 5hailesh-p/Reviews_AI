"use client"

import { registerFormType, registerSchema } from "@/lib/validators"
import { zodResolver } from "@hookform/resolvers/zod"
import { BuildingComplex, CheckCircle2, CircleX, Eye, EyeOff, LockKeyhole, LogIn, Mail, User } from "lucide-react"
import { redirect } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

type respnType = {
    success?: boolean,
    message?: string
}


export default function SIgnupForm() {
    const [showPassword, setShowPassword] = useState(false)
    const [respn, setRespn] = useState<respnType>()
    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting,
        },
        reset
    } = useForm<registerFormType>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            full_name: '',
            email: '',
            password: '',
            business_name: '',
        }
    })


    const onSignup = async (data: registerFormType) => {
        // console.log(data);
        const toastId = toast.loading('Processing...');
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        })
            .then(r => r.json())
            .catch(err => console.log(err))

        if (res.success) { 
            toast.success(res.message || "Done", { id: toastId })
            reset()
            redirect('/dashboard')
        } else {
            toast.error(res.message || "Failed", { id: toastId })
        }

    }


    return (
        <>

            <form
                onSubmit={handleSubmit(onSignup)}
                className="space-y-5 m-5"
                noValidate
            >
                <h1 className="text-center text-2xl font-bold text-foreground">Create Account</h1>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foregraound">
                        Full Name
                    </label>
                    <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input type="text" {...register("full_name")} className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors?.full_name
                            ? "border-destructive"
                            : "border-input"
                            }`}
                            placeholder="Enter Full Name" />
                    </div>
                    {errors?.full_name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.full_name.message}
                        </p>
                    )}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foregraound">
                        Business Name
                    </label>
                    <div className="relative">
                        <BuildingComplex size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="text"
                            {...register("business_name")}
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors?.business_name
                                ? "border-destructive"
                                : "border-input"
                                }`}
                            placeholder="Enter Business Name" />
                    </div>
                    {errors?.business_name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.business_name.message}
                        </p>
                    )}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foregraound">
                        Email
                    </label>
                    <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                        <input type="email" {...register("email")} className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors?.email
                            ? "border-destructive"
                            : "border-input"
                            }`}
                            placeholder="Enter Email Address" />
                    </div>
                    {errors?.email && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Password
                    </label>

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
                            Signing In...
                        </>
                    ) : (
                        <>
                            <LogIn size={17} />
                            Signup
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
                    Already have an account?{" "}
                    <a
                        href="/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Login
                    </a>
                </p>






            </form>

        </>
    )
}
