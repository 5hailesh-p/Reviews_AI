
import { Metadata } from "next"
import Container from "../compo/ui/Container"
import Section from "../compo/ui/Section"
import FeatureGrid from "../compo/ui/FeatureGrid"
import Cta from "../compo/ui/Cta"
import { AboutFinalCTA, AboutHero, AboutHowItWorks, MissionSection, OurValues, ProblemSection, WhoWeServe, WhyChooseUs } from "./AboutSections"

export const metadata: Metadata = {
  title: 'About'
}
export default function page() {
  return (
    <>
      <Container className="relative overflow-hidden bg-background">
 
        <AboutHero />
 
        <ProblemSection />
 
        <MissionSection />
 
        <AboutHowItWorks />
 
        <WhyChooseUs />
 
        <WhoWeServe />
 
        <OurValues />
 
        <AboutFinalCTA />

      </Container>
 
    </>
  )
}
