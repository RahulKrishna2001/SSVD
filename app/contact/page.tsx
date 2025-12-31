import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { ContactMap } from "@/components/contact/contact-map"

export default function ContactPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-muted">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/modern-office-building-lobby-reception.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center py-32">
          <p className="text-sm uppercase tracking-[0.3em] mb-6 text-muted-foreground">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">Let's Start a Conversation</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-muted-foreground">
            Whether you're ready to begin your project or simply have questions, we're here to help.
          </p>
        </div>
      </section>

      {/* Contact Form and Info Section */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>

      {/* Map Section */}
      <ContactMap />
    </main>
  )
}
