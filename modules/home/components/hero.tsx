import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SystemVisual } from "./system_visual";
import { ArrowRight, Layout, Phone } from "lucide-react";

const stats = [
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "150+", label: "Global Clients" },
  { value: "2M+", label: "Lines of Code" },
  { value: "45+", label: "Products Shipped" },
];

export const Hero = () => (
  <section className="pt-32 pb-16 border-b border-border bg-background">
    <Container className="text-center">
      <Badge>Software Engineering House</Badge>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
        Building the <span className="text-primary">backbone</span> <br />
        of modern business.
      </h1>
      <p className="text-lg text-muted max-w-2xl mx-auto mb-10 leading-relaxed font-light">
        Pixora is a technology partner for ambitious companies. We architect complex systems, 
        mobile applications, and digital infrastructure that scales.
      </p>
      
      <div className="flex items-center justify-center gap-4 mb-12">
        <Button variant="solid" size='md' startIcon={<Layout className="w-4 h-4" />}>See our projects</Button>
        <Button variant="outline" size='md' color="primary" startIcon={<Phone className="w-4 h-4" />}>Contact us</Button>
      </div>

      <SystemVisual />

      {/* Stats Row */}
      <div className=" grid grid-cols-2 md:grid-cols-4 gap-8  pt-16 ">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
            <div className="text-xs font-bold text-muted uppercase tracking-wider">{stat.label}</div>
          </div>
        ))}
      </div>
    </Container>
  </section>
);