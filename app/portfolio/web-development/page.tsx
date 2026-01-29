import React from 'react';
import Image from 'next/image';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, Lock, Code2, ExternalLink } from 'lucide-react';

export default function WebDesignPortfolioPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased">
            <Navbar />

            {/* --- Hero Section --- */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface-dark text-white">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
                </div>
                <Container className="relative z-10 text-center">
                    <Badge variant="neutral" className="mb-6 mx-auto">Our Work</Badge>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                        Digital Masterpieces <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">Built for Growth.</span>
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
                        Explore a collection of high-performance websites and applications we've engineered for ambitious brands around the globe.
                    </p>
                </Container>
            </section>

            {/* --- Portfolio Gallery --- */}
            <Section className="bg-surface">
                <Container>
                    <div className="grid grid-cols-1 gap-20">
                        {/* Project 1 */}
                        <PortfolioItem
                            image="https://cdn.dribbble.com/userupload/3618645/file/original-e987c938f615d5ec2272828695d8525e.png?resize=1200x900"
                            category="Fintech SaaS"
                            title="Nova Financial Dashboard"
                            description="A comprehensive financial management platform allowing users to track assets, analyze spending, and forecast growth with AI-driven insights."
                            stats={[
                                { label: "Performance", value: "99/100" },
                                { label: "User Growth", value: "+300%" },
                            ]}
                            tags={["Next.js", "TypeScript", "TailwindCSS", "Recharts"]}
                        />

                        {/* Project 2 */}
                        <PortfolioItem
                            image="https://cdn.dribbble.com/users/1615584/screenshots/16024107/media/64cc061619472dc06c59d9a04a5bf4a2.jpg?resize=1200x900"
                            category="E-Commerce"
                            title="Luxe - Fashion Retailer"
                            description="A high-end e-commerce experience featuring immersive product galleries, seamless checkout flows, and real-time inventory management."
                            stats={[
                                { label: "Conversion Rate", value: "4.5%" },
                                { label: "Load Time", value: "0.8s" },
                            ]}
                            tags={["React", "Shopify Plus", "Framer Motion"]}
                            reverse
                        />

                        {/* Project 3 */}
                        <PortfolioItem
                            image="https://cdn.dribbble.com/userupload/12423184/file/original-3e5f07df5f0967073232c4a4a581452a.png?resize=1200x900"
                            category="Healthcare App"
                            title="Vitality Patient Portal"
                            description="A secure, HIPAA-compliant patient portal facilitating appointment scheduling, telemedicine consultations, and medical record access."
                            stats={[
                                { label: "Active Users", value: "50k+" },
                                { label: "Uptime", value: "99.99%" },
                            ]}
                            tags={["Next.js", "Node.js", "PostgreSQL", "Socket.io"]}
                        />
                        {/* Project 4 */}
                        <PortfolioItem
                            image="https://cdn.dribbble.com/userupload/11225550/file/original-396d5ee37882b9a0fbbe236ef9d21ce0.jpg?resize=1504x1128&vertical=center"
                            category="Restaurant Management"
                            title="Guestia"
                            description="An all-in-one restaurant management solution unifying reservations, inventory, and staff management into a single cohesive interface."
                            stats={[
                                { label: "Table Turnover", value: "+20%" },
                                { label: "Efficiency", value: "High" },
                            ]}
                            tags={["React", "Redux", "Firebase", "Stripe"]}
                            reverse
                        />
                    </div>
                </Container>
            </Section>

            {/* --- CTA --- */}
            <section className="py-24 bg-white">
                <Container>
                    <div className="bg-surface-dark rounded-[2rem] p-10 md:p-16 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
                        <div className="relative z-10 max-w-2xl mx-auto">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Your Project Next?</h2>
                            <p className="text-slate-400 text-lg mb-10">
                                We have the team, the tools, and the talent to bring your vision to life. Let's start building history.
                            </p>
                            <Button variant="solid" color="primary" size="lg">
                                Start a Project
                            </Button>
                        </div>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}

// --- Components ---

function PortfolioItem({ image, category, title, description, stats, tags, reverse }: any) {
    return (
        <div className={`flex flex-col lg:flex-row gap-12 items-center ${reverse ? 'lg:flex-row-reverse' : ''}`}>
            {/* Image Side */}
            <div className="lg:w-3/5 w-full group relative cursor-pointer">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500" />
                <div className="relative rounded-2xl overflow-hidden  transition-transform duration-500 ">
                    <Image
                        src={image}
                        alt={title}
                        width={1200}
                        height={800}
                        className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Button startIcon={<ExternalLink className="w-4 h-4" />} variant="solid" color="white" size="lg">
                            View Case Study 
                        </Button>
                    </div>
                </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-2/5 w-full">
                <div className="flex items-center gap-3 mb-4">
                    <span className="w-8 h-[1px] bg-primary"></span>
                    <span className="text-primary font-bold uppercase tracking-wider text-sm">{category}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{title}</h3>
                <p className="text-slate-500 leading-relaxed mb-8 font-light text-lg">
                    {description}
                </p>

                {/* Stats Grid */}
                {/* <div className="grid grid-cols-2 gap-6 mb-8 border-y border-slate-100 py-6">
                    {stats.map((stat: any, i: number) => (
                        <div key={i}>
                            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                            <div className="text-sm text-slate-400">{stat.label}</div>
                        </div>
                    ))}
                </div> */}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                    {tags.map((tag: string) => (
                        <Badge key={tag} variant="default">
                            {tag}
                        </Badge>
                    ))}
                </div>

                <Button variant="solid" color="dark" endIcon={<ArrowRight className="w-4 h-4" />}>
                    View Details
                </Button>
            </div>
        </div>
    );
}
