import { USER_GUIDE } from "@/lib/constant";
import { ArrowRight, CheckCircle2, Download, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
    return (
        <>
            <section className="relative overflow-hidden bg-background">

                <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-8 lg:pt-28">


                    <div className="mx-auto max-w-4xl text-center">

                        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-secondary-foreground">
                            <Sparkles size={15} className="text-primary" />
                            AI-Powered Google Review Generator
                        </div>

                        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
                            Get More Google Reviews.
                            <span className="mt-2 block text-primary">
                                Grow Your Business.
                            </span>
                        </h1>

                        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                            Turn customer feedback into ready-to-use Google
                            review suggestions with AI. Build customer trust,
                            improve your online presence, and help your business
                            grow with every happy customer.
                        </p>


                        <div className="mt-9 flex flex-wrap justify-center gap-4">

                            <Link
                                href="/register"
                                className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:opacity-90"
                            >
                                Get Started Free
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href={USER_GUIDE ?? ''} 
                                download
                                className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-7 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                            >
                                <Download size={16} />
                                User Guide
                            </Link>

                        </div>

                        <div className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-3">
                            {[
                                "Easy to set up",
                                "AI-powered suggestions",
                                "Made for all businesses",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2 text-sm text-muted-foreground"
                                >
                                    <CheckCircle2
                                        size={16}
                                        className="text-primary"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>

                    </div>

                    <div className="relative mx-auto mt-16 max-w-5xl">

                        <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />

                        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-2xl">
                            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                                <span className="size-2.5 rounded-full bg-red-400" />
                                <span className="size-2.5 rounded-full bg-yellow-400" />
                                <span className="size-2.5 rounded-full bg-green-400" />

                                <span className="ml-3 text-xs text-muted-foreground">
                                    Your Business Review Dashboard
                                </span>
                            </div>
                            <Image src='/home/img/hero.webp' className="rounded-xl" width='1024' height='100' alt="hero image" />
                            {/* 

                            <div className="flex min-h-[300px] items-center justify-center bg-muted/30 p-8 sm:min-h-[420px]">

                                <div className="max-w-md text-center">
                                    <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                        <Sparkles size={30} />
                                    </div>

                                    <h2 className="mt-5 text-xl font-bold text-foreground">
                                        Turn Customer Feedback Into Reviews
                                    </h2>

                                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                                        Scan your business, collect genuine customer
                                        feedback, and create AI-powered review suggestions.
                                    </p>
                                </div>

                            </div> */}
                        </div>
                    </div>

                </div>
            </section>


        </>
    )
}
