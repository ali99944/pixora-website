import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CTA } from '@/modules/home/components/cta';
import { CheckCircle2, Target, Lightbulb, Users, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
            <Navbar />

            {/* 1. Hero Section */}
            <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 bg-white relative overflow-hidden">
                {/* Abstract Background Element */}
                <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/10 -skew-x-12 translate-x-1/4 -z-0 pointer-events-none" />

                <Container className="relative z-10">
                    <div className="max-w-4xl">
                        <Badge className="mb-6">Who We Are</Badge>
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-8 leading-[1.1]">
                            Engineers of the <br />
                            <span className="text-primary">Digital Future.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-muted max-w-2xl leading-relaxed">
                            Pixora is a premium software engineering firm dedicated to building robust, scalable, and beautiful digital infrastructure for ambitious businesses.
                        </p>
                    </div>
                </Container>
            </section>

            {/* 2. The Story (Our DNA) */}
            <section className="py-24 bg-surface border-y border-border">
                <Container>
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Text Content */}
                        <div className="space-y-8">
                            <h2 className="text-3xl font-bold text-foreground uppercase tracking-tight">Our DNA</h2>
                            <div className="space-y-6 text-lg text-muted leading-relaxed">
                                <p>
                                    Founded on the principle that software should be both powerful and beautiful, Pixora bridges the gap between complex engineering and intuitive user experience.
                                </p>
                                <p>
                                    We are not just developers; we are architects of the modern web. From high-performance SaaS platforms to seamless guest experiences in hospitality, we craft solutions that drive real growth.
                                </p>
                                <p>
                                    Our team is obsessed with quality. Every line of code, every pixel, and every interaction is meticulously designed to meet the highest standards of performance and reliability.
                                </p>
                            </div>

                            <div className="pt-4">
                                <div className="grid grid-cols-2 gap-8">
                                    <div>
                                        <div className="text-4xl font-bold text-primary mb-2">5+</div>
                                        <div className="text-sm text-foreground font-semibold uppercase">Years of Excellence</div>
                                    </div>
                                    <div>
                                        <div className="text-4xl font-bold text-primary mb-2">50+</div>
                                        <div className="text-sm text-foreground font-semibold uppercase">Enterprise Projects</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual / Image */}
                        <div className="relative aspect-square md:aspect-[4/3] bg-white border border-border p-2 transition-transform duration-500">
                            <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
                            <div className="w-full h-full bg-surface-strong flex items-center justify-center overflow-hidden relative">
                                {/* Placeholder for a team or office image */}
                                <Image
                                    src="/images/hero-visual.png"
                                    alt="Pixora Team working"
                                    fill
                                    className="object-cover opacity-80  transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* 3. Core Values */}
            <section className="py-24 bg-white">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl font-bold text-foreground mb-4 uppercase text-primary">The Pixora Standard</h2>
                        <p className="text-muted text-lg">
                            Our culture is built on a relentless pursuit of perfection. These values guide every project we undertake.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ValueCard
                            icon={Target}
                            title="Precision"
                            desc="We believe in exactness. There is no room for 'good enough' in mission-critical software."
                        />
                        <ValueCard
                            icon={Lightbulb}
                            title="Innovation"
                            desc="We push boundaries. We don't just follow trends; we engineer new possibilities."
                        />
                        <ValueCard
                            icon={ShieldCheck}
                            title="Integrity"
                            desc="We build with honesty and transparency. Your data and your trust are our top priorities."
                        />
                        <ValueCard
                            icon={Users}
                            title="Client-Centric"
                            desc="Your success is our success. We partner with you to solve real business challenges."
                        />
                    </div>
                </Container>
            </section>

            {/* CTA */}
            <CTA />

            <Footer />
        </main>
    );
}

function ValueCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <Container variant='surface' className="p-6  hover:border-primary/50 hover:bg-surface transition-all duration-300 group">
            <div className="w-12 h-12 bg-primary/5 rounded flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2 uppercase">{title}</h3>
            <p className="text-sm text-muted leading-relaxed">{desc}</p>
        </Container>
    );
}
