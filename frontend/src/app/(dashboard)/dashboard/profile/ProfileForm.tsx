'use client'
import { profileFromSchema, profileFromType } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, FileText, Link2, Mail, Save, Star, Store, Tag, User } from "lucide-react";
import { useForm } from "react-hook-form";

export default function ProfileForm({ data }: any) {
    // console.log(data)
    const {
        register,
        handleSubmit,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<profileFromType>({
        resolver: zodResolver(profileFromSchema),
        defaultValues: {
            id: data.id,
            name: data.name,
            slug: data.slug,
            category: data.category,
            services: data.servides,
            description: data.description,
            google_review_url: data.google_review_url,
            logo: data.logo,
            owner_name: data.owner_name,
            email: data.email,
            review_page_url: data.review_page_url,

        }
    })


    const onSubmit = async (data: profileFromType) => {

        const res = await fetch(`/api/profile`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(r => r.json())
            .catch(e => console.log(e))

        console.log(res)


    }


    const inputClass = (error?: boolean) =>
        `w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${error ? "border-destructive" : "border-input"
        }`;

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-5 m-5"
                encType="multipart/form-data"
                noValidate

            >
                <input
                    type="number"
                    {...register("id")}
                    className={`hidden}`}
                    hidden
                />
                <input
                    type="text"
                    {...register("slug")}
                    className={`hidden}`}
                    hidden
                />


                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Business Logo
                    </label>

                    <div className="relative">
                        <Store size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            {...register("logo")}
                             type="file"
                            className={inputClass(!!errors.logo)}
                        />
                    </div>

                    {errors.logo && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.logo.message}
                        </p>
                    )}
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Business Name
                    </label>

                    <div className="relative">
                        <Store size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            {...register("name", { required: "Business name is required" })}
                            placeholder="Enter business name"
                            className={inputClass(!!errors.name)}
                        />
                    </div>

                    {errors.name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Business Slug
                    </label>

                    <div className="relative">
                        <Link2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            {...register("slug")}
                            placeholder="business-slug"
                            className={inputClass()}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Business Category
                    </label>

                    <div className="relative">
                        <Tag size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            {...register("category", {
                                required: "Category is required",
                            })}
                            placeholder="e.g. Restaurant, Agency, Salon"
                            className={inputClass(!!errors.category)}
                        />
                    </div>

                    {errors.category && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.category.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Services
                    </label>

                    <div className="relative">
                        <BriefcaseBusiness size={18} className="absolute left-4 top-4 text-muted-foreground" />

                        <textarea
                            rows={3}
                            {...register("services")}
                            placeholder="Enter your business services"
                            className={`${inputClass(!!errors.services)} resize-none pl-11`}
                        />
                    </div>
                    {errors.services && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.services.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Business Description
                    </label>

                    <div className="relative">
                        <FileText size={18} className="absolute left-4 top-4 text-muted-foreground" />

                        <textarea
                            rows={4}
                            {...register("description")}
                            placeholder="Describe your business..."
                            className={`${inputClass(!!errors.description)} resize-none pl-11`}
                        />
                    </div>
                    {errors.description && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.description.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Owner Name
                    </label>

                    <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            {...register("owner_name", {
                                required: "Owner name is required",
                            })}
                            placeholder="Enter owner name"
                            className={inputClass(!!errors.owner_name)}
                        />
                    </div>

                    {errors.owner_name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.owner_name.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Email Address
                    </label>

                    <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            type="email"
                            placeholder="you@example.com"
                            {...register("email", {
                                required: "Email is required",
                            })}
                            className={inputClass(!!errors.email)}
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
                        Google Review URL
                    </label>

                    <div className="relative">
                        <Star size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            type="url"
                            placeholder="https://g.page/r/your-business/review"
                            {...register("google_review_url")}
                            className={inputClass(!!errors.google_review_url)}
                        />
                    </div>
                    {errors.google_review_url && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.google_review_url.message}
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-foreground">
                        Review Page URL
                    </label>

                    <div className="relative">
                        <Link2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />

                        <input
                            readOnly
                            {...register("review_page_url")}
                            className={`${inputClass()} cursor-not-allowed opacity-70`}
                        />
                    </div>

                    <p className="text-xs text-muted-foreground">
                        Your public review page link.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                    {isSubmitting ? (
                        <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <Save size={17} />
                            Save
                        </>
                    )}
                </button>



            </form>




        </>
    )
}
