import React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import {
    LayoutDashboard,
    Users,
    UtensilsCrossed,
    QrCode,
    ClipboardList,
    ArrowRight,
    Clock,
    ChefHat,
    MonitorCheck
} from 'lucide-react';

export default function GuestiaPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-surface-dark text-secondary-foreground">
                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px]" />
                </div>

                <Container className="relative z-10">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
                        <Badge variant='neutral' className="mb-8">
                            Hospitality Operating System
                        </Badge>
                        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
                            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent-light">Pulse</span> of Modern Hospitality
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
                            Unify your restaurant's entire operation. From reservation management to kitchen displays, inventory, and guest CRM—all in one fluid system.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <Button variant="solid" size="lg" className="w-full sm:w-auto">
                                Request Demo
                            </Button>
                            <Button variant="outline" size="lg" color="white">
                                Explore Features
                            </Button>
                        </div>
                    </div>

                    {/* Hero Image / Dashboard View */}
                    <div className="relative mx-auto max-w-5xl border border-slate-700/50 bg-slate-900/50 backdrop-blur-sm shadow-2xl shadow-primary/20 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent z-10 opacity-40"></div>
                        <Image
                            src="https://cdn.dribbble.com/userupload/11225550/file/original-396d5ee37882b9a0fbbe236ef9d21ce0.jpg?resize=1504x1128&vertical=center"
                            alt="Guestia Dashboard Interface"
                            width={1200}
                            height={800}
                            className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity duration-700"
                            priority
                        />
                    </div>
                </Container>
            </section>

            {/* Key Features Grid */}
            <Section id="features" className="bg-background">
                <Container>
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Everything You Need to Run the Show</h2>
                        <p className="text-lg text-slate-500 font-light">
                            Stop juggling multiple disjointed tools. Guestia provides a synchronized ecosystem for front-of-house, back-of-house, and everything in between.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <FeatureCard
                            icon={<LayoutDashboard className="w-8 h-8 text-primary" />}
                            title="Table & Reservation Management"
                            description="Visual floor plans with real-time status. Drag-and-drop seating, waitlist management, and server rotation tracking."
                        />
                        {/* Feature 2 */}
                        <FeatureCard
                            icon={<Users className="w-8 h-8 text-accent" />}
                            title="Guest CRM"
                            description="Know your guests before they sit down. Track preferences, allergy info, visit history, and spending habits automatically."
                        />
                        {/* Feature 3 */}
                        <FeatureCard
                            icon={<MonitorCheck className="w-8 h-8 text-primary" />}
                            title="Kitchen Display System (KDS)"
                            description="Direct-to-kitchen ordering that sequences courses perfectly. Track prep times and reduce food runner confusion."
                        />
                        {/* Feature 4 */}
                        <FeatureCard
                            icon={<QrCode className="w-8 h-8 text-accent" />}
                            title="Smart QR Profile + Menu"
                            description="A 2-in-1 solution. Guests scan to see the menu and instantly create a profile, enabling personalized ordering and loyalty."
                        />
                        {/* Feature 5 */}
                        <FeatureCard
                            icon={<ClipboardList className="w-8 h-8 text-primary" />}
                            title="Inventory Logic"
                            description="Real-time ingredient tracking based on orders. specific alerts for low stock and automated re-ordering lists."
                        />
                        {/* Feature 6 */}
                        <FeatureCard
                            icon={<UtensilsCrossed className="w-8 h-8 text-accent" />}
                            title="Staff Management"
                            description="Shift scheduling, performance tracking, and tip pooling calculations built right into the daily workflow."
                        />
                    </div>
                </Container>
            </Section>

            {/* Deep Dive: Mobile Experience */}
            <Section background="dark" className="overflow-hidden">
                <Container>
                    <div className="flex flex-col lg:flex-row items-center gap-16 md:gap-24">
                        <div className="flex-1 order-2 lg:order-1 relative">
                            <div className="relative mx-auto w-64 md:w-80 z-10">
                                {/* Mobile Mockup visual wrapper */}
                                <div className="rounded-[3rem] overflow-hidden border-[8px] border-slate-900 shadow-2xl bg-slate-900">
                                    <Image
                                        src="/images/guestia/app.png"
                                        alt="Guestia Mobile Experience"
                                        width={400}
                                        height={800}
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>

                            {/* Decor behind phone */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[80%] bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-[80px] z-0" />
                        </div>

                        <div className="flex-1 order-1 lg:order-2">
                            <Badge className="mb-6 bg-white border-none shadow-sm text-primary">Guest Experience</Badge>
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                                Not Just a Menu.<br />
                                A <span className="text-primary">Digital Concierge.</span>
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="p-3 rounded-full bg-white shadow-md h-fit">
                                        <QrCode className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Scan & Connect</h3>
                                        <p className="text-slate-600 leading-relaxed">
                                            One scan does it all. The guest views the rich media menu and is simultaneously logged in for a personalized experience.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="p-3 rounded-full bg-white shadow-md h-fit">
                                        <ChefHat className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Smart Recommendations</h3>
                                        <p className="text-slate-600 leading-relaxed">
                                            Based on past orders and preferences, Guestia suggests pairings and addons, increasing average ticket size.
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="p-3 rounded-full bg-white shadow-md h-fit">
                                        <Clock className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Real-time Order Updates</h3>
                                        <p className="text-slate-600 leading-relaxed">
                                            Guests can track their order status from prep to table, reducing anxiety and server interruptions.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* CTA Section */}
            <section className="py-24 bg-surface-dark relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/95 to-secondary" />

                <Container className="relative z-10 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">
                        Ready to upgrade your venue?
                    </h2>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10 font-light">
                        Join 500+ venues that have increased table turnover by 20% and boosted guest retention with Guestia.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-6">
                        <Button variant="solid" size='lg' color="primary">
                            Get Started Now
                        </Button>
                        <Button variant="outline" size='lg' color="white">
                            Schedule Consult
                        </Button>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="group p-8  bg-surface transition-all duration-300">
            <div className="mb-6 p-4 rounded-xl bg-primary/10 w-fit group-hover:bg-primary transition-colors">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{title}</h3>
            <p className="text-slate-500 leading-relaxed">
                {description}
            </p>
        </div>
    );
}
