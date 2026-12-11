import { Sparkles } from "lucide-react"
import { Metadata } from "next"
import Provider from "../components/providers/theme-provider"

export const metadata: Metadata = {
    title: 'Review AI Auth',
}
export default function layout({ children }: LayoutProps<'/'>) {
    return (
        <>
            <Provider>
                <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">

                    <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

                    <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

                    <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.03] blur-3xl" />

                    <div className="relative z-10 w-full max-w-5xl">

                        <div className="mb-7 flex flex-col items-center text-center">

                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                                <Sparkles size={24} />
                            </div>

                            <h1 className="text-xl font-bold tracking-tight text-foreground">
                                Review AI
                            </h1>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Smarter reviews. Stronger businesses.
                            </p>

                        </div>

                        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl shadow-primary/5 max-w-md mx-auto">

                            {children}

                        </div>

                        <p className="mt-6 text-center text-xs text-muted-foreground">
                            © {new Date().getFullYear()} Review AI. All rights reserved.
                        </p>

                    </div>

                </main>
            </Provider>
        </>
    )
}
