import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              SSVD<span className="text-primary">®</span>
            </h3>
            <p className="text-sm leading-relaxed opacity-80">
              Crafting exceptional living spaces with unparalleled attention to detail and design excellence.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-sm hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>Residential Development</li>
              <li>Commercial Projects</li>
              <li>Property Management</li>
              <li>Investment Consulting</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@ssvd.com" className="text-sm hover:text-primary transition-colors">
                  info@ssvd.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-sm hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-sm opacity-80">123 Development Avenue, Suite 100</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-secondary-foreground/20 text-center">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} SSVD Real Estate Developers. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
