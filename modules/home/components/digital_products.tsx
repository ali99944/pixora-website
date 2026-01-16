import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { ScanLine, Contact, LayoutTemplate, Megaphone, ArrowUpRight } from 'lucide-react';

const products = [
  { icon: ScanLine, title: "QR Menu Systems", desc: "Contactless digital menus." },
  { icon: Contact, title: "Digital Profiles", desc: "NFC & QR business cards." },
  { icon: LayoutTemplate, title: "Landing Pages", desc: "Single-product conversion sites." },
  { icon: Megaphone, title: "Marketing Services", desc: "SEO & Growth strategies." },
];

export const DigitalProducts = () => (
  <Section id="digital" background="gray">
    <Container>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-4">Digital Identity & Assets</h2>
          <p className="text-muted text-lg mb-8">
            Rapidly deployable solutions to modernize your business presence. 
            From smart menus to digital networking tools.
          </p>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {products.map((p) => (
              <div key={p.title} className="flex gap-4 p-4 bg-white border border-border rounded-sm">
                <p.icon className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm text-foreground">{p.title}</h4>
                  <p className="text-xs text-muted mt-1">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Visual representation */}
        <div className="relative aspect-square md:aspect-video bg-white border border-border p-2">
            <div className="h-full w-full bg-surface border border-dashed border-border flex items-center justify-center text-muted text-xs uppercase tracking-widest">
                Digital Assets Preview
            </div>
        </div>
      </div>
    </Container>
  </Section>
);