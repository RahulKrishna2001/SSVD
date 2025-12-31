import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">Ready to Start Your Journey?</h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-90">
          Let's discuss how SSVD can bring your vision to life with exceptional design and unparalleled craftsmanship.
        </p>
        <Button asChild size="lg" variant="secondary" className="group text-lg px-8 py-6 h-auto">
          <Link href="/contact">
            Schedule a Consultation
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
