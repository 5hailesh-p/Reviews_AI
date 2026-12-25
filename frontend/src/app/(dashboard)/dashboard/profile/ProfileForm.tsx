'use client'
import { profileFromSchema, profileFromType } from "@/lib/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { BriefcaseBusiness, CheckCircle2, ChevronDown, CircleX, FileText, Link2, Mail, Pencil, Save, Star, Store, Tag, UploadCloud, User, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";


type respnType = {
    success?: boolean,
    message?: string
}
export default function ProfileForm({ data }: any) {
    const [isOpen, setIsOpen] = useState(false);
    const [preview, setPreview] = useState<string | null>(
        data.logo || null
    );
    const [removeLogo, setRemoveLogo] = useState(false);
    const [respn, setRespn] = useState<respnType>()
    const [isDragging, setIsDragging] = useState(false);


    const removeImage = () => {
        setPreview(null);
        setRemoveLogo(true);

        setValue("logo", undefined, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    const handleImage = (file: File) => {
        setRemoveLogo(false);

        setValue("logo", file, {
            shouldValidate: true,
            shouldDirty: true,
        });

        setPreview(URL.createObjectURL(file));
    };
    // console.log(data)
    const {
        register,
        handleSubmit,
        setValue,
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
            services: data.services,
            description: data.description,
            google_review_url: data.google_review_url,
            logo: undefined,
            owner_name: data.owner_name,
            email: data.email,
            review_page_url: data.review_page_url,

        }
    })


    const onSubmit = async (data: profileFromType) => {

        const formData = new FormData();

        Object.entries(data).forEach(([key, value]) => {
            if (key === "logo") {
                if (value instanceof File && value.size > 0) {
                    formData.append("logo", value);
                }
                return;
            }

            if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });
        if (removeLogo === true) {
            formData.append("remove_logo", "true");
        }

        const res = await fetch(`/api/profile`, {
            method: 'PATCH',
            body: formData
        })
            .then(r => r.json())
            .catch(e => console.log(e))


        if (res?.success) {
            setRespn(res);
            setRemoveLogo(false);
        } else {
            setRespn(res)
        }

    }


    const inputClass = (error?: boolean) =>
        `w-full rounded-xl border bg-card py-3.5 pl-11 pr-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 ${error ? "border-destructive" : "border-input"
        }`;

    return (
        <>
            <div className="  overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

                {/* Accordion Header */}
                <div className="flex items-center justify-between gap-4 p-5">

                    <div>
                        <h2 className="text-lg font-bold text-foreground">
                            Business Profile
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage your business information and logo.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                        <Pencil size={16} />

                        {isOpen ? "Close" : "Edit Profile"}

                        <ChevronDown
                            size={16}
                            className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                </div>

                {/* Accordion Content */}
                <div
                    className={`grid transition-all duration-300 ease-in-out ${isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="border-t border-border p-5">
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
                                    readOnly
                                    {...register("slug")}
                                    className={`hidden}`}
                                    hidden
                                />


                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-foreground">
                                        Business Logo
                                    </label>

                                    <div
                                        onDragOver={(e) => {
                                            e.preventDefault();
                                            setIsDragging(true);
                                        }}
                                        onDragLeave={() => setIsDragging(false)}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            setIsDragging(false);

                                            const file = e.dataTransfer.files?.[0];

                                            if (file) {
                                                handleImage(file);
                                            }
                                        }}
                                        onClick={() => document.getElementById("logo-upload")?.click()}
                                        className={`relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 transition-all
            ${isDragging
                                                ? "border-primary bg-primary/10"
                                                : "border-input bg-card hover:border-primary"
                                            }
            ${errors.logo ? "border-destructive" : ""}
        `}
                                    >
                                        <input
                                            id="logo-upload"
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="hidden"
                                            onChange={(e) => {
                                                const file = e.target.files?.[0];

                                                if (file) handleImage(file);

                                                // e.target.value = "";
                                            }}
                                        />

                                        {preview ? (
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="relative h-32 w-32 overflow-hidden rounded-xl border bg-background">
                                                    <img
                                                        src={preview}
                                                        alt="Business Logo"
                                                        className="h-full w-full object-contain p-2"
                                                    />
                                                </div>

                                                <p className="text-sm font-medium">
                                                    Logo uploaded successfully
                                                </p>

                                                <p className="text-xs text-muted-foreground">
                                                    Click or drag to replace image
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        removeImage();
                                                    }}
                                                    className="absolute right-3 top-3 rounded-full bg-destructive p-2 text-white hover:bg-destructive/90"
                                                >
                                                    <X size={15} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center text-center">
                                                <UploadCloud
                                                    size={36}
                                                    className="mb-3 text-primary"
                                                />

                                                <p className="text-sm font-semibold">
                                                    {isDragging
                                                        ? "Drop your logo here"
                                                        : "Drag & drop your logo here"}
                                                </p>

                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    or click to browse files
                                                </p>

                                                <p className="mt-3 text-xs text-muted-foreground">
                                                    JPG, PNG, WEBP (Max 1MB)
                                                </p>
                                            </div>
                                        )}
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
                        </div>
                    </div>
                </div>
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

            </div>


        </>
    )
}
