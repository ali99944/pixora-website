import React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Smartphone,
    Tablet,
    Wifi,
    Layers,
    Zap,
    CheckCircle2,
    ArrowRight,
    Cpu,
    Code,
    Activity,
    ShieldCheck,
    ShoppingBag,
    Truck
} from 'lucide-react';

export default function MobileAppDevelopmentPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased">
            <Navbar />

            {/* --- Hero Section ----------------------------------------------------------------- */}
            <section className="relative pt-32 pb-20 md:pt-24 md:pb-24 overflow-hidden bg-surface-dark text-white">
                <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-primary/10 to-transparent"></div>
                {/* Decorative Elements */}
                <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px]" />
                <div className="absolute top-[10%] right-[10%] w-[300px] h-[300px] bg-primary/5 rounded-full blur-[80px]" />

                <Container className="relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="lg:w-1/2 flex flex-col items-start gap-6 text-center lg:text-left">
                            <Badge variant="neutral" className="mx-auto lg:mx-0">
                                Native & Cross-Platform Specialists
                            </Badge>
                            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                                Apps That Live <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">In Their Pockets.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed max-w-xl mx-auto lg:mx-0">
                                We design and develop mobile applications that offer seamless user experiences and powerful functionality, ensuring your brand is always just a tap away.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
                                <Button variant="solid" color="primary" size="md" startIcon={<Smartphone className="w-4 h-4" />}>
                                    Launch Your App
                                </Button>
                                <Button variant="outline" color="white" size="md">
                                    Our Process
                                </Button>
                            </div>

                        </div>

                        {/* Hero Visual Mockup */}
                        <div className="lg:w-1/2 relative perspective-1000 flex justify-center">
                            {/* iPhone 16 Pro Max Style Mockup */}
                            <div className="relative w-[280px] h-[560px] bg-black rounded-[55px] border-[6px] border-[#3b3b3b] shadow-2xl overflow-hidden ring-1 ring-white/20 z-10 transition-transform duration-700 ">

                                {/* Frame Details - Titanium Finish */}
                                <div className="absolute inset-0 rounded-[46px] border-[2px] border-[#1e1e1e] pointer-events-none z-50"></div>

                                {/* Dynamic Island */}
                                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full z-50 flex items-center justify-center gap-2">
                                    {/* <div className="w-20 h-20 bg-black rounded-full absolute -top-10 left-1/2 transform -translate-x-1/2 blur-md"></div> */}
                                    <div className="w-2 h-2 rounded-full bg-[#1a1a1a]"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#0f0f0f]"></div>
                                </div>

                                {/* Side Buttons */}
                                <div className="absolute top-28 -left-[9px] w-[3px] h-10 bg-[#2a2a2a] rounded-l-md"></div>
                                <div className="absolute top-44 -left-[9px] w-[3px] h-16 bg-[#2a2a2a] rounded-l-md"></div>
                                <div className="absolute top-36 -right-[9px] w-[3px] h-24 bg-[#2a2a2a] rounded-r-md"></div>

                                {/* Screen Content */}
                                <div className="w-full h-full bg-slate-900 relative rounded-[48px] overflow-hidden">
                                    <Image
                                        src="/images/screens/app-screen.png"
                                        alt="Mobile App"
                                        fill
                                        className="object-cover opacity-90"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

                                    {/* Home Indicator */}
                                    <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-white/80 rounded-full z-40"></div>
                                </div>
                            </div>

                            {/* Back Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-primary rounded-full blur-[100px] opacity-20 -z-10 animate-pulse"></div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* --- Core Technologies ------------------------------------------------------------ */}
            <div className="bg-surface py-16 border-y border-slate-200">
                <Container>
                    <div className="text-center mb-12">
                        <h2 className="text-2xl font-bold text-slate-900">Tech Stack We Master</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 justify-items-center opacity-70">
                        <TechBadge icon={<Code className="w-6 h-6" />} name="React Native" />
                        <TechBadge icon={<Smartphone className="w-6 h-6" />} name="Flutter" />
                        <TechBadge icon={<Cpu className="w-6 h-6" />} name="Swift (iOS)" />
                        <TechBadge icon={<Tablet className="w-6 h-6" />} name="Kotlin (Android)" />
                    </div>
                </Container>
            </div>

            {/* --- Features Grid ----------------------------------------------------------------- */}
            <Section>
                <Container>
                    <div className="mb-16 max-w-3xl">
                        <Badge variant="default" className="mb-4">Why Choose Us</Badge>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">Native Performance.<br />Universal Reach.</h2>
                        <p className="text-slate-600 text-lg leading-relaxed">
                            We don't just wrap web pages in an app shell. We build high-fidelity mobile experiences that leverage device capabilities for maximum performance.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Zap className="w-6 h-6" />}
                            title="Blazing Fast"
                            description="Optimized code ensuring 60fps animations and instant load times, keeping users engaged."
                        />
                        <FeatureCard
                            icon={<Wifi className="w-6 h-6" />}
                            title="Offline First"
                            description="Robust local databases ensure your app works perfectly even when the internet doesn't."
                        />
                        <FeatureCard
                            icon={<Layers className="w-6 h-6" />}
                            title="Cross-Platform"
                            description="Deploy to both iOS and Android from a single codebase without sacrificing quality."
                        />
                    </div>
                </Container>
            </Section>

            {/* --- Process Section -------------------------------------------------------------- */}
            <Section background="dark">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <Badge variant="neutral" className="mb-4">How We Work</Badge>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 uppercase bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">From Sketch to Store.</h2>
                        <p className="text-muted-light">
                            Our systematic approach ensures your app is built on a solid foundation, rigorously tested, and successfully launched to the masses.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-primary -translate-y-1/2 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                            <ProcessStep number="01" title="Strategy" description="Market research and technical feasibility analysis." />
                            <ProcessStep number="02" title="UI/UX Design" description="Wireframing and prototyping interactive user flows." />
                            <ProcessStep number="03" title="Development" description="Agile coding sprints with regular bi-weekly demos." />
                            <ProcessStep number="04" title="Deployment" description="App Store optimization and launch management." />
                        </div>
                    </div>
                </Container>
            </Section>

            {/* --- Industries Grid -------------------------------------------------------------- */}
            <Section>
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold  mb-6 uppercase text-primary">Building for every industry.</h2>
                            <p className="text-slate-600 mb-8 leading-relaxed">
                                We tailor our mobile solutions to meet the unique regulatory and operational demands of specialized sectors.
                            </p>
                            <div className="space-y-4">
                                <IndustryItem icon={<Activity className="w-4 h-4" />} text="Healthcare & Telemedicine (HIPAA)" />
                                <IndustryItem icon={<ShieldCheck className="w-4 h-4" />} text="Fintech & Banking Security" />
                                <IndustryItem icon={<ShoppingBag className="w-4 h-4" />} text="E-Commerce & Retail Loyalty" />
                                <IndustryItem icon={<Truck className="w-4 h-4" />} text="On-Demand Delivery & Logistics" />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square rounded-2xl bg-secondary border border-slate-800 flex flex-col items-center justify-center p-6 group transition-all">
                                <ShieldCheck className="w-12 h-12 text-secondary-foreground mb-4 transition-transform duration-300" />
                                <span className="text-white font-bold text-lg uppercase">Fintech</span>
                            </div>
                            <div className="aspect-square rounded-2xl bg-primary flex flex-col items-center justify-center p-6 group translate-y-8">
                                <Activity className="w-12 h-12 text-primary-foreground mb-4 transition-transform duration-300" />
                                <span className="text-white font-bold text-lg uppercase">Health</span>
                            </div>
                            <div className="aspect-square rounded-2xl bg-primary flex flex-col items-center justify-center p-6 group">
                                <ShoppingBag className="w-12 h-12 text-primary-foreground mb-4 transition-transform duration-300" />
                                <span className="text-white font-bold text-lg uppercase">Retail</span>
                            </div>
                            <div className="aspect-square rounded-2xl bg-secondary flex flex-col items-center justify-center p-6 group translate-y-8">
                                <Truck className="w-12 h-12 text-secondary-foreground mb-4 transition-transform duration-300" />
                                <span className="text-white font-bold text-lg uppercase">Logistics</span>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* --- CTA Section ------------------------------------------------------------------ */}
            <section className="py-28 bg-surface-dark border-t border-white/10  bg-cover bg-center bg-no-repeat relative">
                <div className="absolute inset-0 bg-surface-dark/90"></div>
                <Container className="text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 uppercase tracking-tight">
                        Ready to build something great?
                    </h2>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                        Whether you need a custom system, a mobile app, or a digital transformation strategy,
                        Pixora is your technical partner.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button variant="solid" color="primary" size='md'>
                            Start Your Project
                        </Button>
                        <Button variant="outline" color="white" size='md'>
                            Contact Us
                        </Button>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}

function TechBadge({ icon, name }: { icon: React.ReactNode, name: string }) {
    return (
        <div className="flex items-center gap-3 text-slate-600 font-bold text-lg group">
            <span className="text-slate-400 group-hover:text-primary transition-colors duration-300">{icon}</span>
            <span className="group-hover:text-slate-900 transition-colors duration-300">{name}</span>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="p-8 rounded-2xl bg-surface transition-all duration-300">
            <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-6 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 uppercase tracking-wide transition-colors">{title}</h3>
            <p className="text-slate-500 leading-relaxed">
                {description}
            </p>
        </div>
    );
}

function ProcessStep({ number, title, description }: { number: string, title: string, description: string }) {
    return (
        <div className="bg-white p-6 rounded-2xl transition-all duration-300 h-full">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4 group-hover:bg-primary transition-colors duration-300">
                {number}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
        </div>
    );
}

function IndustryItem({ icon, text }: { icon: React.ReactNode, text: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                {icon}
            </div>
            <span className="text-slate-700 font-medium">{text}</span>
        </div>
    );
}
