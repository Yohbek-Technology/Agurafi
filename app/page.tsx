import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ClientTicker } from "@/components/client-ticker"
import { Solutions } from "@/components/solutions"
import { ServicesOverview } from "@/components/services-overview"
import { Challenges } from "@/components/challenges"
import { WhyChooseUs } from "@/components/why-choose-us"
import { HowWeWork } from "@/components/how-we-work"
import { SocialProof } from "@/components/social-proof"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ClientTicker />
        <Solutions />
        <ServicesOverview />
        <Challenges />
        <WhyChooseUs />
        <HowWeWork />
        <SocialProof />
        <Team />
      </main>
      <Footer />
    </>
  )
}
