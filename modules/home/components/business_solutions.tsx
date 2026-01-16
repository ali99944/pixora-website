import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Utensils, CreditCard, CalendarCheck, Users } from 'lucide-react';

export const BusinessSolutions = () => (
  <Section id="solutions" background="gray">
    <Container className='px-8'>
      <div className="text-center mb-16">
        <Badge>Enterprise Solutions</Badge>
        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">Business Systems</h2>
        <p className="text-muted max-w-2xl mx-auto text-center">
          We license and customize our proprietary engines to solve specific industry problems.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Guestia */}
        <div className="bg-white border border-border p-8 rounded-sm hover:border-primary transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded text-primary"><Utensils className="w-6 h-6"/></div>
            <h3 className="text-xl font-bold text-foreground uppercase">Guestia</h3>
          </div>
          <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">Hospitality Management</p>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            Full-stack restaurant OS. Features table reservation, guest CRM, kitchen display systems (KDS), and inventory logic.
          </p>
          <Button variant="outline">View Demo</Button>
        </div>

        {/* POS */}
        <div className="bg-white border border-border p-8 rounded-sm hover:border-primary transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded text-primary"><CreditCard className="w-6 h-6"/></div>
            <h3 className="text-xl font-bold text-foreground uppercase">Pixora POS</h3>
          </div>
          <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">Retail Operating System</p>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            Cloud-native Point of Sale. Syncs sales across locations, manages employee shifts, and provides real-time revenue analytics.
          </p>
          <Button variant="outline">View Demo</Button>
        </div>

        {/* Booking */}
        <div className="bg-white border border-border p-8 rounded-sm hover:border-primary transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded text-primary"><CalendarCheck className="w-6 h-6"/></div>
            <h3 className="text-xl font-bold text-foreground uppercase">BookFlow</h3>
          </div>
          <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">Service Booking Engine</p>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            For clinics and consultants. Automated scheduling, deposit handling, and calendar sync.
          </p>
          <Button variant="outline">Learn More</Button>
        </div>

        {/* HR/Internal */}
        <div className="bg-white border border-border p-8 rounded-sm hover:border-primary transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded text-primary"><Users className="w-6 h-6"/></div>
            <h3 className="text-xl font-bold text-foreground uppercase">TeamPulse</h3>
          </div>
          <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">Internal Workforce Tool</p>
          <p className="text-muted text-sm mb-8 leading-relaxed">
            Internal dashboards for employee tracking, task assignment, and KPI monitoring.
          </p>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>

      <div className="flex justify-center items-center w-full mt-16">
        <Button variant="outline">View All Solutions</Button>
      </div>
    </Container>
  </Section>
);