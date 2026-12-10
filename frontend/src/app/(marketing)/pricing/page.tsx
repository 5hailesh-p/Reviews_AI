import { Metadata } from "next"
import Container from "../compo/ui/Container"
import Section from "../compo/ui/Section"
import { HowItWorks } from "../compo/ui/HowItWorks"
import Cta from "../compo/ui/Cta" 
import { getPrice } from "@/lib/api" 
import { PlanType } from "@/types/api"





const Plans:PlanType[] = await getPrice();

export const metadata: Metadata = {
    title: 'Pricing'
}


export default function page() {

    return (
        <>

            <Container className="relative overflow-hidden bg-background">

                <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

                <Section imgPath="/home/img/hero.webp" className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-8 lg:pt-28">
                    <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-7xl">
                        Get More Google Reviews.
                        <span className="mt-2 block text-primary">
                            Pricing Page.
                        </span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Turn customer feedback into ready-to-use Google
                        review suggestions with AI. Build customer trust,
                        improve your online presence, and help your business
                        grow with every happy customer.
                    </p>
                </Section>


                <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-8 lg:pt-28">
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {
                            Plans 
                            ?Plans.map((item, index) => (
                                <div key={index} className="group relative rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">


                                    <h1 className="text-lg font-semibold tracking-tight text-center text-card-foreground group-hover:text-primary"> {item.name}</h1>
                                    <p className="mt-3 text-sm leading-7 text-muted-foreground">desc: {item?.description}</p>
                                    <h6 className="mt-3 text-sm leading-7 text-muted-foreground">Price: {item?.currency} {item?.price}</h6>
                                    <h6 className="mt-3 text-sm leading-7 text-muted-foreground">billing_period: {item?.billing_period}</h6>  {item?.is_popular && <span>is_popular</span>} 
                                    <h6 className="text-xs font-medium text-muted-foreground">Daily Limit: {item?.monthly_generation_limit}</h6>

                                    <ul>
                                        {item?.features.map((sp, ind) => (
                                            <li key={ind} className="text-muted-foreground   ">
                                                {sp}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))
                            :<p>No Data Found</p>

                        }
                    </div>
                </div>

                <HowItWorks />
                <Cta />


            </Container>






        </>
    )
}
