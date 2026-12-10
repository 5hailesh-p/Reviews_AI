import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import Link from 'next/link'
export default function Cta() {
    return (
        <>

            <section className="bg-background px-6 py-24 sm:py-28">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 sm:px-12 lg:px-20 lg:py-20">

                    <div className="pointer-events-none absolute -right-24 -top-32 size-96 rounded-full border-[50px] border-white/10" />

                    <div className="pointer-events-none absolute -bottom-40 -left-20 size-80 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl text-center">

                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white">
                            <Sparkles size={15} />
                            Ready to Grow Your Business?
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Turn Happy Customers Into
                            <span className="block mt-2 text-white/80">
                                Google Reviews.
                            </span>
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                            Make it easy for customers to share their
                            experience. Use AI-powered review suggestions
                            to build trust, strengthen your online presence,
                            and grow your business.
                        </p>

                        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

                            <Link
                                href="/register"
                                className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-7 text-sm font-semibold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white/90"
                            >
                                Start for Free
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/features"
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 text-sm font-semibold text-white transition-colors hover:bg-white/20"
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
                                    className="flex items-center gap-2 text-sm text-white/80"
                                >
                                    <CheckCircle2 size={16} />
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
