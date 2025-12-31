"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What types of properties does SSVD develop?",
    answer:
      "SSVD specializes in luxury residential properties, commercial developments, and mixed-use projects. Our portfolio includes high-end apartments, villas, office spaces, and retail complexes.",
  },
  {
    question: "How long does a typical project take from start to completion?",
    answer:
      "Project timelines vary based on scope and complexity. Residential projects typically take 18-24 months, while larger commercial developments may require 24-36 months. We provide detailed timelines during initial consultations.",
  },
  {
    question: "Does SSVD offer property management services?",
    answer:
      "Yes, we offer comprehensive property management services for all our developments, including maintenance, tenant relations, and facility management to ensure long-term value.",
  },
  {
    question: "What sets SSVD apart from other developers?",
    answer:
      "Our commitment to architectural excellence, sustainable building practices, premium materials, and personalized client service distinguishes us. We have a proven track record of on-time delivery and 100% client satisfaction.",
  },
  {
    question: "Are SSVD properties environmentally sustainable?",
    answer:
      "Absolutely. Sustainability is core to our development philosophy. We incorporate energy-efficient systems, sustainable materials, and green building certifications in all our projects.",
  },
  {
    question: "How can I schedule a consultation?",
    answer:
      "You can schedule a consultation by visiting our Contact page, calling our office directly, or filling out the inquiry form. Our team will respond within 24 hours to arrange a meeting.",
  },
]

export function FAQ() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Find answers to common questions about our development process and services.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background border border-border rounded-lg px-6 hover:border-primary transition-colors"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="text-lg font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
