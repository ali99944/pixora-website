import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const MarketingServices = () => (
  <section id="marketing" className="py-28 bg-surface relative overflow-hidden">
    {/* Background Decorations */}
    {/* <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/5 blur-[150px] rounded-full"></div> */}
    {/* <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 blur-[120px] rounded-full"></div> */}

    <Container className="relative z-10">
      <div className="text-center max-w-3xl mx-auto">
        {/* Badge */}
        <Badge icon={<Sparkles className="w-4 h-4" />} variant='default'>
          Full-Service Agency
        </Badge>

        {/* Heading with Gradient */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 uppercase leading-tight">
          <span className="text-foreground">Need Marketing? </span>
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            We've Got You.
          </span>
        </h2>

        {/* Description */}
        <p className="text-lg text-muted mb-10 leading-relaxed max-w-2xl mx-auto">
          Pixora Marketing is our creative arm—offering social media management, SEO, branding,
          performance ads, and growth strategy all under one roof.
        </p>

        {/* Feature Pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['Social Media', 'SEO & Content', 'Branding', 'Paid Ads', 'Growth Plans'].map((item) => (
            <span
              key={item}
              className="px-4 py-2 bg-secondary/10 uppercase text-secondary text-sm rounded-full"
            >
              {item}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <Link href="/marketing">
          <Button
            variant="solid"
            color="primary"
            size="md"
            endIcon={<Sparkles className="w-4 h-4" />}
          >
            Explore Pixora Marketing
          </Button>
        </Link>
      </div>
    </Container>
  </section>
);