import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { Card } from "@/components/ui/card"

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
        <p className="text-muted-foreground leading-relaxed mb-8">
          Our team is ready to assist you with any inquiries about our projects, services, or investment opportunities.
        </p>
      </div>

      <div className="space-y-6">
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Email</h3>
              <a href="mailto:info@ssvd.com" className="text-muted-foreground hover:text-primary transition-colors">
                info@ssvd.com
              </a>
              <br />
              <a href="mailto:sales@ssvd.com" className="text-muted-foreground hover:text-primary transition-colors">
                sales@ssvd.com
              </a>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Phone</h3>
              <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">
                +1 (234) 567-890
              </a>
              <br />
              <a href="tel:+1234567891" className="text-muted-foreground hover:text-primary transition-colors">
                +1 (234) 567-891
              </a>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Office Address</h3>
              <p className="text-muted-foreground">
                123 Development Avenue
                <br />
                Suite 100, Business District
                <br />
                City, State 12345
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Business Hours</h3>
              <p className="text-muted-foreground">
                Monday - Friday: 9:00 AM - 6:00 PM
                <br />
                Saturday: 10:00 AM - 4:00 PM
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
