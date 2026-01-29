'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Code, Database, Layout, Server, ExternalLink, Github, Mail, Linkedin, Terminal } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function PortfolioPage() {
    return (
        <main className="min-h-screen bg-background font-sans antialiased text-foreground">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-secondary text-white">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none" />
                <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl opacity-30 pointer-events-none" />

                <Container>
                    <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
                        <div className="flex-1 space-y-8 text-center md:text-left z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-medium">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                                </span>
                                Available for new projects
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                                Hi, I'm <span className="logo-gradient text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-white to-accent-light">Ali Tarek</span>
                            </h1>

                            <p className="text-xl text-slate-300 max-w-2xl mx-auto md:mx-0 leading-relaxed">
                                A passionate <span className="text-white font-semibold">Fullstack Software Engineer</span> crafting high-performance web applications with modern technologies. I bridge the gap between complex engineering and intuitive design.
                            </p>

                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-4">
                                <Link href="#projects">
                                    <Button size="lg" color="white" className="rounded-full px-8">
                                        View My Work
                                    </Button>
                                </Link>
                                <Link href="#contact">
                                    <Button variant="outline" color="white" size="lg" className="rounded-full px-8 backdrop-blur-sm bg-white/5 border-white/20 hover:bg-white/10">
                                        Contact Me
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        <div className="relative w-64 h-64 md:w-96 md:h-96 shrink-0 z-10 group">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl bg-slate-800">
                                {/* Placeholder for Profile Image */}
                                <div className="w-full h-full flex items-center justify-center bg-slate-700 text-slate-400">
                                    <div className="text-center p-6">
                                        <span className="block text-6xl mb-2">👨‍💻</span>
                                        <span className="text-sm uppercase tracking-widest opacity-70">Ali Tarek</span>
                                    </div>
                                </div>
                            </div>

                            {/* Floating tech badges */}
                            <div className="absolute -top-4 -right-4 bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                                <Code className="w-6 h-6 text-blue-400" />
                            </div>
                            <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                                <Database className="w-6 h-6 text-green-400" />
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Tech Stack / Skills Grid */}
            <section className="py-24 bg-background">
                <Container>
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Technical Expertise</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">
                            My toolbelt is strictly modern. I work with the ecosystem that leads the industry.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <SkillCard
                            icon={<Layout className="w-6 h-6" />}
                            title="Frontend"
                            skills={["React / Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Three.js"]}
                            color="text-blue-600"
                            bg="bg-blue-50"
                        />
                        <SkillCard
                            icon={<Server className="w-6 h-6" />}
                            title="Backend"
                            skills={["Node.js", "Express / NestJS", "Python / Django", "Go", "GraphQL"]}
                            color="text-green-600"
                            bg="bg-green-50"
                        />
                        <SkillCard
                            icon={<Database className="w-6 h-6" />}
                            title="Database"
                            skills={["PostgreSQL", "MongoDB", "Redis", "Supabase", "Prisma ORM"]}
                            color="text-purple-600"
                            bg="bg-purple-50"
                        />
                        <SkillCard
                            icon={<Terminal className="w-6 h-6" />}
                            title="DevOps & Tools"
                            skills={["Docker", "AWS / Vercel", "Git / CI/CD", "Linux", "System Architecture"]}
                            color="text-orange-600"
                            bg="bg-orange-50"
                        />
                    </div>
                </Container>
            </section>

            {/* Featured Projects */}
            <section id="projects" className="py-24 bg-surface">
                <Container>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Featured Projects</h2>
                            <p className="text-muted text-lg max-w-xl">
                                A selection of applications that demonstrate robustness, scalability, and clean code.
                            </p>
                        </div>
                        <Button variant="link" color="primary" endIcon={<ArrowRight className="w-4 h-4" />}>
                            View Github Profile
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <ProjectCard
                            title="E-Commerce Analytics Platform"
                            description="A comprehensive dashboard for online retailers to track sales, inventory, and customer metrics in real-time."
                            tags={["Next.js", "TypeScript", "Tremor", "Supabase"]}
                            imageColor="bg-gradient-to-br from-blue-500 to-indigo-600"
                        />
                        <ProjectCard
                            title="TaskMaster AI"
                            description="Project management tool enhanced with AI to predict task duration and automate assignment workflows."
                            tags={["React", "Python", "OpenAI API", "PostgreSQL"]}
                            imageColor="bg-gradient-to-br from-emerald-500 to-teal-600"
                        />
                        <ProjectCard
                            title="SocialSphere"
                            description="A decentralized social networking protocol allowing users to own their data and connections."
                            tags={["Web3", "Solidity", "Node.js", "IPFS"]}
                            imageColor="bg-gradient-to-br from-purple-500 to-pink-600"
                        />
                    </div>
                </Container>
            </section>

            {/* About Me Section (More Detail) */}
            <section className="py-24 bg-background">
                <Container>
                    <div className="bg-slate-900 rounded-3xl p-8 md:p-16 text-white overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-30 pointer-events-none" />

                        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <h2 className="text-3xl md:text-4xl font-bold">More About Me</h2>
                                <div className="space-y-4 text-slate-300 leading-relaxed">
                                    <p>
                                        I started my journey into software engineering with a curiosity for how things work under the hood. Over the years, that curiosity has evolved into a rigorous discipline for building scalable, maintaibable, and efficient software.
                                    </p>
                                    <p>
                                        Whether it's optimizing database queries, crafting pixel-perfect UIs, or architecting cloud infrastructure, I approach every challenge with a problem-solving mindset and a commitment to excellence.
                                    </p>
                                    <p>
                                        When I'm not coding, you can find me exploring new open-source technologies, contributing to developer communities, or dissecting the latest tech trends.
                                    </p>
                                </div>
                                <div className="pt-4">
                                    <Button variant="outline" color="white">
                                        Read My Resume
                                    </Button>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="grid grid-cols-2 gap-4">
                                    <StatCard number="5+" label="Years Experience" />
                                    <StatCard number="20+" label="Projects Delivered" />
                                    <StatCard number="100%" label="Client Satisfaction" />
                                    <StatCard number="∞" label="Lines of Code" />
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-24 bg-surface">
                <Container>
                    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-border p-8 md:p-12 text-center space-y-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Let's Work Together</h2>
                        <p className="text-muted text-lg max-w-2xl mx-auto">
                            I'm always open to discussing product design work or partnership opportunities.
                        </p>

                        <div className="flex flex-col md:flex-row justify-center items-center gap-6 pt-4">
                            <a href="mailto:hello@alitarek.dev" className="group flex items-center gap-3 px-6 py-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-border transition-all">
                                <div className="p-2 bg-primary/10 rounded-full text-primary group-hover:scale-110 transition-transform">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <div className="text-xs text-muted font-medium uppercase tracking-wider">Email Me</div>
                                    <div className="text-slate-900 font-semibold">hello@alitarek.dev</div>
                                </div>
                            </a>

                            <a href="https://linkedin.com/in/alitarek" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-border transition-all">
                                <div className="p-2 bg-[#0077b5]/10 rounded-full text-[#0077b5] group-hover:scale-110 transition-transform">
                                    <Linkedin className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <div className="text-xs text-muted font-medium uppercase tracking-wider">LinkedIn</div>
                                    <div className="text-slate-900 font-semibold">Connect with me</div>
                                </div>
                            </a>

                            <a href="https://github.com/alitarek" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-6 py-4 bg-slate-50 hover:bg-slate-100 rounded-xl border border-border transition-all">
                                <div className="p-2 bg-slate-900/10 rounded-full text-slate-900 group-hover:scale-110 transition-transform">
                                    <Github className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <div className="text-xs text-muted font-medium uppercase tracking-wider">Github</div>
                                    <div className="text-slate-900 font-semibold">Follow my work</div>
                                </div>
                            </a>
                        </div>
                    </div>
                </Container>
            </section>

            <Footer />
        </main>
    );
}

// Sub-components for better organization

function SkillCard({ icon, title, skills, color, bg }: { icon: React.ReactNode, title: string, skills: string[], color: string, bg: string }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 group">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bg} ${color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {icon}
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
            <ul className="space-y-2">
                {skills.map((skill, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-dark">
                        <span className={`w-1.5 h-1.5 rounded-full ${color.replace('text-', 'bg-')}`} />
                        {skill}
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ProjectCard({ title, description, tags, imageColor }: { title: string, description: string, tags: string[], imageColor: string }) {
    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 h-full flex flex-col">
            <div className={`h-48 w-full ${imageColor} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute bottom-4 left-4 p-2 bg-white/90 backdrop-blur rounded-lg shadow-sm">
                    <ExternalLink className="w-5 h-5 text-slate-900" />
                </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-muted text-sm mb-6 flex-1">
                    {description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                    {tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-surface-strong text-slate-600 text-xs font-medium rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StatCard({ number, label }: { number: string, label: string }) {
    return (
        <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 text-center hover:bg-white/15 transition-colors">
            <div className="text-3xl font-bold text-white mb-1">{number}</div>
            <div className="text-xs text-slate-300 uppercase tracking-wider">{label}</div>
        </div>
    );
}
