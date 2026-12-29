import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import Link from 'next/link'
export default function Cta() {
    return (
        <>


            <section className="bg-background px-6 py-24 sm:py-28">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 sm:px-12 lg:px-20 lg:py-20">
 
                    <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full border-[50px] border-primary-foreground/10" />

                    <div className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full bg-primary-foreground/10 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl text-center">
 
                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-2 text-sm font-medium text-primary-foreground">
                            <Sparkles size={15} />
                            Ready to Grow Your Business?
                        </div>
 
                        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
                            Turn Happy Customers Into
                            <span className="mt-2 block text-primary-foreground">
                                Google Reviews.
                            </span>
                        </h2>
 
                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-primary-foreground sm:text-lg">
                            Make it easy for customers to share their
                            experience. Use AI-powered review suggestions
                            to build trust, strengthen your online presence,
                            and grow your business.
                        </p>
 
                        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

                            <Link
                                href="/register"
                                className="inline-flex h-12 items-center gap-2 rounded-xl bg-background px-7 text-sm font-semibold text-foreground shadow-lg transition-all hover:-translate-y-0.5 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                Start for Free
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/features"
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-primary-foreground/50 bg-transparent px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            >
                                Explore Features
                            </Link>

                        </div>
 
                        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3">

                            {[
                                "Easy to get started",
                                "AI-powered suggestions",
                                "Customer-controlled reviews",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-sm font-medium text-primary-foreground"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="shrink-0"
                                    />
                                    {item}
                                </div>
                            ))}

                        </div>

                    </div>
                </div>
            </section>

        </>
    )
}
