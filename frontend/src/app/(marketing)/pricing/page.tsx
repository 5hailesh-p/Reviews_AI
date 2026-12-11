import { Metadata } from "next"
import Container from "../compo/ui/Container"
import Section from "../compo/ui/Section"
import { HowItWorks } from "../compo/ui/HowItWorks"
import Cta from "../compo/ui/Cta"
import { Sparkles, Zap, Check, ArrowRight, WandSparkles, ShieldCheck, Clock, PackageOpen, } from "lucide-react";
import PriceSection from "./PriceSection"




// const Plans: PlanType[] = await getPrice();

export const metadata: Metadata = {
    title: 'Pricing'
}


export default function page() {

    return (
        <>

            <Container className="relative overflow-hidden bg-background">

                <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

                <Section
                    imgPath="/home/img/hero.webp"
                    className="relative mx-auto max-w-7xl px-6 pb-14 pt-24 text-center lg:px-8 lg:pt-28"
                >
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Sparkles size={16} />
                        Simple & Transparent Pricing
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        Choose the right plan
                        <span className="mt-2 block text-primary">
                            Grow your Google reviews.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Generate natural, SEO-friendly review suggestions with AI.
                        Choose a plan that fits your business and start building
                        your online reputation.
                    </p>
                </Section>

                <section className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-8">

                    <PriceSection />

                    <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-2">
                            <ShieldCheck size={16} className="text-primary" />
                            Secure payments
                        </span>

                        <span className="flex items-center gap-2">
                            <Zap size={16} className="text-primary" />
                            AI-powered generation
                        </span>

                        <span className="flex items-center gap-2">
                            <Clock size={16} className="text-primary" />
                            Get started instantly
                        </span>
                    </div>

                </section>

                <HowItWorks />
                <Cta />

            </Container>



        </>
    )
}
