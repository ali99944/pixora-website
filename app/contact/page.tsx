'use client';

import { Footer } from '@/components/layout/footer';
import { Navbar } from '@/components/layout/navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Container } from '@/components/ui/container';
import { Mail, MapPin, Phone, MessageCircle, Ticket, ArrowRight, Zap, TrendingUp, ShieldCheck, Home } from 'lucide-react';

const serviceOptions = [
  { value: 'custom_software', label: 'Custom Software Development' },
  { value: 'mobile_app', label: 'Mobile Application (iOS/Android)' },
  { value: 'web_platform', label: 'Enterprise Web Platforms' },
  { value: 'digital_transformation', label: 'Digital Transformation' },
  { value: 'consulting', label: 'Technical Consulting' },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar />

      {/* 1. Header & Contact Grid (Inspired by User Image) */}
      <section className="pt-32 pb-24 border-b border-slate-100">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left: Heading & Intro */}
            <div className="space-y-8">
              <Badge>Reach Out To Us</Badge>
              <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Send Us A <span className="text-primary opacity-90">Message.</span>
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed font-light max-w-lg">
                Or just reach out manually to <br />
                <a href="mailto:hello@pixora.com" className="text-primary font-medium hover:underline decoration-2 underline-offset-4">hello@pixora.com</a>.
              </p>

              {/* Decorative Quote or Trust Signal */}
              <div className="pt-8 border-t border-slate-100">
                <div className="flex -space-x-2 mb-4">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-50" />
<div className="w-10 h-10 rounded-full border-2 border-white bg-primary-100" />
<div className="w-10 h-10 rounded-full border-2 border-white bg-primary-200" />
<div className="w-10 h-10 rounded-full border-2 border-white bg-primary-300" />
<div className="w-10 h-10 rounded-full border-2 border-white bg-primary-400" />
<div className="w-10 h-10 rounded-full border-2 border-white bg-primary-500" />
                </div>
                <p className="text-sm font-semibold text-slate-900">Trusted by 50+ Enterprises</p>
                <p className="text-xs text-slate-500">Response time: &lt; 2 hours</p>
              </div>
            </div>

            {/* Right: 2x2 Grid of Cards */}
            <div className="grid sm:grid-cols-2 gap-5">
              <ContactCard
                icon={MessageCircle}
                title="Live Chat"
                desc="Speak to our team quickly."
                action="Start Chat"
                href="#"
              />
              <ContactCard
                icon={Ticket}
                title="Submit Help Ticket"
                desc="We're available to help via email."
                action="support@pixora.com"
                href="mailto:support@pixora.com"
              />
              <ContactCard
                icon={Home}
                title="Visit Our Office"
                desc="Visit our location in real life."
                action="New Cairo, Egypt"
                href="#"
              />
              <ContactCard
                icon={Phone}
                title="Call Us Directly"
                desc="Available during working hours."
                action="(+20) 123-456-789"
                href="tel:123456789"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Bold Stats Section (Inspired by Purple Section in Image) */}
      <section className="py-24 bg-indigo-600 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-500/30 -skew-x-12 translate-x-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-indigo-800/20 -skew-x-12 -translate-x-1/3 blur-3xl" />

        <Container className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
              <Home className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">We only deliver results.</h2>
            <p className="text-indigo-100 text-lg leading-relaxed font-light">
              Our engineering is designed for impact. We don't just write code; we build systems that drive efficiency, conversion, and scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-indigo-500/50">
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">99<span className="text-3xl md:text-4xl">%</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Uptime Guarantee</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">708<span className="text-3xl md:text-4xl">+</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Conversion Rate</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">1.8<span className="text-3xl md:text-4xl">M</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Lines of Code Shipped</div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Project Inquiry Form Section */}
      <section className="py-24 bg-slate-50">
        <Container>
          <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">Project Inquiry</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ready to start?</h2>
              <p className="text-slate-500 text-lg">Tell us about your project requirements and we'll get back to you with a proposal.</p>
            </div>

            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName" className="text-slate-700 font-medium">Full Name</Label>
                  <Input id="fullName" placeholder="John Doe" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary transition-all" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium">Work Email</Label>
                  <Input id="email" type="email" placeholder="john@company.com" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-slate-700 font-medium">Company Name</Label>
                <Input id="company" placeholder="Company Inc." className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:border-primary transition-all" />
              </div>

              <div className="space-y-2">
                <Label className="text-slate-700 font-medium">Service Interest</Label>
                <Select
                  options={serviceOptions}
                  placeholder="Select a service..."
                  className="h-12 bg-slate-50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-700 font-medium">Project Details</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your project goals, estimated budget, and timeline..."
                  className="min-h-[160px] resize-none bg-slate-50 border-slate-200 focus:bg-white focus:border-primary p-4"
                />
              </div>

              <div className="pt-4 text-center">
                <Button variant="primary" className="w-full md:w-auto min-w-[200px] h-14 text-lg shadow-lg hover:shadow-primary/30">
                  Send Inquiry
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </form>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}

function ContactCard({ icon: Icon, title, desc, action, href }: { icon: any, title: string, desc: string, action: string, href: string }) {
  return (
    <a href={href} className="flex flex-col p-6 bg-surface  hover:border-slate-200 transition-all duration-300 group">
      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-primary-foreground! transition-all duration-300">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-bold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted mb-4">{desc}</p>
      <span className="text-primary font-medium text-sm mt-auto group-hover:underline">{action}</span>
    </a>
  )
}