
import { USER_GUIDE } from "@/lib/constant";
import { QrCode, Sparkles, ExternalLink, ArrowRight, CheckCircle2, Download, } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: QrCode,
        title: "Scan Your Business QR Code",
        description:
            "Customers simply scan your unique QR code using their phone. They can access your business review page instantly without downloading an app.",
        points: [
            "Quick QR code scanning",
            "Works on any smartphone",
            "No app installation required",
        ],
    },
    {
        number: "02",
        icon: Sparkles,
        title: "Generate a Review with AI",
        description:
            "Customers share their genuine experience. Our AI helps turn their feedback into a natural review suggestion that they can edit.",
        points: [
            "AI-powered review suggestions",
            "Simple and natural language",
            "Customers stay in control",
        ],
    },
    {
        number: "03",
        icon: ExternalLink,
        title: "Post Your Review on Google",
        description:
            "Customers can copy their preferred review and open your Google review page to submit it themselves.",
        points: [
            "Direct link to Google Reviews",
            "Customer-approved review text",
            "Build your online reputation",
        ],
    },
];

export function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="overflow-hidden bg-muted/40 py-24 sm:py-28"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
 
                <div className="mx-auto mb-16 max-w-2xl text-center">

                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-secondary-foreground">
                        <Sparkles size={15} className="text-primary" />
                        How It Works
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Get More Google Reviews
                        <span className="block text-primary">
                            in 3 Easy Steps
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
                        Getting customer reviews has never been easier.
                        Let AI simplify the process while your customers
                        stay in control of their feedback.
                    </p>

                </div>
 
                <div className="grid gap-6 lg:grid-cols-3">

                    {steps.map((st, index) => {

                        return (
                            <div
                                key={st.number}
                                className="relative rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >

                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
                                        <st.icon size={26} />
                                    </div>

                                    <span className="text-4xl font-bold tracking-tight text-primary/15">

                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-card-foreground">
                                    {st.title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                    {st.description}
                                </p>

                                <div className="mt-7 space-y-3 border-t border-border pt-6">
                                    {st.points.map((p, index) => (
                                        <div
                                            key={`points${index}`}
                                            className="flex items-center gap-2.5 text-sm text-foreground"
                                        >
                                            <CheckCircle2
                                                size={17}
                                                className="shrink-0 text-primary"
                                            />
                                            {p}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-7 flex items-center justify-between">
                                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                        Step {st.number}
                                    </span>

                                    {index !== 2 && (
                                        <ArrowRight
                                            size={18}
                                            className="text-primary"
                                        />
                                    )}
                                </div>

                            </div>
                        );
                    })}

                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-muted-foreground">
                        Ready to make collecting Google reviews easier?
                    </p>

                    <a
                        href={USER_GUIDE ?? ''}
                        download
                        className="mt-4 inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                        Download User Guide
                        <Download size={17} />
                    </a>
                </div>

            </div>
        </section>
    );
}
