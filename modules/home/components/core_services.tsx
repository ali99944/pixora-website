import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Globe, Smartphone, Server, Layers, GitBranch, ShieldCheck } from 'lucide-react';

const engineeringServices = [
  { icon: Globe, title: "Web Development", desc: "Complex web apps and marketing sites using Next.js." },
  { icon: Smartphone, title: "Mobile Apps", desc: "High-performance iOS & Android apps via React Native." },
  { icon: Server, title: "System Architecture", desc: "Scalable backend logic, APIs, and database design." },
  { icon: Layers, title: "Custom Software", desc: "Tailored ERP and CRM solutions for business operations." },
  { icon: GitBranch, title: "DevOps & Cloud", desc: "CI/CD pipelines, AWS/Vercel infrastructure, and dockerization." },
  { icon: ShieldCheck, title: "QA & Testing", desc: "Automated testing suites ensuring bug-free production code." },
];

export const CoreEngineering = () => (
  <Section id="engineering" background="gray">
    <Container>
      <div className="mb-16 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">Core Engineering</h2>
        <p className="text-muted text-lg max-w-2xl text-center">
          We don't use templates. We engineer robust digital products from the ground up using strict coding standards.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {engineeringServices.map((s) => (
          <div key={s.title} className="group p-6 bg-white  hover:border-primary transition-all duration-300 rounded-sm">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors">
              <s.icon className="w-6 h-6 text-foreground group-hover:text-white transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">{s.title}</h3>
            <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </Container>
  </Section>
);