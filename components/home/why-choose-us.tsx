"use client"

import { Award, Users, Lightbulb, CheckCircle } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Award,
    title: "Award-Winning Design",
    description:
      "Our projects have received multiple industry accolades for architectural innovation and sustainable design excellence.",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description:
      "We prioritize your vision and needs, ensuring personalized attention throughout the entire development process.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Quality",
    description:
      "Utilizing cutting-edge construction techniques and premium materials to deliver properties that stand the test of time.",
  },
  {
    icon: CheckCircle,
    title: "Proven Track Record",
    description: "Over 15 years of successful project completions with 100% client satisfaction and timely delivery.",
  },
]

export function WhyChooseUs() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Why Choose SSVD</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience the difference of working with a developer who values excellence, integrity, and innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="p-8 rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-lg group">
                <feature.icon className="h-12 w-12 mb-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
