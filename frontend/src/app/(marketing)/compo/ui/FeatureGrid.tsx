import { QrCode, Sparkles, Star, ChartNoAxesCombined, Search, Smartphone, ArrowUpRight } from "lucide-react";

const features = [
    {
        icon: QrCode,
        title: "QR Code Review Collection",
        description:
            "Let customers scan a QR code to quickly access your business review page and share their experience.",
    },
    {
        icon: Sparkles,
        title: "AI Review Generator",
        description:
            "Turn genuine customer feedback into clear, natural review suggestions that customers can edit and use.",
    },
    {
        icon: Star,
        title: "Google Review Integration",
        description:
            "Connect customers directly to your Google review page and make sharing feedback simple.",
    },
    {
        icon: ChartNoAxesCombined,
        title: "Review Analytics",
        description:
            "Track review activity, monitor customer feedback, and understand your online reputation.",
    },
    {
        icon: Search,
        title: "Local SEO Growth",
        description:
            "Build trust and strengthen your local online presence with genuine customer reviews.",
    },
    {
        icon: Smartphone,
        title: "Mobile Friendly",
        description:
            "Give your customers a smooth review experience on smartphones, tablets, and desktops.",
    },
];

export default function FeatureGrid() {
    return (
        <>

            <section className="bg-background py-24 sm:py-28">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
 
                    <div className="mx-auto mb-16 max-w-2xl text-center">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground">
                            <Sparkles size={15} />
                            Powerful Features
                        </div>

                        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                            Everything You Need to
                            <span className="block text-primary">
                                Grow Your Business
                            </span>
                        </h2>

                        <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
                            From AI-powered review suggestions to QR code
                            collection, get all the tools you need to build
                            customer trust and grow your online presence.
                        </p>

                    </div>
 
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {
                            features.map((ft, index) => {
                                return (
                                    <div
                                        key={ft.title}
                                        className="group relative rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                                    >
                                        <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                            <ft.icon size={23} strokeWidth={1.8} />
                                        </div>
                                        <h3 className="text-lg font-semibold tracking-tight text-card-foreground">
                                            {ft.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-muted-foreground">
                                            {ft.description}
                                        </p>
                                        <div className="mt-6 flex items-center justify-between">
                                            <span className="text-xs font-medium text-muted-foreground">
                                                0{index + 1} / 06
                                            </span>

                                            <ArrowUpRight
                                                size={18}
                                                className="text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                                            />
                                        </div>
                                    </div>

                                )
                            })
                        }



                    </div>

                </div>
            </section >


        </>
    )
}
