
export default function DashboardLoading() {
    return (
        <div className="space-y-6 animate-pulse">

            <div className="space-y-2">
                <div className="h-7 w-36 rounded-lg bg-muted" />
                <div className="h-4 w-64 max-w-full rounded-md bg-muted" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="rounded-2xl border border-border bg-card p-5"
                    >
                        <div className="flex items-center justify-between">
                            <div className="h-4 w-28 rounded-md bg-muted" />

                            <div className="size-10 rounded-xl bg-muted" />
                        </div>

                        <div className="mt-5 h-8 w-24 rounded-lg bg-muted" />

                        <div className="mt-2 h-3 w-32 rounded-md bg-muted" />
                    </div>
                ))}

            </div>

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-5">

                <div className="space-y-6 xl:col-span-3">

                    <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">

                        <div className="flex items-center justify-between gap-4">
                            <div className="space-y-2">
                                <div className="h-5 w-32 rounded-md bg-muted" />
                                <div className="h-3 w-52 max-w-full rounded-md bg-muted" />
                            </div>

                            <div className="h-7 w-20 rounded-lg bg-muted" />
                        </div>

                        <div className="mt-7 flex justify-between">
                            <div className="h-4 w-24 rounded-md bg-muted" />
                            <div className="h-4 w-24 rounded-md bg-muted" />
                        </div>

                        <div className="mt-3 h-2.5 w-full rounded-full bg-muted" />

                        <div className="mt-5 h-3 w-56 max-w-full rounded-md bg-muted" />

                    </div>

                </div>

                <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 xl:col-span-2">

                    <div className="flex items-center gap-3">
                        <div className="size-10 rounded-xl bg-muted" />

                        <div className="space-y-2">
                            <div className="h-4 w-36 rounded-md bg-muted" />
                            <div className="h-3 w-44 max-w-full rounded-md bg-muted" />
                        </div>
                    </div>

                    <div className="mt-6 flex flex-col items-center">
                        <div className="size-48 rounded-2xl border border-border bg-muted sm:size-56" />

                        <div className="mt-3 h-3 w-44 rounded-md bg-muted" />
                    </div>

                    <div className="mt-6 space-y-2">
                        <div className="h-4 w-32 rounded-md bg-muted" />

                        <div className="h-11 w-full rounded-xl bg-muted" />
                    </div>

                    <div className="mt-4 h-11 w-full rounded-xl bg-muted" />

                </div>

            </div>

        </div>
    );
}
