import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Megaphone, TrendingUp, Search, PenTool, ArrowUpRight } from 'lucide-react';

const marketingServices = [
  { 
    icon: Search, 
    title: "Technical SEO", 
    desc: "Optimizing code structure, meta tags, and site speed to dominate search rankings." 
  },
  { 
    icon: TrendingUp, 
    title: "Growth Strategy", 
    desc: "Data-driven user acquisition planning and conversion rate optimization (CRO)." 
  },
  { 
    icon: Megaphone, 
    title: "Performance Marketing", 
    desc: "Managed paid campaigns across Google Ads, LinkedIn, and Social channels." 
  },
  { 
    icon: PenTool, 
    title: "Content Architecture", 
    desc: "Structuring blogs and landing pages to capture organic traffic and leads." 
  },
];

export const MarketingServices = () => (
  <Section id="marketing" background="white">
    <Container>
      <div className="flex flex-col justify-between mb-12 gap-6">
        <div className='flex flex-col items-center'>
           <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">Growth & Marketing</h2>
           <p className="text-muted text-lg max-w-2xl text-center">
             We don't just build the software; we help you scale it. Our marketing services are engineered for ROI.
           </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketingServices.map((s) => (
          <Container variant='surface' key={s.title} className="p-6 hover:border-primary transition-all duration-300 group relative cursor-pointer">
             <div className="flex gap-4 mb-4 items-center">
                <s.icon className="w-5 h-5 text-primary group-hover:text-primary transition-colors" />
                <h4 className="font-bold text-foreground uppercase">{s.title}</h4>
             </div>
             <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
             <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-primary transition-colors absolute bottom-2 right-2 hidden group-hover:block" />
          </Container>
        ))}
      </div>
    </Container>
  </Section>
);