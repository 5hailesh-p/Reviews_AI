
export default function loading() {
    return (

        <div className="animate-pulse space-y-6">

            {/* ACTIVE SUBSCRIPTION SKELETON */}
            <div className="w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm">

                {/* Header */}
                <div className="flex items-center justify-between gap-4 border-b border-border p-5">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-muted" />

                        <div className="space-y-2">
                            <div className="h-4 w-40 rounded bg-muted" />
                            <div className="h-3 w-48 rounded bg-muted" />
                        </div>
                    </div>

                    <div className="h-7 w-20 rounded-full bg-muted" />
                </div>

                <div className="space-y-6 p-5">

                    {/* Current Plan */}
                    <div className="rounded-xl bg-muted/50 p-5">
                        <div className="flex items-start justify-between">
                            <div className="space-y-3">
                                <div className="h-3 w-24 rounded bg-muted" />
                                <div className="h-8 w-32 rounded bg-muted" />
                                <div className="h-3 w-52 rounded bg-muted" />
                            </div>

                            <div className="h-14 w-14 rounded-xl bg-muted" />
                        </div>

                        <div className="mt-5 h-9 w-32 rounded bg-muted" />
                    </div>

                    {/* Subscription Dates */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[1, 2].map((item) => (
                            <div
                                key={item}
                                className="rounded-xl border border-border p-4"
                            >
                                <div className="h-4 w-24 rounded bg-muted" />
                                <div className="mt-3 h-4 w-36 rounded bg-muted" />
                            </div>
                        ))}
                    </div>

                    {/* Usage */}
                    <div>
                        <div className="mb-4 h-4 w-28 rounded bg-muted" />

                        <div className="grid grid-cols-2 gap-3">
                            {[1, 2].map((item) => (
                                <div
                                    key={item}
                                    className="rounded-xl border border-border p-4"
                                >
                                    <div className="h-3 w-16 rounded bg-muted" />
                                    <div className="mt-3 h-6 w-12 rounded bg-muted" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Monthly Limit */}
                    <div className="rounded-xl border border-border p-4">
                        <div className="flex items-center justify-between">
                            <div className="h-4 w-44 rounded bg-muted" />
                            <div className="h-6 w-12 rounded bg-muted" />
                        </div>

                        <div className="mt-3 h-3 w-56 rounded bg-muted" />
                    </div>

                </div>
            </div>

            {/* AVAILABLE PLANS SKELETON */}
            <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">

                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
                    >
                        <div className="h-1.5 w-full bg-muted" />

                        <div className="p-6">

                            {/* Header */}
                            <div className="flex items-center justify-between">
                                <div className="h-12 w-12 rounded-xl bg-muted" />
                                <div className="h-6 w-16 rounded-full bg-muted" />
                            </div>

                            {/* Plan Name */}
                            <div className="mt-5 space-y-3">
                                <div className="h-7 w-28 rounded bg-muted" />
                                <div className="h-3 w-48 rounded bg-muted" />
                            </div>

                            {/* Price */}
                            <div className="mt-6 flex items-center gap-2">
                                <div className="h-10 w-28 rounded bg-muted" />
                                <div className="h-3 w-16 rounded bg-muted" />
                            </div>

                            {/* AI Generations */}
                            <div className="mt-6 rounded-xl border border-border bg-muted/50 p-4">
                                <div className="flex items-center justify-between">
                                    <div className="h-4 w-28 rounded bg-muted" />
                                    <div className="h-5 w-10 rounded bg-muted" />
                                </div>

                                <div className="mt-3 h-2 w-full rounded-full bg-muted" />

                                <div className="mt-3 h-3 w-44 rounded bg-muted" />
                            </div>

                            {/* Features */}
                            <div className="mt-6">
                                <div className="h-4 w-28 rounded bg-muted" />

                                <div className="mt-4 space-y-4">
                                    {[1, 2, 3].map((feature) => (
                                        <div
                                            key={feature}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="h-5 w-5 shrink-0 rounded-full bg-muted" />
                                            <div className="h-3 w-40 rounded bg-muted" />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Button */}
                            <div className="mt-8 h-11 w-full rounded-xl bg-muted" />

                        </div>
                    </div>
                ))}

            </div>
        </div>

    )
}
