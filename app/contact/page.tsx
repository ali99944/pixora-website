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
import { Mail, MapPin, Phone, MessageCircle, Ticket, ArrowRight, Zap, TrendingUp, ShieldCheck, Home, CheckCircle2, Clock, Users, SendIcon } from 'lucide-react';
import { Section } from '@/components/ui/section';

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

      {/* 1. Header & Contact Grid */}
      <section className="pt-32 pb-24 border-b border-slate-100">
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            {/* Left: Heading & Intro */}
            <div className="space-y-8">
              <Badge>Reach Out To Us</Badge>
              <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-slate-900 leading-[1.1]">
                Send Us A <span className="text-primary opacity-90">Message.</span>
              </h1>
              <p className="text-xl text-slate-500 leading-relaxed font-light max-w-lg">
                Or just reach out manually to <br />
                <a href="mailto:hello@pixora.com" className="text-primary font-medium hover:underline decoration-2 underline-offset-4">hello@pixora.com</a>.
              </p>

              {/* Decorative Quote or Trust Signal */}
              <div className="pt-8 border-t border-border-dark">
                <div className="flex -space-x-2 mb-4">
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#edecfc]" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#dcdafa]" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#cac7f7]" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#b9b5f5]" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#a7a2f2]" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#9590ef]" />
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

      {/* 2. Bold Stats Section */}
      <section className="py-12 bg-secondary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/20 -skew-x-12 translate-x-1/3 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-primary/20 -skew-x-12 -translate-x-1/3 blur-3xl" />
        {/* <div className="absolute bottom-0 left-0 w-full h-10 bg-primary/20 -skew-x-12 -translate-x-1/3 blur-3xl" /> */}

        <Container className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight uppercase bg-gradient-to-r from-primary-light to-accent bg-clip-text text-transparent">We only deliver results.</h2>
            <p className="text-indigo-100 text-lg leading-relaxed font-light">
              Our engineering is designed for impact. We don't just write code; we build systems that drive efficiency, conversion, and scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">99<span className="text-3xl md:text-4xl"> %</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Uptime Guarantee</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">708<span className="text-3xl md:text-4xl"> +</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Conversion Rate</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-bold mb-2 tracking-tighter">1.8<span className="text-3xl md:text-4xl"> M</span></div>
              <div className="text-sm font-bold uppercase tracking-widest text-indigo-200">Lines of Code Shipped</div>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Choose Pixora Section */}
      <Section background="white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="default" className="mb-4">Why Choose Pixora</Badge>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Partners, not just <br /> <span className="text-primary">vendors.</span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              We integrate deeply with your team to understand your business goals. Our success is measured by your growth, not just delivered features.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-surface transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Rapid Execution</h3>
              <p className="text-slate-500 leading-relaxed">
                From concept to MVP in weeks, not months. We prioritize speed without sacrificing quality.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-surface transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Enterprise Grade</h3>
              <p className="text-slate-500 leading-relaxed">
                Security, compliance, and scalability are baked into our architecture from day one.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-surface transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Dedicated Squads</h3>
              <p className="text-slate-500 leading-relaxed">
                Get a cross-functional team of seniors fully focused on your product's success.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Project Inquiry Form Section */}
      <section className="py-24 bg-surface-dark relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2029&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-surface-dark via-surface-dark/95 to-surface-dark"></div>

        <Container className="relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Text Side */}
            <div className="lg:col-span-2 pt-10">
              <Badge variant="neutral" className="mb-6">Start a Conversation</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to build <br /> something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">Great?</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Tell us about your project requirements and we'll get back to you with a proposal within 2 hours.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span>Free technical consultation</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span>Non-disclosure agreement (NDA)</span>
                </div>
                <div className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  <span>Detailed project estimation</span>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl p-8 shadow-2xl shadow-black/20">
                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input id="fullName" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Work Email</Label>
                      <Input id="email" type="email" placeholder="john@company.com" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name</Label>
                    <Input id="company" placeholder="Company Inc." />
                  </div>

                  <div className="space-y-2">
                    <Label>Service Interest</Label>
                    <Select
                      options={serviceOptions}
                      placeholder="Select a service..."
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Project Details</Label>
                    <Textarea
                      id="message"
                      style={{ resize: 'none' }}
                      rows={5}
                      placeholder="Tell us about your project goals, estimated budget, and timeline..."
                    />
                  </div>

                  <div className="pt-4">
                    <Button startIcon={<SendIcon className="w-4 h-4" />} variant="solid" color="primary" className="w-full" size='md'>
                      Send Inquiry
                    </Button>
                    <p className="text-center text-xs text-slate-600 uppercase mt-4">
                      By sending this form, you agree to our Privacy Policy.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}

function ContactCard({ icon: Icon, title, desc, action, href }: { icon: any, title: string, desc: string, action: string, href: string }) {
  return (
    <a href={href} className="flex flex-col p-6 bg-surface   transition-all duration-300 group rounded-2xl border border-slate-100">
      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-bold text-text mb-1">{title}</h3>
      <p className="text-sm text-muted mb-4">{desc}</p>
      <span className="text-primary font-medium text-sm mt-auto group-hover:underline flex items-center gap-1">
        {action} 
      </span>
    </a>
  )
}