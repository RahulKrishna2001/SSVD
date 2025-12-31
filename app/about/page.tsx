import { Button } from "@/components/ui/button"
import { Award, Users, TrendingUp, Heart } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-muted">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/modern-architecture-team-planning-construction.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center py-32">
          <p className="text-sm uppercase tracking-[0.3em] mb-6 text-muted-foreground">About SSVD</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">Building Dreams Since 2008</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-muted-foreground">
            We are more than developers—we are visionaries dedicated to creating spaces where life unfolds beautifully.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2008, SSVD Real Estate Developers emerged from a simple yet powerful vision: to transform
                  the landscape of urban living through exceptional design and meticulous craftsmanship.
                </p>
                <p>
                  What began as a small team of passionate architects and engineers has evolved into one of the region's
                  most respected development firms, known for delivering projects that seamlessly blend aesthetics,
                  functionality, and sustainability.
                </p>
                <p>
                  Over 15 years, we've completed over 50 landmark projects, earning numerous industry awards and, most
                  importantly, the trust of thousands of satisfied clients who now call our developments home.
                </p>
              </div>
            </div>
            <div className="relative h-96 lg:h-[500px] rounded-lg overflow-hidden">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('/architecture-office-team-working-on-building-plans.jpg')`,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              The principles that guide every decision we make and every project we undertake.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Award,
                title: "Excellence",
                description: "We pursue perfection in every detail, from architectural design to final finishes.",
              },
              {
                icon: Users,
                title: "Integrity",
                description: "Transparency and honesty form the foundation of all our client relationships.",
              },
              {
                icon: TrendingUp,
                title: "Innovation",
                description: "We embrace new technologies and methods to create forward-thinking developments.",
              },
              {
                icon: Heart,
                title: "Passion",
                description: "Our love for creating exceptional spaces drives us to exceed expectations.",
              },
            ].map((value, index) => (
              <Card key={value.title} className="p-8 text-center hover:shadow-lg transition-shadow">
                <value.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { number: "15+", label: "Years of Excellence" },
              { number: "50+", label: "Completed Projects" },
              { number: "5000+", label: "Happy Clients" },
              { number: "25+", label: "Industry Awards" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-5xl md:text-6xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">
            Let's Build Something Extraordinary Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Whether you're looking for your dream home or planning a commercial development, our team is ready to bring
            your vision to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/projects">View Our Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
