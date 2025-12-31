"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

const projects = [
  {
    title: "Skyline Residences",
    location: "Downtown District",
    type: "Residential",
    image: "/images/properties/property-7.png",
  },
  {
    title: "Heritage Plaza",
    location: "Business Quarter",
    type: "Commercial",
    image: "/contemporary-office-building-architecture.jpg",
  },
  {
    title: "Garden Villas",
    location: "Suburban Enclave",
    type: "Residential",
    image: "/luxury-villa-with-landscaped-garden.jpg",
  },
]

export function FeaturedProjects() {
  return (
    <section className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Discover our portfolio of exceptional developments that redefine modern living.
            </p>
          </div>
          <Button asChild variant="outline" className="mt-6 md:mt-0 group bg-transparent">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Link href="/projects" key={project.title}>
              <Card className="overflow-hidden group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative h-80 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                    style={{ backgroundImage: `url('${project.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-sm uppercase tracking-wider mb-2 opacity-80">{project.type}</p>
                    <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                    <p className="text-sm opacity-80">{project.location}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
