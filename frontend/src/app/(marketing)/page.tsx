import Cta from "./compo/ui/Cta";
import FeatureGrid from "./compo/ui/FeatureGrid";
import Hero from "./compo/ui/Hero";
import { HowItWorks } from "./compo/ui/HowItWorks";


export default function page() {
    return (
        <>
            <Hero />
            <FeatureGrid />
            <HowItWorks/>
            <Cta/>
        </>
    )
}
