
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import Image from 'next/image';

export const SpecializedSolutions = () => (
  <Section id="specialized" background="white">
    <Container>
      {/* Section Header */}
      <div className="mb-12 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">Digital Identity Systems</h2>
        <p className="text-muted text-lg max-w-2xl text-center">
          Modernize how your business interacts with the physical world using our QR and NFC infrastructure.
        </p>
      </div>

      <div className="space-y-16">
        
        {/* QR Menu Systems - Image Left, Card Right */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden">
            <Image
              src="/images/services/qrcode.png"
              alt="QR Menu Systems"
              fill
              className="object-cover"
            />
          </div>

          {/* Card */}
          <div className="bg-surface p-8 rounded-2xl hover:border-primary transition-colors">
            <h3 className="text-xl font-bold text-foreground mb-3 uppercase">QR Menu Systems</h3>
            <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">Dynamic Contactless Menus</p>
            <p className="text-muted text-sm mb-6 leading-relaxed">
              Digital menus for hospitality businesses. Update prices and availability instantly from a central dashboard. Perfect for restaurants, cafes, and hotels.
            </p>
            <ul className="space-y-2 mb-8">
              {['Real-time updates', 'Multi-language support', 'Analytics dashboard', 'Zero printing costs'].map(item => (
                <li key={item} className="flex items-center text-sm text-muted">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" color='primary'>Learn More</Button>
          </div>
        </div>

        {/* Digital Business Cards - Card Left, Image Right */}
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Card */}
          <div className="bg-surface p-8 rounded-2xl hover:border-primary transition-colors lg:order-1 order-2">
            <h3 className="text-xl font-bold text-foreground mb-3 uppercase">Digital Business Cards</h3>
            <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">NFC-Enabled Smart Cards</p>
            <p className="text-muted text-sm mb-6 leading-relaxed">
              NFC-enabled physical cards linked to a centralized digital profile. Perfect for sales teams and networking professionals. Share your contact with a single tap.
            </p>
            <ul className="space-y-2 mb-8">
              {['NFC & QR Hybrid', 'Centralized Team Management', 'Lead Capture', 'Instant Profile Updates'].map(item => (
                <li key={item} className="flex items-center text-sm text-muted">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div>
                  {item}
                </li>
              ))}
            </ul>
            <Button variant="outline" color='primary'>Learn More</Button>
          </div>

          {/* Image */}
          <div className="relative h-[400px] rounded-2xl overflow-hidden lg:order-2 order-1">
            <Image
              src="/images/services/digital-card.png"
              alt="Digital Business Cards"
              fill
              className="object-cover"
            />
          </div>
        </div>

      </div>
    </Container>
  </Section>
);
