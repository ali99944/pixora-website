import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { QrCode, SmartphoneNfc, Check } from 'lucide-react';


export const SpecializedSolutions = () => (
  <Section id="specialized" background="white">
    <Container>
      <div className="mb-12 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">Digital Identity Systems</h2>
        <p className="text-muted text-lg max-w-2xl text-center">
          Modernize how your business interacts with the physical world using our QR and NFC infrastructure.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        
        {/* QR Menus Card */}
        <Container className="p-8 bg-secondary/3 hover:border-primary transition-all duration-300">
          <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-6">
            <QrCode className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">QR Menu Systems</h3>
          <p className="text-muted text-sm mb-6 leading-relaxed">
            Dynamic, contactless digital menus for hospitality. Update prices instantly and manage availability from a central dashboard.
          </p>
          <ul className="space-y-3 mb-8">
            {['Real-time updates', 'Multi-language support', 'Analytics dashboard'].map(item => (
              <li key={item} className="flex items-center text-sm text-muted">
                <Check className="w-4 h-4 text-primary mr-3" /> {item}
              </li>
            ))}
          </ul>
          <Button variant="outline">Learn More</Button>
        </Container>

        {/* Digital Profile Card */}
        <Container variant='surface' className="p-8 hover:border-primary transition-all duration-300">
          <div className="w-12 h-12 bg-accent/10 rounded-sm flex items-center justify-center mb-6">
            <SmartphoneNfc className="w-6 h-6 text-accent" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-3">Digital Business Cards</h3>
          <p className="text-muted text-sm mb-6 leading-relaxed">
            NFC-enabled physical cards linked to a centralized digital profile. Perfect for sales teams and networking professionals.
          </p>
          <ul className="space-y-3 mb-8">
            {['NFC & QR Hybrid', 'Centralized Team Management', 'Lead Capture'].map(item => (
              <li key={item} className="flex items-center text-sm text-muted">
                <Check className="w-4 h-4 text-accent mr-3" /> {item}
              </li>
            ))}
          </ul>
          <Button variant="outline">Learn More</Button>
        </Container>

      </div>
    </Container>
  </Section>
);