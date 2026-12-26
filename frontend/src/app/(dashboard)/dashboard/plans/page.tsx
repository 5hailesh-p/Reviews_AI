import { getPlans } from "@/lib/api"
import { getCurrentPlan } from "@/lib/dal"
import { PlanType } from "@/types/api"
import { Check, Crown, Sparkles } from "lucide-react"
import ActivePlanCard from "../compo/ActivePlanCard"



export default async function page() {
    const plans = await getPlans()
    const currentPlan = (await getCurrentPlan()).data

    return (
        <>  
            <ActivePlanCard subscription={currentPlan.subscription} usage={currentPlan.usage} />

            <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">

                {plans &&
                    plans.map((plan: PlanType) => (
                        <div key={plan.id} className="group relative w-full overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                            <div className="h-1.5 w-full bg-primary" />

                            <div className="p-6">

                                <div className="flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                                        <Crown size={24} />
                                    </div>

                                    {plan.is_popular && <span className="rounded-full bg-amber-500   px-3 py-1 text-xs font-semibold text-black">
                                        Popular
                                    </span>}
                                </div>

                                <div className="mt-5">
                                    <h2 className="text-2xl font-bold tracking-tight">
                                        {plan.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {plan.description}
                                    </p>
                                </div>

                                <div className="mt-6 flex items-baseline gap-1">
                                    <span className="text-sm font-semibold text-muted-foreground">
                                        {plan.currency === 'INR' ? '₹' : ''}
                                    </span>

                                    <span className="text-4xl font-extrabold tracking-tight">
                                        {plan.price}
                                    </span>

                                    <span className="text-sm text-muted-foreground">
                                        {plan.billing_period}
                                    </span>
                                </div>

                                <div className="mt-6 rounded-xl border border-border bg-muted/50 p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Sparkles size={17} className="text-primary" />

                                            <span className="text-sm font-medium">
                                                AI Generations
                                            </span>
                                        </div>

                                        <span className="text-lg font-bold text-primary">
                                            {plan.monthly_generation_limit !== 0 ? plan.monthly_generation_limit : "Unlimited"}
                                        </span>
                                    </div>

                                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-border">
                                        <div className="h-full w-full rounded-full bg-primary" />
                                    </div>

                                    <p className="mt-2 text-xs text-muted-foreground">
                                        {plan.monthly_generation_limit !== 0 ? plan.monthly_generation_limit : "Unlimited"} AI review requests available per month
                                    </p>
                                </div>

                                <div className="mt-6">
                                    <h3 className="text-sm font-semibold">
                                        What's included
                                    </h3>

                                    <ul className="mt-4 space-y-4">
                                        {plan.features.map((feature, index) => (
                                            <li
                                                key={index}
                                                className="flex items-center gap-3 text-sm"
                                            >
                                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                                                    <Check size={13} strokeWidth={3} />
                                                </span>

                                                <span className="text-muted-foreground">
                                                    {feature}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {currentPlan.effective_plan.id === plan.id && <button
                                    type="button"
                                    disabled
                                    className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-primary px-5 py-3 text-sm font-semibold text-foreground"
                                >
                                    Active Plan
                                    <Check size={17} />
                                </button>}

                                {parseInt(plan.price) === 0 && <p className="mt-3 text-center text-xs text-muted-foreground">
                                    No payment required. Start for free.
                                </p>}
                            </div>
                        </div>
                    ))


                }


            </div>



        </>
    )
}
