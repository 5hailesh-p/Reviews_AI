
import Image from "next/image";
import {
    Sparkles,
    Clock,
    MessageSquareText,
    TrendingUp,
    Search,
    HeartHandshake,
    Target,
    Lightbulb,
    ArrowUpRight,
    ShieldCheck,
    Building2,
    Store,
    Stethoscope,
    Utensils,
    GraduationCap,
    WandSparkles,
    FileText,
    Copy,
    CheckCircle2, 
    Rocket,
    Users,
    LockKeyhole,
    Workflow,
    Sparkle,
    Heart, 
    ArrowRight, 
    Handshake,
} from "lucide-react";
 
import Section from "../compo/ui/Section";

// ==========================================
// 1. ABOUT HERO
// ==========================================

export function AboutHero() {
    return (
        <Section
            imgPath="/home/img/hero.webp"
            className="relative mx-auto max-w-7xl px-6 pb-20 pt-20 lg:px-8 lg:pt-28"
        >
            <div className="max-w-2xl">

                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    <Sparkles size={16} />
                    About Our Platform
                </div>

                <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                    Helping businesses
                    <span className="block text-primary">
                        grow with better
                    </span>
                    customer feedback.
                </h1>

                <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg">
                    We believe every great business deserves to be discovered.
                    Our AI-powered platform helps businesses turn genuine
                    customer experiences into thoughtful, natural review drafts
                    that make sharing feedback easier.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                        href="/register"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary/90"
                    >
                        Get Started
                        <ArrowUpRight size={17} />
                    </a>

                    <a
                        href="/features"
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                    >
                        Explore Features
                    </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-2">
                        <ShieldCheck size={16} className="text-primary" />
                        Authentic feedback
                    </span>

                    <span className="flex items-center gap-2">
                        <Sparkles size={16} className="text-primary" />
                        AI-powered assistance
                    </span>
                </div>

            </div>
        </Section>
    );
}


// ==========================================
// 2. THE PROBLEM WE SOLVE
// ==========================================

export function ProblemSection() {

    const problems = [
        {
            icon: Clock,
            title: "Too much time spent",
            description:
                "Businesses are busy serving customers. Asking for feedback and making the process simple can easily get overlooked.",
        },
        {
            icon: MessageSquareText,
            title: "Difficulty expressing feedback",
            description:
                "Happy customers may have great experiences but sometimes struggle to put their thoughts into words.",
        },
        {
            icon: TrendingUp,
            title: "Missed growth opportunities",
            description:
                "Without a consistent way to encourage genuine customer feedback, businesses may miss opportunities to build their online reputation.",
        },
    ];

    return (
        <section className="relative overflow-hidden bg-muted/40 py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                        The Challenge
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Great businesses deserve
                        <span className="block text-primary">
                            to be heard.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        Running a business takes hard work. But getting
                        customers to share their experiences shouldn't
                        be another difficult task.
                    </p>

                </div>

                <div className="mt-14 grid gap-6 md:grid-cols-3">

                    {problems.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                                    <Icon size={26} />
                                </div>

                                <h3 className="mt-6 text-xl font-semibold text-card-foreground">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}


// ==========================================
// 3. OUR MISSION & VISION
// ==========================================

export function MissionSection() {

    return (
        <section className="relative overflow-hidden py-20 lg:py-28">

            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">

                {/* Left Content */}
                <div>

                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Target size={15} />
                        Our Purpose
                    </span>

                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Making customer feedback
                        <span className="text-primary">
                            {" "}simpler for everyone.
                        </span>
                    </h2>

                    <p className="mt-6 text-base leading-8 text-muted-foreground">
                        Our mission is to make it easier for businesses
                        to collect and communicate genuine customer
                        experiences. We use AI to simplify the writing
                        process while keeping the customer's real
                        experience at the center.
                    </p>

                    <div className="mt-9 space-y-5">

                        <div className="flex gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Target size={21} />
                            </div>

                            <div>
                                <h3 className="font-semibold text-foreground">
                                    Our Mission
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    Help businesses make authentic customer
                                    feedback easier to express and share.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                <Lightbulb size={21} />
                            </div>

                            <div>
                                <h3 className="font-semibold text-foreground">
                                    Our Vision
                                </h3>
                                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                    Create a world where every business can
                                    build trust through genuine customer voices.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Visual */}
                <div className="relative">

                    <div className="absolute inset-8 rounded-full bg-primary/10 blur-3xl" />

                    <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-3 shadow-xl shadow-primary/5">

                        <Image
                            src="/home/img/hero.webp"
                            alt="AI-powered customer feedback platform"
                            width={900}
                            height={700}
                            className="aspect-[5/4] w-full rounded-2xl object-cover"
                        />

                    </div>

                    <div className="absolute -bottom-6 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xl sm:-left-8">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <HeartHandshake size={23} />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-foreground">
                                Built around people
                            </p>
                            <p className="text-xs text-muted-foreground">
                                Genuine experiences matter.
                            </p>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
 

// ==========================================
// 4. HOW OUR PLATFORM WORKS
// ==========================================

export function AboutHowItWorks() {

    const steps = [
        {
            number: "01",
            icon: Building2,
            title: "Add your business",
            description:
                "Enter your business name, industry, location and relevant details to give AI the context it needs.",
        },
        {
            number: "02",
            icon: WandSparkles,
            title: "Generate with AI",
            description:
                "Use genuine customer experiences and preferences to create natural, personalized review drafts.",
        },
        {
            number: "03",
            icon: FileText,
            title: "Review and personalize",
            description:
                "Check the generated content, correct anything inaccurate and make sure it reflects the real experience.",
        },
        {
            number: "04",
            icon: CheckCircle2,
            title: "Share your feedback",
            description:
                "Customers can edit and independently share their honest feedback through the appropriate review platform.",
        },
    ];

    return (
        <section className="bg-muted/40 py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Workflow size={15} />
                        Simple Process
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        From customer experience
                        <span className="block text-primary">
                            to meaningful feedback.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        We've made the process simple so businesses
                        can spend less time struggling with words
                        and more time serving their customers.
                    </p>

                </div>

                <div className="relative mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={index}
                                className="relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                            >

                                <div className="flex items-center justify-between">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Icon size={23} />
                                    </div>

                                    <span className="text-3xl font-bold text-primary/20">
                                        {step.number}
                                    </span>

                                </div>

                                <h3 className="mt-6 text-lg font-semibold text-card-foreground">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    {step.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}


// ==========================================
// 5. WHY CHOOSE OUR PLATFORM
// ==========================================

export function WhyChooseUs() {

    const features = [
        {
            icon: Sparkle,
            title: "AI-powered assistance",
            description:
                "Generate well-structured, natural-sounding drafts with the help of AI.",
        },
        {
            icon: Users,
            title: "Business-focused",
            description:
                "Add business-specific information to create more relevant and contextual content.",
        },
        {
            icon: Rocket,
            title: "Save valuable time",
            description:
                "Make the feedback-writing process easier without starting every review from scratch.",
        },
        {
            icon: ShieldCheck,
            title: "Authenticity comes first",
            description:
                "Keep real customer experiences at the center. AI assists with writing, never inventing experiences.",
        },
        {
            icon: LockKeyhole,
            title: "Simple experience",
            description:
                "Enjoy a clean and straightforward platform designed for everyday business owners.",
        },
        {
            icon: Workflow,
            title: "Flexible workflow",
            description:
                "Manage business information and generated drafts in one convenient workspace.",
        },
    ];

    return (
        <section className="py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">

                    <div className="max-w-2xl">

                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                            <Sparkles size={15} />
                            Why Choose Us
                        </span>

                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                            Everything you need to
                            <span className="text-primary">
                                {" "}simplify feedback.
                            </span>
                        </h2>

                        <p className="mt-5 text-base leading-8 text-muted-foreground">
                            Powerful AI assistance, simple workflows
                            and business-focused tools that make
                            managing review drafts easier.
                        </p>

                    </div>

                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                            >

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                                    <Icon size={23} />
                                </div>

                                <h3 className="mt-5 text-lg font-semibold text-card-foreground">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    {feature.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}


// ==========================================
// 6. WHO CAN BENEFIT
// ==========================================

export function WhoWeServe() {

    const industries = [
        {
            icon: Utensils,
            title: "Restaurants & Cafes",
            description:
                "Help happy diners express their genuine dining experiences.",
        },
        {
            icon: Store,
            title: "Retail Businesses",
            description:
                "Make it easier for shoppers to share their experiences.",
        },
        {
            icon: Stethoscope,
            title: "Healthcare Practices",
            description:
                "Help patients communicate their real service experiences.",
        },
        {
            icon: GraduationCap,
            title: "Education Centers",
            description:
                "Support genuine feedback from students and families.",
        },
        {
            icon: Building2,
            title: "Local Businesses",
            description:
                "Help local service providers build trust with their communities.",
        },
        {
            icon: Users,
            title: "Professional Services",
            description:
                "Make customer feedback easier to communicate across industries.",
        },
    ];

    return (
        <section className="bg-muted/40 py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Building2 size={15} />
                        Who We Serve
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Built for businesses
                        <span className="block text-primary">
                            of every kind.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        Whether you run a small local shop or manage
                        a growing business, our platform helps simplify
                        the way you work with customer feedback.
                    </p>

                </div>

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    {industries.map((industry, index) => {
                        const Icon = industry.icon;

                        return (
                            <div
                                key={index}
                                className="group flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-lg"
                            >

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                    <Icon size={22} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-card-foreground">
                                        {industry.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {industry.description}
                                    </p>
                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

// ==========================================
// 7. OUR CORE VALUES
// ==========================================

export function OurValues() {

    const values = [
        {
            icon: Heart,
            title: "Customer First",
            description:
                "We believe every customer experience matters. Real people and their feedback always come first.",
        },
        {
            icon: ShieldCheck,
            title: "Trust & Transparency",
            description:
                "We encourage honest feedback and transparent communication in everything we build.",
        },
        {
            icon: Lightbulb,
            title: "Continuous Innovation",
            description:
                "We use modern AI technology to make everyday business tasks simpler and smarter.",
        },
        {
            icon: Handshake,
            title: "Simplicity",
            description:
                "Technology should make life easier. We focus on creating tools anyone can use.",
        },
    ];

    return (
        <section className="py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary">
                        <Heart size={15} />
                        What We Believe
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Our values define
                        <span className="block text-primary">
                            everything we do.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-muted-foreground">
                        We are building more than just an AI tool.
                        We are building a simpler way for businesses
                        and customers to connect through genuine feedback.
                    </p>

                </div>

                <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {values.map((value, index) => {
                        const Icon = value.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                            >

                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                                    <Icon size={25} />
                                </div>

                                <h3 className="mt-6 text-lg font-semibold text-card-foreground">
                                    {value.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    {value.description}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}


// ==========================================
// 8. FINAL CALL TO ACTION
// ==========================================

export function AboutFinalCTA() {

    return (
        <section className="relative overflow-hidden px-6 py-20 lg:px-8 lg:py-28">

            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary px-6 py-16 shadow-2xl shadow-primary/15 sm:px-12 lg:px-20 lg:py-20">

                {/* Decorations */}
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border border-white/10 bg-white/10 blur-2xl" />

                <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border border-white/10 bg-white/10 blur-2xl" />

                <div className="relative mx-auto max-w-3xl text-center">

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-sm">
                        <Sparkles size={27} />
                    </div>

                    <h2 className="mt-7 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Ready to make customer feedback easier?
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                        Join businesses using AI to simplify review
                        writing and make genuine customer experiences
                        easier to share.
                    </p>

                    <div className="mt-9 flex flex-wrap items-center justify-center gap-4">

                        <a
                            href="/register"
                            className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-emerald-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-white/90"
                        >
                            Get Started Today
                            <ArrowRight size={17} />
                        </a>

                        <a
                            href="/pricing"
                            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
                        >
                            Explore Pricing
                        </a>

                    </div>

                    <p className="mt-7 text-xs text-white/70">
                        AI assistance for genuine customer feedback.
                    </p>

                </div>

            </div>
        </section>
    );
}
