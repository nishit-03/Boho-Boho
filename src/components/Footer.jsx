import { Link } from 'react-router-dom';
import { Camera, MapPin, Mail, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-maroon/10">
      {/* Main Footer — Editorial Massive Typography */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Big Brand Name */}
        <ScrollReveal animation="fadeUp" duration={1.2}>
          <div className="pt-24 md:pt-32 pb-16 md:pb-24">
            <h2 className="font-serif text-[clamp(4rem,12vw,11rem)] font-light leading-[0.85] tracking-[-0.04em] text-maroon m-0">
              BOHO
              <br />
              <span className="ml-[5vw]">BOHO</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 pb-16 md:pb-20 border-t border-maroon/10 pt-12 md:pt-16">
          {/* Column 1: Navigation */}
          <ScrollReveal animation="fadeUp" delay={0.1}>
            <div>
              <p className="font-sans text-xs tracking-[0.15em] uppercase text-maroon-light mb-6">
                Navigate
              </p>
              <nav className="flex flex-col gap-3">
                {[
                  { path: '/', label: 'Home' },
                  { path: '/menu', label: 'Menu' },
                  { path: '/contact', label: 'Visit Us' },
                ].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="font-serif text-2xl text-maroon no-underline transition-all duration-300 hover:text-warm-yellow hover:translate-x-1 inline-flex items-center gap-2 w-fit"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </ScrollReveal>

          {/* Column 2: Story */}
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div>
              <p className="font-sans text-xs tracking-[0.15em] uppercase text-maroon-light mb-6">
                About
              </p>
              <p className="font-sans text-sm leading-relaxed text-maroon-light mb-6 max-w-xs">
                A bohemian escape in the heart of Pune. 
                We believe in slow living, honest food, 
                and the quiet beauty of a well-brewed cup.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.12em] uppercase px-6 py-3 border border-maroon text-maroon no-underline transition-all duration-300 hover:bg-maroon hover:text-cream group"
              >
                Reserve a Table
                <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Column 3: Connect */}
          <ScrollReveal animation="fadeUp" delay={0.3}>
            <div>
              <p className="font-sans text-xs tracking-[0.15em] uppercase text-maroon-light mb-6">
                Connect
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/bohobohopune/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow"
                >
                  <Camera size={18} />
                  @bohobohopune
                </a>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow"
                >
                  <MapPin size={18} />
                  Koregaon Park, Pune
                </a>
                <a
                  href="mailto:hello@bohobohocafe.com"
                  className="inline-flex items-center gap-3 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow"
                >
                  <Mail size={18} />
                  hello@bohobohocafe.com
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-maroon/10 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-maroon-light tracking-wide">
            © {new Date().getFullYear()} Boho Boho Café. All rights reserved.
          </p>
          <p className="font-sans text-xs text-maroon-light tracking-wide">
            Crafted with love in Pune, India
          </p>
        </div>
      </div>
    </footer>
  );
}
