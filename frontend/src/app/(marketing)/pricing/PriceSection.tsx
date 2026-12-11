'use client'
import { getPrice } from "@/lib/api"
import { PlanType } from "@/types/api"
import { ArrowRight, Check, PackageOpen, Sparkles, WandSparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react"



const Plans: PlanType[] = await getPrice();

export default function PriceSection() {

    // const [Plans,setPlans] = useState<PlanType>()
    // useEffect(  ()=>{
    // setPlans(await getPrice())
    // },[])
    return (
        <>


            <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">

                {Plans?.length > 0 ? (
                    Plans.map((item, index) => (
                        <div
                            key={index}
                            className={`group relative flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item?.is_popular
                                ? "border-primary bg-card shadow-lg shadow-primary/10 ring-1 ring-primary/20"
                                : "border-border bg-card hover:border-primary/40"
                                }`}
                        >

                            {item?.is_popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20">
                                        <Sparkles size={13} />
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <div className="mb-6 text-center">
                                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                                    <Zap size={23} />
                                </div>

                                <h2 className="text-xl font-bold text-card-foreground">
                                    {item.name}
                                </h2>

                                <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                                    {item?.description}
                                </p>
                            </div>

                            <div className="mb-6 rounded-xl bg-muted/60 px-4 py-5 text-center">
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {item?.currency}
                                    </span>

                                    <span className="text-4xl font-bold tracking-tight text-foreground">
                                        {item?.price}
                                    </span>
                                </div>

                                <p className="mt-2 text-sm text-muted-foreground">
                                    {item?.billing_period}
                                </p>
                            </div>

                            <div className="mb-6 flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3">
                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <WandSparkles size={16} className="text-primary" />
                                    Generation limit
                                </div>

                                <span className="font-semibold text-foreground">
                                    {item?.monthly_generation_limit ? item?.monthly_generation_limit : 'No Limit'}
                                </span>
                            </div>

                            <div className="flex-1">
                                <h3 className="mb-4 text-sm font-semibold text-foreground">
                                    What's included
                                </h3>

                                <ul className="space-y-3">
                                    {item?.features?.map((feature, ind) => (
                                        <li
                                            key={ind}
                                            className="flex items-start gap-3 text-sm leading-6 text-muted-foreground"
                                        >
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                                <Check size={13} strokeWidth={2.5} />
                                            </span>

                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${item?.is_popular
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90"
                                    : "border border-border bg-muted text-foreground hover:border-primary hover:bg-primary/10 hover:text-primary"
                                    }`}
                            >
                                Get Started
                                <ArrowRight size={16} />
                            </button>

                        </div>
                    ))
                ) : (
                    <div className="col-span-full rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <PackageOpen size={24} />
                        </div>

                        <h3 className="font-semibold text-foreground">
                            No pricing plans available
                        </h3>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Pricing plans will appear here once available.
                        </p>
                    </div>
                )}

            </div>

        </>
    )
}
