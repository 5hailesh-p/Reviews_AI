import { getProfile } from "@/lib/dal"
import { ArrowUpRight, CalendarDays, CheckCircle2, CreditCard, Mail, ReceiptText, Settings, ShieldCheck, Store, UserRound } from "lucide-react";
import Link from "next/link";
import ProfileForm from "./ProfileForm";

export default async function page() {

    const res = await getProfile();
    const data = res.data
    // console.log(res)



    return (
        <>
            <div className="space-y-6">

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-foreground">
                        Profile Settings
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your business profile, subscription and account.
                    </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex flex-wrap items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-xl bg-secondary text-secondary-foreground">
                            {data.logo ? (
                                <img
                                    src={data.logo}
                                    alt="Business logo"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <Store size={26} />
                            )}
                        </div>

                        <div className="min-w-0 flex-1">
                            <h2 className="font-bold text-foreground">
                                {data.name}
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                {data.email}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {data.category || "Business category not added"}
                            </p>
                        </div>

                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                            {data.profile_complete ? "Completed" : "Incomplete"}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">

                    <div className="space-y-4 xl:col-span-2">
                        <div>
                            <h2 className="text-lg font-bold text-foreground">
                                Business Details
                            </h2>
                            <p className="text-sm text-muted-foreground">
                                Update your business information.
                            </p>
                        </div>

                        <ProfileForm data={data} />
                    </div>

                    <div className="space-y-6">

                        {/* Subscription */}
                        {/* <section className="rounded-2xl border border-border bg-card p-5">

                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <CreditCard size={19} className="text-primary" />
                                    <h2 className="font-bold">Current Plan</h2>
                                </div>

                                <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                                    {subscription.status}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold text-foreground">
                                {subscription.plan_name}
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {subscription.billing_cycle} subscription
                            </p>

                            <div className="my-5 rounded-xl bg-muted p-4">
                                <p className="text-xs text-muted-foreground">
                                    Subscription price
                                </p>
                                <p className="mt-1 text-2xl font-bold text-foreground">
                                    ₹{subscription.price}
                                    <span className="text-sm font-normal text-muted-foreground">
                                        /{subscription.billing_cycle}
                                    </span>
                                </p>
                            </div>

                            <div className="space-y-4">

                                <div className="flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CalendarDays size={16} />
                                        Next billing
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        {subscription.next_billing_date || "N/A"}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CheckCircle2 size={16} />
                                        Requests used
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        {subscription.used} / {subscription.limit}
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-muted">
                                    <div
                                        className="h-full rounded-full bg-primary"
                                        style={{
                                            width: `${subscription.limit > 0
                                                    ? Math.min(
                                                        (subscription.used / subscription.limit) * 100,
                                                        100
                                                    )
                                                    : 0
                                                }%`,
                                        }}
                                    />
                                </div>

                            </div>

                            <Link href="/dashboard/billing"
                                
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                            >
                                Manage Subscription
                                <ArrowUpRight size={16} />
                            </Link>

                        </section> */}

                        {/* Account Information */}
                        <section className="rounded-2xl border border-border bg-card p-5">

                            <div className="mb-5 flex items-center gap-2">
                                <Settings size={19} className="text-primary" />
                                <h2 className="font-bold">Account Information</h2>
                            </div>

                            <div className="space-y-5">

                                <div className="flex items-start gap-3">
                                    <UserRound size={18} className="mt-0.5 text-muted-foreground" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            Account Owner
                                        </p>
                                        <p className="mt-1 text-sm font-medium">
                                            {data.owner_name || "Not provided"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <Mail size={18} className="mt-0.5 text-muted-foreground" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            Email Address
                                        </p>
                                        <p className="mt-1 break-all text-sm font-medium">
                                            {data.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <ReceiptText size={18} className="mt-0.5 text-muted-foreground" />
                                    <div>
                                        <p className="text-xs text-muted-foreground">
                                            Profile Status
                                        </p>
                                        <span className={`mt-1 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${data.profile_complete
                                                    ? "bg-green-500/10 text-green-600"
                                                    : "bg-amber-500/10 text-amber-600"
                                                }`}
                                        >
                                            {data.profile_complete ? "Completed" : "Incomplete"}
                                        </span>
                                    </div>
                                </div>

                            </div>

                        </section>

                        {/* <section className="rounded-2xl border border-border bg-card p-5">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-secondary p-2.5 text-secondary-foreground">
                                    <ShieldCheck size={20} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-bold">Account Security</h3>
                                    <p className="text-xs text-muted-foreground">
                                        Manage your password and security.
                                    </p>
                                </div>
                            </div>

                            <Link href='/dashboard/settings/security'
                                 
                                className="mt-4 w-full rounded-xl border border-border px-4 py-2.5 text-sm font-semibold hover:bg-muted"
                            >
                                Security Settings
                            </Link>
                        </section> */}

                    </div>
                </div>

            </div>
        </>
    )
}
