import { Sparkles } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";


interface SecProps {
    children: ReactNode,
    imgPath?: string,
    className?: string
}

export default function Section({ children, imgPath = "/home/img/hero.webp", className = "", }: SecProps) {
    return (
        <section className={`relative isolate overflow-hidden ${className}`}>

            <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 sm:grid-cols-2 sm:gap-10 lg:gap-20 lg:px-8 lg:py-24">

                <div className="relative z-10 w-full text-center sm:text-left">
                    {children}
                </div>

                <div className="relative mx-auto w-full max-w-xl">

                    <div className="absolute inset-10 rounded-full bg-primary/15 blur-3xl" />

                    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-2 shadow-2xl shadow-primary/5">

                        <Image
                            src={imgPath}
                            width={1024}
                            height={768}
                            alt="AI review generation preview"
                            priority
                            className="h-auto w-full rounded-2xl object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
                        />

                    </div>

                    <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-card p-3 shadow-xl sm:-left-8">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Sparkles size={20} />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-foreground">
                                AI Powered
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Smarter review generation
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

