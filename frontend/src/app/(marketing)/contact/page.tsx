import { Metadata } from "next"
import Container from "../compo/ui/Container"
import Section from "../compo/ui/Section"
import ContactForm from "../compo/ui/ContactForm"
import {
    Mail,
    MessageCircle,
    Clock,
    Headphones,
    Sparkles,
    ArrowRight,
} from "lucide-react";
import Cta from "../compo/ui/Cta";

export const metadata: Metadata = {
    title: 'Contact'
}
export default function page() {
    return (
        <>

            <Container className="relative overflow-hidden bg-background">

                <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

                <section className="relative px-6 pb-14 pt-24 text-center lg:pt-28">

                    <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                        <Sparkles size={16} />
                        We're Here to Help
                    </div>

                    <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                        Let's start a
                        <span className="block text-primary">
                            conversation.
                        </span>
                    </h1>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Have a question about our AI review generator?
                        Need help with your account or want to share feedback?
                        We'd love to hear from you.
                    </p>

                </section>

                <section className="relative mx-auto max-w-7xl px-6 pb-24 lg:px-8">

                    <div className="grid items-start gap-8 lg:grid-cols-5">

                        <div className="space-y-6 lg:col-span-2">

                            <div>
                                <h2 className="text-2xl font-bold text-foreground">
                                    Get in touch
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                    We're happy to help you get the most out
                                    of our platform. Send us a message and
                                    tell us what you need.
                                </p>
                            </div>

                            <div className="space-y-4">

                                <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Mail size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-foreground">
                                            Email Support
                                        </h3>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Send us your questions anytime.
                                        </p>

                                        <a
                                            href="mailto:support@example.com"
                                            className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                                        >
                                            Contact Support
                                            <ArrowRight size={14} />
                                        </a>
                                    </div>
                                </div>

                                <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <MessageCircle size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-foreground">
                                            Product Assistance
                                        </h3>

                                        <p className="mt-1 text-sm leading-7 text-muted-foreground">
                                            Need help using our AI review
                                            generation tools? We're here to help.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-primary/40">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Clock size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-foreground">
                                            Support Hours
                                        </h3>

                                        <p className="mt-1 text-sm leading-7 text-muted-foreground">
                                            Reach out anytime and we'll
                                            respond as soon as possible.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">
                                <div className="flex items-center gap-2 text-primary">
                                    <Headphones size={19} />
                                    <span className="text-sm font-semibold">
                                        Need assistance?
                                    </span>
                                </div>

                                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                    Whether it's a technical question,
                                    billing concern or feature suggestion,
                                    feel free to contact us.
                                </p>
                            </div>

                        </div>

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-primary/5 sm:p-8 lg:col-span-3">

                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-card-foreground">
                                    Send us a message
                                </h2>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    Fill out the form below and we'll get
                                    back to you.
                                </p>
                            </div>

                            <ContactForm />

                        </div>

                    </div>

                </section>

                <Cta />

            </Container>

        </>
    )
}
