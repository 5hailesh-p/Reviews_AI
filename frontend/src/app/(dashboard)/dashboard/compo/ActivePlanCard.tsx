import {
    CalendarDays,
    Crown,
    Clock,
    Sparkles,
    ShieldCheck,
    ChartNoAxesColumnIncreasing,
} from "lucide-react";

export default function ActivePlanCard({ subscription,usage }: any) {
    const plan = subscription?.plan;

    const formatDate = (date: string | null) => {
        if (!date) return "No expiry date";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    };

    return (
        <div className="relative w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border p-5">
                <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                        <Crown size={24} />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-card-foreground">
                            Active Subscription
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Your current plan details
                        </p>
                    </div>
                </div>

                <span className="flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs font-semibold text-success">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    {subscription?.status}
                </span>
            </div>

            <div className="p-5">

                <div className="rounded-xl bg-secondary/50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                Current Plan
                            </p>

                            <h3 className="mt-2 text-3xl font-extrabold text-foreground">
                                {plan?.name}
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                {plan?.description}
                            </p>
                        </div>

                        <div className="rounded-xl bg-primary/10 p-3 text-primary">
                            <Sparkles size={28} />
                        </div>
                    </div>

                    <div className="mt-5 flex items-baseline gap-1">
                        <span className="text-3xl font-extrabold text-foreground">
                            {plan?.currency === "INR" ? "₹" : plan?.currency}
                            {Number(plan?.price || 0).toLocaleString("en-IN")}
                        </span>

                        <span className="text-sm text-muted-foreground">
                            / {plan?.billing_period}
                        </span>
                    </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">

                    <div className="rounded-xl border border-border p-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <CalendarDays size={17} />
                            <span className="text-xs font-medium">
                                Started On
                            </span>
                        </div>

                        <p className="mt-2 text-sm font-bold text-foreground">
                            {formatDate(subscription?.started_at)}
                        </p>
                    </div>

                    <div className="rounded-xl border border-border p-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock size={17} />
                            <span className="text-xs font-medium">
                                Expires On
                            </span>
                        </div>

                        <p className="mt-2 text-sm font-bold text-foreground">
                            {subscription?.expires_at
                                ? formatDate(subscription.expires_at)
                                : "Never expires"}
                        </p>
                    </div>
                </div>

                <div className="mt-6">
                    <h4 className="mb-4 flex items-center gap-2 text-sm font-bold text-foreground">
                        <ShieldCheck size={18} className="text-primary" />
                        Plan Usage
                    </h4>

                    <div className="grid gap-3 grid-cols-2">
                        <div className="rounded-xl border border-border p-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <ChartNoAxesColumnIncreasing size={17} />
                                <span className="text-xs font-medium">
                                    Used
                                </span>
                            </div>

                            <p className="mt-2 text-sm font-bold text-foreground">
                                 {usage.used}
                            </p>
                        </div>
                        <div className="rounded-xl border border-border p-4">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Sparkles size={17} />
                                <span className="text-xs font-medium">
                                    Remains
                                </span>
                            </div>

                            <p className="mt-2 text-sm font-bold text-foreground">
                                 {usage.remaining}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-6 rounded-xl border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-medium text-foreground">
                            Monthly AI Generation Limit
                        </span>

                        <span className="text-lg font-bold text-primary">
                    
                            {plan.monthly_generation_limit !== 0 ? plan.monthly_generation_limit : "Unlimited"}
                        </span>
                    </div>

                    <p className="mt-1 text-xs text-muted-foreground">
                        Maximum AI review requests per month
                    </p>
                </div>

            </div>
        </div>
    );
}