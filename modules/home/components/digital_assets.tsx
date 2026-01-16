import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { LayoutTemplate, Briefcase, ShoppingBag, PenTool, MonitorPlay, Component } from 'lucide-react';

const assets = [
  { icon: LayoutTemplate, title: "Single Product Sites", desc: "High-conversion landing pages for product launches." },
  { icon: Briefcase, title: "Portfolio Websites", desc: "Professional showcase sites for agencies and experts." },
  { icon: ShoppingBag, title: "E-commerce Storefronts", desc: "Custom headless Shopify or Stripe-integrated stores." },
  { icon: MonitorPlay, title: "Event Microsites", desc: "Temporary, high-impact sites for conferences and events." },
  { icon: PenTool, title: "Corporate Blogs", desc: "SEO-optimized content hubs to drive organic traffic." },
  { icon: Component, title: "UI/UX Design Kits", desc: "Comprehensive design systems for your brand consistency." },
];

export const DigitalAssets = () => (
  <Section id="assets" background="white">
    <Container>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
           <h2 className="text-3xl font-bold text-foreground mb-4">Digital Assets</h2>
           <p className="text-muted text-lg max-w-2xl">
             Rapidly deployable web properties designed to capture attention and convert visitors.
           </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.map((item) => (
          <Container variant='surface' key={item.title} className="p-8 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <item.icon className="w-5 h-5 text-primary" />
              <h4 className="font-bold text-foreground">{item.title}</h4>
            </div>
            <p className="text-sm text-muted">{item.desc}</p>
          </Container>
        ))}
      </div>
    </Container>
  </Section>
);