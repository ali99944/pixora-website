'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Globe } from 'lucide-react';
import { Container } from '../ui/container';
import { Button } from '../ui/button';
import Link from 'next/link';


export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
  };

  const t = {
    en: {
      engineering: 'Engineering',
      solutions: 'Solutions',
      community: 'Community',
      about: 'About',
      contact: 'Contact Us',
      switchBtn: 'AR'
    },
    ar: {
      engineering: 'الهندسة',
      solutions: 'الحلول',
      community: 'المجتمع',
      about: 'عن الشركة',
      contact: 'تواصل معنا',
      switchBtn: 'EN'
    }
  }[lang];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface backdrop-blur-sm border-b border-border">
      <Container>
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2">
              <div className="relative w-34 h-8">
                <Image
                  src="/images/logo.png"
                  alt="Pixora Logo"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 uppercase">
            <Link href="/#engineering" className="text-sm font-medium text-muted hover:text-primary transition-colors">{t.engineering}</Link>
            <Link href="/#solutions" className="text-sm font-medium text-muted hover:text-primary transition-colors">{t.solutions}</Link>
            <Link href="/#deevrise" className="text-sm font-medium text-muted hover:text-primary transition-colors">{t.community}</Link>
            <Link href="/about" className="text-sm font-medium text-muted hover:text-primary transition-colors">{t.about}</Link>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-primary transition-colors cursor-pointer"
              aria-label="Switch Language"
            >
              <Globe className="w-4 h-4" />
              <span>{t.switchBtn}</span>
            </button>

            <Link href="/contact">
              <Button variant="primary" className="ml-2">{t.contact}</Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-muted" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-border bg-background p-6 md:hidden flex flex-col gap-4">
          <Link href="/#engineering" onClick={() => setIsOpen(false)} className="text-sm font-medium text-foreground">{t.engineering}</Link>
          <Link href="/#solutions" onClick={() => setIsOpen(false)} className="text-sm font-medium text-foreground">{t.solutions}</Link>
          <Link href="/#deevrise" onClick={() => setIsOpen(false)} className="text-sm font-medium text-foreground">{t.community}</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-sm font-medium text-foreground">{t.about}</Link>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors uppercase w-fit"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'en' ? 'Arabic' : 'English'}</span>
          </button>

          <Link href="/contact" onClick={() => setIsOpen(false)}>
            <Button variant="primary" className="w-full">{t.contact}</Button>
          </Link>
        </div>
      )}
    </nav>

  );
};