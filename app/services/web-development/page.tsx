import React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Code2,
    Rocket,
    Smartphone,
    Globe,
    Zap,
    Layout,
    CheckCircle2,
    ArrowRight,
    Database,
    Lock,
    Search
} from 'lucide-react';

export default function WebDevelopmentPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased">
            <Navbar />

            {/* --- Hero Section ----------------------------------------------------------------- */}
            <section className="relative pt-32 pb-20 md:pt-24 md:pb-24 overflow-hidden bg-surface-dark text-white">
                {/* Background Gradients */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]" />
                </div>

                <Container className="relative z-10">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="lg:w-1/2 flex flex-col items-start gap-6 pt-10">
                            <Badge variant="neutral">
                                Engineering Excellence
                            </Badge>
                            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                                Web Experiences That <br className="hidden md:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">Defy Expectations.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 max-w-xl font-light leading-relaxed">
                                We build scalable, high-performance web applications tailored to your business goals. From complex SaaS platforms to immersive brand sites, we write code that drives growth.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-4">
                                <Button variant="solid" color="primary" size="md" startIcon={<Rocket className="w-4 h-4" />}>
                                    Start Your Project
                                </Button>
                                <Button variant="outline" color="white" size="md">
                                    View Portfolio
                                </Button>
                            </div>
                        </div>

                        {/* Hero Visual - Laptop Mockup */}
                        <div className="lg:w-1/2 w-full relative perspective-1000">
                            <div className="relative transform transition-transform duration-700 hover:rotate-y-2 hover:rotate-x-2">
                                {/* Laptop Lid */}
                                <div className="relative bg-[#121212] rounded-t-2xl p-2 shadow-2xl border border-white/10 ring-1 ring-black">
                                    {/* Camera / Notch Area */}
                                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-4 bg-black rounded-b-lg z-20 flex justify-center items-center gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] border border-[#333]"></div>
                                        <div className="w-2 h-2 rounded-full bg-[#0f0f0f] border border-[#222] shadow-inner"></div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a] border border-[#333] opacity-50"></div>
                                    </div>

                                    {/* Screen */}
                                    <div className="bg-slate-950 rounded-lg overflow-hidden relative aspect-[16/10] group border border-white/5">
                                        <Image
                                            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop"
                                            alt="Web Analytics Dashboard"
                                            fill
                                            className="object-cover opacity-90 transition-transform duration-700"
                                        />

                                        {/* Screen Overlay (Simulated UI) */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent pointer-events-none"></div>
                                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none hidden md:flex">
                                            <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-lg p-3 text-white">
                                                <div className="text-xs text-slate-400 mb-1">Total Traffic</div>
                                                <div className="text-xl font-bold flex items-center gap-2">
                                                    2.4M
                                                    <span className="text-xs bg-success/20 text-success px-1.5 py-0.5 rounded">+12%</span>
                                                </div>
                                            </div>
                                            <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-lg p-3">
                                                <div className="flex -space-x-2">
                                                    <div className="w-8 h-8 rounded-full bg-primary"></div>
                                                    <div className="w-8 h-8 rounded-full bg-primary-light"></div>
                                                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs text-primary font-bold">+5</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Laptop Base (Keyboard area implied) */}
                                <div className="relative bg-[#1a1a1a] h-5 w-[104%] -left-[2%] rounded-b-xl shadow-xl flex justify-center border-t border-black/80">
                                    <div className="absolute top-0 w-32 h-1.5 bg-white/5 rounded-b-md"></div>
                                </div>

                                {/* Reflection/Glow under laptop */}
                                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[90%] h-20 bg-primary/20 blur-[60px] rounded-full -z-10"></div>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>

            {/* --- Tech Stack Marquee (Static Representation) ----------------------------------- */}
            <div className="border-y border-slate-100 bg-surface/50 py-10 overflow-hidden">
                <Container>
                    <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Logos represented by text for now, or placeholders */}
                        <span className="text-xl font-bold text-muted flex items-center gap-2"><Code2 className="w-6 h-6" /> Next.js</span>
                        <span className="text-xl font-bold text-muted flex items-center gap-2"><Database className="w-6 h-6" /> PostgreSQL</span>
                        <span className="text-xl font-bold text-muted flex items-center gap-2"><Zap className="w-6 h-6" /> TailwindCSS</span>
                        <span className="text-xl font-bold text-muted flex items-center gap-2"><Lock className="w-6 h-6" /> TypeScript</span>
                        <span className="text-xl font-bold text-muted flex items-center gap-2"><Globe className="w-6 h-6" /> React</span>
                    </div>
                </Container>
            </div>

            {/* --- Key Capabilities ------------------------------------------------------------- */}
            <Section className="bg-background">
                <Container>
                    <div className="mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Built for scale, speed, and security.</h2>
                        <div className="w-20 h-1 bg-primary rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        <CapabilityCard
                            icon={<Smartphone className="w-6 h-6" />}
                            title="Responsive By Default"
                            description="Interfaces that adapt fluidity to any screen size. We ensure your application feels native on mobile, tablet, and desktop devices."
                        />
                        <CapabilityCard
                            icon={<Zap className="w-6 h-6" />}
                            title="High Performance"
                            description="Core Web Vitals optimization is baked into our workflow. We leverage server-side rendering and edge caching for blazing fast loads."
                        />
                        <CapabilityCard
                            icon={<Search className="w-6 h-6" />}
                            title="SEO Optimized"
                            description="Structural SEO, semantic HTML, and meta-data optimization ensures your site is visible and ranks well on search engines from day one."
                        />
                        <CapabilityCard
                            icon={<Lock className="w-6 h-6" />}
                            title="Enterprise Security"
                            description="Implementation of best practices including authentication, strict headers, data encryption, and regular vulnerability scanning."
                        />
                        <CapabilityCard
                            icon={<Layout className="w-6 h-6" />}
                            title="UI/UX Engineering"
                            description="We don't just write logic; we implement pixel-perfect designs with smooth interactions and accessible components."
                        />
                        <CapabilityCard
                            icon={<Database className="w-6 h-6" />}
                            title="Scalable Architecture"
                            description="Modular codebases built to grow. Microservices or modular monoliths designed to handle increasing user loads effortlessly."
                        />
                    </div>
                </Container>
            </Section>

            {/* --- Process Section -------------------------------------------------------------- */}
            <Section background="dark">
                <Container>
                    <div className="flex flex-col md:flex-row gap-16">
                        <div className="md:w-1/3">
                            <Badge variant="neutral" className="mb-4">Our Workflow</Badge>
                            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent mb-6">From Concept to Code.</h2>
                            <p className="text-muted leading-relaxed mb-8">
                                We embrace Agile methodologies to ensure transparency and rapid delivery. You are part of the team every step of the way.
                            </p>
                            <Button variant="outline" color='white' endIcon={<ArrowRight className="w-4 h-4" />}>
                                Book a Consultation
                            </Button>
                        </div>

                        <div className="md:w-2/3 grid gap-8">
                            <ProcessStep
                                number="01"
                                title="Discovery & Architecture"
                                text="We dive deep into your requirements, defining the technical specs, database schema, and system architecture before writing a single line of code."
                            />
                            <ProcessStep
                                number="02"
                                title="Development Sprints"
                                text="We build in two-week sprints with regular demos. This allows for feedback integration and ensures the product evolves in the right direction."
                            />
                            <ProcessStep
                                number="03"
                                title="QA & Testing"
                                text="Rigorous automated and manual testing ensures fewer bugs in production. We test for functionality, compatibility, and security."
                            />
                            <ProcessStep
                                number="04"
                                title="Deployment & Growth"
                                text="Smooth CI/CD pipelines automate deployment. We set up analytics and monitoring to track success and performance post-launch."
                            />
                        </div>
                    </div>
                </Container>
            </Section>

            {/* --- Detailed Feature Breakdown ---------------------------------------------------- */}
            <Section className="bg-white overflow-hidden relative border-t border-slate-100">
                <Container>
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        {/* Text Content */}
                        <div className="lg:w-1/2">
                            <Badge variant="neutral" className="mb-4">Technical Prowess</Badge>
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                                Full-Stack Capability.<br />
                                <span className="text-primary">Zero Compromises.</span>
                            </h2>
                            <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                                Whether you need a high-conversion landing page, a robust backend API, or a complex SaaS dashboard, our team orchestrates every layer of the stack with precision.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-lg bg-accent/10 text-accent mt-1">
                                        <Layout className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Modern Frontend</h4>
                                        <p className="text-sm text-slate-500 mt-1">React, Vue, Next.js with framer-motion animations.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-lg bg-accent/10 text-accent-hover mt-1">
                                        <Database className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Robust Backend</h4>
                                        <p className="text-sm text-slate-500 mt-1">Scalable Node.js, Python, or Go microservices.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 rounded-lg bg-accent/10 text-accent mt-1">
                                        <Globe className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900">Global Infrastructure</h4>
                                        <p className="text-sm text-slate-500 mt-1">Edge deployed on Vercel, AWS, or Azure.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Side */}
                        <div className="lg:w-1/2 relative">
                            {/* Main Editor Card */}
                            <div className="relative z-10 overflow-hidden border border-slate-200  bg-surface transform transition-all duration-500">
                                <div className="bg-secondary px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400/80" />
                                        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                                        <div className="w-3 h-3 rounded-full bg-green-400/80" />
                                    </div>
                                    <div className="text-xs text-secondary-foreground font-mono">App.tsx</div>
                                </div>
                                <div className="p-6 bg-surface overflow-hidden">
                                    {/* Fake Code Lines */}
                                    <div className="space-y-3 font-mono text-sm">
                                        <div className="flex gap-2 text-slate-400">
                                            <span className="text-purple-600">import</span>
                                            <span className="text-slate-700">React</span>
                                            <span className="text-purple-600">from</span>
                                            <span className="text-green-600">'react'</span>;
                                        </div>
                                        <br />
                                        <div className="flex gap-2 text-slate-400">
                                            <span className="text-purple-600">export default</span>
                                            <span className="text-blue-600">function</span>
                                            <span className="text-yellow-600">ScalableApp</span>() {'{'}
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-4">
                                            <span className="text-dark">const</span>
                                            <span className="text-blue-600">performance</span>
                                            <span className="text-slate-600">=</span>
                                            <span className="text-blue-600">useMemo</span>(() =&gt; <span className="text-orange-500">100</span>, []);
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-4">
                                            <span className="text-purple-600">return</span> (
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-8">
                                            <span className="text-slate-700">&lt;Layout optimized &gt;</span>
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-12">
                                            <span className="text-slate-500">{'/* Your business logic here */'}</span>
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-8">
                                            <span className="text-slate-700">&lt;/Layout&gt;</span>
                                        </div>
                                        <div className="flex gap-2 text-slate-400 pl-4">
                                            <span>);</span>
                                        </div>
                                        <div className="flex gap-2 text-slate-400">
                                            <span>{'}'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative Background Elements */}
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
                            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -z-10" />

                            {/* Floating Badges */}
                            <div className="absolute top-10 -right-4 px-4 py-2 bg-white shadow-lg rounded-full border border-slate-100 flex items-center gap-2 text-xs font-bold text-slate-700 animate-pulse">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                Build Passing
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* --- CTA Section ------------------------------------------------------------------ */}
            <section className="py-24 bg-surface-dark relative overflow-hidden">
                <div className="absolute inset-0 w-full h-full">
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                </div>

                <Container>
                    <div className="relative z-10 max-w-4xl mx-auto text-center">
                        <Badge variant="neutral">
                            Start Building Today
                        </Badge>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight leading-tight">
                            Ready to build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">Extraordinary?</span>
                        </h2>
                        <p className="text-slate-400 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                            Stop settling for average. Let's engineer a solution that positions your brand as a market leader.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Button variant="solid" color="primary" size="md">
                                Start a Conversation
                            </Button>
                            <Button variant="outline" color="white" size="md">
                                View Case Studies
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}

// --- Helper Components ---

function CapabilityCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="group bg-surface p-6">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary  group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
            <p className="text-slate-500 leading-relaxed font-light">
                {description}
            </p>
        </div>
    );
}

function ProcessStep({ number, title, text }: { number: string, title: string, text: string }) {
    return (
        <div className="flex gap-6 items-start">
            <div className="w-12 h-12 flex-shrink-0 bg-white flex items-center justify-center rounded-lg">
                <span className="text-3xl font-black text-primary leading-none select-none">{number}</span>
            </div>
            <div>
                <h4 className="text-xl font-bold text-muted-light  mb-2">{title}</h4>
                <p className="text-muted leading-relaxed">{text}</p>
            </div>
        </div>
    );
}

function FeatureItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="min-w-6 min-h-6 rounded-full bg-primary/20 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-primary-light" />
            </div>
            <span className="text-slate-300 font-medium">{text}</span>
        </div>
    );
}
