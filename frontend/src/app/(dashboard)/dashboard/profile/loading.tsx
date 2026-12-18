
export default function Loading() {
    const shimmer =
        "animate-pulse rounded-lg bg-muted";

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="space-y-2">
                <div className={`${shimmer} h-8 w-48`} />
                <div className={`${shimmer} h-4 w-72 max-w-full`} />
            </div>

            {/* Business Overview */}
            <div className="rounded-2xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-center gap-4">

                    <div className={`${shimmer} h-14 w-14 shrink-0 rounded-xl`} />

                    <div className="min-w-0 flex-1 space-y-2">
                        <div className={`${shimmer} h-5 w-36`} />
                        <div className={`${shimmer} h-4 w-48 max-w-full`} />
                        <div className={`${shimmer} h-3 w-28`} />
                    </div>

                    <div className={`${shimmer} h-7 w-24 rounded-full`} />

                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">

                {/* Profile Form */}
                <div className="space-y-4 xl:col-span-2">

                    <div className="space-y-2">
                        <div className={`${shimmer} h-6 w-40`} />
                        <div className={`${shimmer} h-4 w-64 max-w-full`} />
                    </div>

                    <div className="rounded-2xl border border-border bg-card p-5 sm:p-7">

                        {/* Form Header */}
                        <div className="mb-6 flex items-center gap-3">
                            <div className={`${shimmer} h-11 w-11 rounded-xl`} />

                            <div className="flex-1 space-y-2">
                                <div className={`${shimmer} h-5 w-36`} />
                                <div className={`${shimmer} h-3 w-48 max-w-full`} />
                            </div>
                        </div>

                        {/* Business Fields */}
                        <div className="space-y-5">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="space-y-2">
                                    <div className={`${shimmer} h-4 w-32`} />
                                    <div
                                        className={`${shimmer} w-full rounded-xl ${item === 4 ? "h-28" : "h-11"
                                            }`}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Logo Upload */}
                        <div className="mt-6 space-y-3">
                            <div className={`${shimmer} h-4 w-28`} />
                            <div className={`${shimmer} h-32 w-full rounded-xl`} />
                        </div>

                        {/* Owner Information */}
                        <div className="mt-8 space-y-5">
                            <div className={`${shimmer} h-5 w-40`} />

                            {[1, 2].map((item) => (
                                <div key={item} className="space-y-2">
                                    <div className={`${shimmer} h-4 w-32`} />
                                    <div className={`${shimmer} h-11 w-full rounded-xl`} />
                                </div>
                            ))}
                        </div>

                        {/* Review Settings */}
                        <div className="mt-8 space-y-5">
                            <div className={`${shimmer} h-5 w-36`} />

                            <div className="space-y-2">
                                <div className={`${shimmer} h-4 w-36`} />
                                <div className={`${shimmer} h-11 w-full rounded-xl`} />
                            </div>

                            <div className={`${shimmer} h-20 w-full rounded-xl`} />
                        </div>

                        {/* Submit */}
                        <div className={`${shimmer} mt-8 h-12 w-full rounded-xl`} />

                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">

                    {/* Subscription */}
                    <div className="rounded-2xl border border-border bg-card p-5">

                        <div className="mb-5 flex items-center justify-between">
                            <div className={`${shimmer} h-5 w-32`} />
                            <div className={`${shimmer} h-6 w-16 rounded-full`} />
                        </div>

                        <div className={`${shimmer} h-8 w-28`} />
                        <div className={`${shimmer} mt-2 h-4 w-40`} />

                        <div className="my-5 space-y-2 rounded-xl bg-muted p-4">
                            <div className={`${shimmer} h-3 w-28`} />
                            <div className={`${shimmer} h-8 w-32`} />
                        </div>

                        <div className="space-y-5">
                            {[1, 2].map((item) => (
                                <div key={item} className="flex justify-between">
                                    <div className={`${shimmer} h-4 w-28`} />
                                    <div className={`${shimmer} h-4 w-20`} />
                                </div>
                            ))}

                            <div className={`${shimmer} h-2 w-full rounded-full`} />
                        </div>

                        <div className={`${shimmer} mt-6 h-11 w-full rounded-xl`} />

                    </div>

                    {/* Account Information */}
                    <div className="rounded-2xl border border-border bg-card p-5">

                        <div className={`${shimmer} mb-6 h-5 w-40`} />

                        <div className="space-y-6">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <div className={`${shimmer} h-5 w-5 rounded-md`} />

                                    <div className="flex-1 space-y-2">
                                        <div className={`${shimmer} h-3 w-24`} />
                                        <div className={`${shimmer} h-4 w-36 max-w-full`} />
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Security */}
                    <div className="rounded-2xl border border-border bg-card p-5">

                        <div className="flex items-center gap-3">
                            <div className={`${shimmer} h-11 w-11 rounded-xl`} />

                            <div className="flex-1 space-y-2">
                                <div className={`${shimmer} h-4 w-32`} />
                                <div className={`${shimmer} h-3 w-40 max-w-full`} />
                            </div>
                        </div>

                        <div className={`${shimmer} mt-4 h-10 w-full rounded-xl`} />

                    </div>

                </div>
            </div>
        </div>
    );
}
