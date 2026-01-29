import Image from 'next/image';
import { Container } from '../ui/container';
import Link from 'next/link';

export const Footer = () => (
  <footer className="bg-surface border-t border-border pt-20 pb-10">
    <Container>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <Link href='/'>
              <div className="relative w-34 h-8">
                <Image 
                  src="/images/logo_dark.png" 
                  alt="Pixora Logo" 
                  fill 
                  className="object-cover"
                />
              </div>
            </Link>
          </div>
          <p className="text-sm text-muted leading-relaxed">
            Premium software engineering &<br /> digital systems development.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">Engineering</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Web Development</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Mobile Apps</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">System Design</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">Solutions</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Pixora POS</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Guestia</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">QR Menus</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-foreground mb-4 text-sm uppercase tracking-wider">Company</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors hover:underline">Contact</a></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-border-dark flex flex-col md:flex-row justify-between items-center text-sm text-muted">
        <p>&copy; 2026 Pixora Technologies. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0 uppercase">
          <a href="#" className="hover:text-primary hover:underline">Twitter</a>
          <a href="#" className="hover:text-primary hover:underline">GitHub</a>
          <a href="#" className="hover:text-primary hover:underline">LinkedIn</a>
        </div>
      </div>
    </Container>
  </footer>
);