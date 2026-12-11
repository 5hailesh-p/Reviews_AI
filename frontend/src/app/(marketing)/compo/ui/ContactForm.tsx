'use client'

import Btn from "./Btn"
import { useForm } from "react-hook-form"
import {
    User,
    Mail,
    Phone,
    MessageSquare,
    Send,
    CheckCircle2,
    Sparkles,
    Headphones,
} from "lucide-react";


type FormValues = {
    name: string,
    email: string,
    phone: string,
    subject: string,
    msg: string,
}


export default function ContactForm() {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },

    } = useForm<FormValues>({
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            subject: "",
            msg: "",
        }
    })


    const onSubmit = (data: FormValues) => {
        console.log("submit", data)
        console.log(isSubmitting)
        console.log(isSubmitSuccessful)
    }

    return (
        <>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5"
                noValidate
            >

                {/* Name */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Full Name <span className="text-destructive">*</span>
                    </label>

                    <div className="relative">
                        <User
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            {...register("name", {
                                required: "Name required",
                                minLength: {
                                    value: 3,
                                    message: "Enter Full Name",
                                },
                            })}
                            placeholder="John Doe"
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors.name
                                    ? "border-destructive"
                                    : "border-input"
                                }`}
                        />
                    </div>

                    {errors.name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Email Address <span className="text-destructive">*</span>
                    </label>

                    <div className="relative">
                        <Mail
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type="email"
                            {...register("email", {
                                required: "Email Required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Enter a valid Email",
                                },
                            })}
                            placeholder="john@example.com"
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors.email
                                    ? "border-destructive"
                                    : "border-input"
                                }`}
                        />
                    </div>

                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>
 
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                    </label>

                    <div className="relative">
                        <Phone
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type="tel"
                            {...register("phone", {
                                required: "This field is required",
                                minLength: {
                                    value: 10,
                                    message: "Minimum length will be 10",
                                },
                                pattern: {
                                    value: /^(?:\+91[\s-]?)?[6-9]\d{9}$/,
                                    message: "Enter a valid phone number",
                                },
                            })}
                            placeholder="+91 9876543210"
                            className={`w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors.phone
                                    ? "border-destructive"
                                    : "border-input"
                                }`}
                        />
                    </div>

                    {errors.phone && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.phone.message}
                        </p>
                    )}
                </div>
 
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Subject <span className="text-destructive">*</span>
                    </label>

                    <input
                        {...register("subject", {
                            required: "This field is required",
                            minLength: {
                                value: 5,
                                message: "Minimum length should be 5",
                            },
                        })}
                        placeholder="How can we help you?"
                        className={`w-full rounded-xl border bg-card px-4 py-3.5 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors.subject
                                ? "border-destructive"
                                : "border-input"
                            }`}
                    />

                    {errors.subject && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.subject.message}
                        </p>
                    )}
                </div>
 
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Your Message <span className="text-destructive">*</span>
                    </label>

                    <div className="relative">
                        <MessageSquare
                            size={18}
                            className="absolute left-4 top-4 text-muted-foreground"
                        />

                        <textarea
                            {...register("msg", {
                                required: "This field is required",
                                minLength: {
                                    value: 5,
                                    message: "Minimum length should be 5",
                                },
                            })}
                            rows={5}
                            placeholder="Tell us how we can help you..."
                            className={`w-full resize-none rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${errors.msg
                                    ? "border-destructive"
                                    : "border-input"
                                }`}
                        />
                    </div>

                    {errors.msg && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.msg.message}
                        </p>
                    )}
                </div>
 
                <Btn
                    variant="primary"
                    size="sm"
                    disabled={isSubmitting}
                >
                    <span className="flex items-center justify-center gap-2">
                        {isSubmitting ? (
                            <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                                Sending Message...
                            </>
                        ) : (
                            <>
                                Send Message
                                <Send size={16} />
                            </>
                        )}
                    </span>
                </Btn>
 
                {isSubmitSuccessful && (
                    <div className="flex items-start gap-3 rounded-xl border border-success/20 bg-success/10 p-4">
                        <CheckCircle2
                            size={20}
                            className="mt-0.5 shrink-0 text-success"
                        />

                        <div>
                            <p className="text-sm font-semibold text-success">
                                Message sent successfully!
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                Thank you for contacting us. We appreciate
                                you reaching out.
                            </p>
                        </div>
                    </div>
                )}

                <p className="text-center text-xs text-muted-foreground">
                    Your information is only used to respond to your inquiry.
                </p>

            </form>

        </>
    )
}
