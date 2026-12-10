import { Metadata } from "next"
import Container from "../compo/ui/Container"
import Section from "../compo/ui/Section"
import ContactForm from "../compo/ui/ContactForm"

export const metadata: Metadata = {
    title: 'Contact'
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
                            Contact Page.
                        </span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Turn customer feedback into ready-to-use Google
                        review suggestions with AI. Build customer trust,
                        improve your online presence, and help your business
                        grow with every happy customer.
                    </p>
                </Section>
            </Container>

            <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-8 lg:pt-28">
                <h3>Contact Form</h3>
                <ContactForm />
            </div>

        </>
    )
}
