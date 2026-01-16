import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const SaaSPlatforms = () => (
  <Section id="solutions">
    <Container>
      <div className="text-center mb-16">
        <Badge>Enterprise Solutions</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase">Proprietary Platforms</h2>
        <p className="text-muted max-w-2xl mx-auto">
          We build and license our own enterprise-grade software to solve specific industry problems.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Guestia / Restaurant */}
        <div className="bg-surface border border-border p-8 hover:border-primary transition-colors">
          <h3 className="text-xl font-bold text-foreground">Guestia</h3>
          <p className="text-xs font-bold text-primary uppercase tracking-wide mb-4">Hospitality Management</p>
          <p className="text-muted text-sm mb-6 leading-relaxed">
            A comprehensive solution for restaurants and cafes. Includes Guest Management, 
            Reservation systems, and detailed analytics.
          </p>
          <Button variant="outline">Request Demo</Button>
        </div>

        {/* POS System */}
        <div className="bg-surface border border-border p-8 hover:border-primary transition-colors">
          <h3 className="text-xl font-bold text-foreground">Pixora POS</h3>
          <p className="text-xs font-bold text-primary uppercase tracking-wide mb-4">Retail Operating System</p>
          <p className="text-muted text-sm mb-6 leading-relaxed">
            Cloud-based Point of Sale system. Manage inventory, sales, and staff 
            performance from a unified dashboard.
          </p>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>
    </Container>
  </Section>
);