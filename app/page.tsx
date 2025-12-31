import { Hero } from "@/components/home/hero"
import { WhyChooseUs } from "@/components/home/why-choose-us"
import { FeaturedProjects } from "@/components/home/featured-projects"
import { Testimonials } from "@/components/home/testimonials"
import { FAQ } from "@/components/home/faq"
import { CTA } from "@/components/home/cta"

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyChooseUs />
      <FeaturedProjects />
      <Testimonials />
      <FAQ />
      <CTA />
    </main>
  )
}
