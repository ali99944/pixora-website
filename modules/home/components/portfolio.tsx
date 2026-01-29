import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const portfolioItems = [
    {
        title: 'Guestia Dashboard',
        category: 'Web Application',
        image: '/images/portfolio/guestia.png',
        tags: ['Next.js', 'Dashboard', 'SaaS'],
    },
    {
        title: 'Restaurant Mobile App',
        category: 'Mobile Development',
        image: '/images/portfolio/restaurant-app.png',
        tags: ['React Native', 'iOS', 'Android'],
    },
    {
        title: 'E-Commerce Platform',
        category: 'Web Development',
        image: '/images/portfolio/ecommerce.png',
        tags: ['Next.js', 'Stripe', 'CMS'],
    },
    {
        title: 'Booking System',
        category: 'Custom Software',
        image: '/images/portfolio/booking.png',
        tags: ['Full-Stack', 'API', 'Calendar'],
    },
    {
        title: 'Corporate Website',
        category: 'Web Development',
        image: '/images/portfolio/corporate.png',
        tags: ['Marketing', 'SEO', 'CMS'],
    },
    {
        title: 'POS System',
        category: 'Business Solution',
        image: '/images/portfolio/pos.png',
        tags: ['Retail', 'Cloud', 'Analytics'],
    },
];

export const Portfolio = () => (
    <Section id="portfolio" background="dark" className="bg-surface-dark">
        <Container>
            {/* Section Header */}
            <div className="text-center mb-16">
                {/* <Badge variant="neutral">Our Work</Badge> */}
                <h2 className="text-3xl font-bold mb-4 uppercase bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">
                    Featured Projects
                </h2>
                <p className="text-muted-light max-w-2xl text-lg mx-auto text-center">
                    A selection of our latest work across web, mobile, and enterprise solutions.
                </p>
            </div>

            {/* Portfolio Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolioItems.map((item) => (
                    <div
                        key={item.title}
                        className="group bg-white rounded-2xl overflow-hidden hover:border-primary transition-all duration-300"
                    >
                        {/* Image Container */}
                        <div className="relative h-48 overflow-hidden bg-surface">
                            <div className="absolute inset-0 flex items-center justify-center text-muted">
                                <span className="text-sm uppercase tracking-wider">{item.category}</span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <h3 className="text-lg font-bold text-foreground mb-2 uppercase">{item.title}</h3>
                            <p className="text-sm font-bold text-muted uppercase tracking-wide mb-4">{item.category}</p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2">
                                {item.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs uppercase px-2 py-1 bg-primary/10 text-primary rounded"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* View All Button */}
            <div className="flex justify-center items-center w-full mt-16">
                <Link href="/portfolio">
                    <Button variant="solid" color="primary" endIcon={<ArrowRight className="w-4 h-4" />}>
                        View All Projects
                    </Button>
                </Link>
            </div>
        </Container>
    </Section>
);
