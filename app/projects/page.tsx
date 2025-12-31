import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Home } from "lucide-react"

const projects = [
  {
    title: "Skyline Residences",
    location: "Downtown District",
    type: "Residential",
    status: "Completed",
    year: "2023",
    units: "120 Units",
    image: "/luxury-high-rise-apartment-building-glass-facade.jpg",
    description:
      "A 25-story luxury residential tower featuring state-of-the-art amenities and breathtaking city views.",
  },
  {
    title: "Heritage Plaza",
    location: "Business Quarter",
    type: "Commercial",
    status: "Completed",
    year: "2022",
    units: "50,000 sq ft",
    image: "/modern-commercial-office-building-architecture.jpg",
    description: "Premium Grade-A office space with sustainable design and cutting-edge technology infrastructure.",
  },
  {
    title: "Garden Villas",
    location: "Suburban Enclave",
    type: "Residential",
    status: "Completed",
    year: "2023",
    units: "45 Villas",
    image: "/luxury-modern-villa-with-garden-landscape.jpg",
    description: "Exclusive gated community of designer villas with private gardens and world-class clubhouse.",
  },
  {
    title: "Riverside Apartments",
    location: "Waterfront District",
    type: "Residential",
    status: "Under Construction",
    year: "2025",
    units: "200 Units",
    image: "/modern-waterfront-apartment-building-under-constru.jpg",
    description: "Contemporary living spaces along the riverfront with panoramic water views and premium amenities.",
  },
  {
    title: "Innovation Hub",
    location: "Tech Park",
    type: "Commercial",
    status: "In Planning",
    year: "2026",
    units: "100,000 sq ft",
    image: "/futuristic-commercial-tech-building-architecture.jpg",
    description: "Next-generation workspace designed for technology companies and creative industries.",
  },
  {
    title: "The Pinnacle",
    location: "City Center",
    type: "Mixed-Use",
    status: "Completed",
    year: "2021",
    units: "Multi-Use",
    image: "/luxury-mixed-use-building-retail-residential.jpg",
    description: "Iconic mixed-use development combining luxury residences, retail spaces, and dining experiences.",
  },
]

export default function ProjectsPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-muted">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/architectural-blueprints-and-modern-buildings.jpg')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center py-32">
          <p className="text-sm uppercase tracking-[0.3em] mb-6 text-muted-foreground">Our Portfolio</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">Exceptional Developments</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-muted-foreground">
            Explore our collection of award-winning residential and commercial projects that define modern living.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-500 border-0"
              >
                <div className="relative h-72 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url('${project.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={project.status === "Completed" ? "default" : "secondary"}
                      className="bg-background/90 text-foreground"
                    >
                      {project.status}
                    </Badge>
                  </div>
                </div>

                <div className="p-6">
                  <div className="mb-3">
                    <Badge variant="outline" className="mb-2">
                      {project.type}
                    </Badge>
                    <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Home className="h-4 w-4" />
                      <span>{project.units}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Interested in Our Projects?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Contact us to learn more about available properties or discuss your development needs.
          </p>
        </div>
      </section>
    </main>
  )
}
