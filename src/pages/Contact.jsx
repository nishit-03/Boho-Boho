import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Camera, ArrowUpRight, Send } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageTransition from '../components/PageTransition';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 md:pt-40 pb-16 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <ScrollReveal animation="fadeUp">
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-yellow mb-4">
              Come Say Hello
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fadeUp" delay={0.1}>
            <h1 className="font-serif text-maroon leading-[0.95] mb-6">
              Visit <span className="italic font-light">Us</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fadeUp" delay={0.2}>
            <p className="font-sans text-maroon-light text-lg max-w-xl leading-relaxed">
              We'd love to welcome you to our little bohemian corner. 
              Pull up a chair, stay a while.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Info + Form Grid */}
      <section className="pb-32 md:pb-44">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Left — Info */}
            <div>
              <ScrollReveal animation="fadeUp">
                <h2 className="font-serif text-maroon text-3xl md:text-4xl mb-12">
                  Find <span className="italic font-light">Us Here</span>
                </h2>
              </ScrollReveal>

              {/* Address */}
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <div className="flex gap-4 mb-10 pb-10 border-b border-maroon/8">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-cream-dark rounded-full">
                    <MapPin size={18} className="text-warm-yellow" />
                  </div>
                  <div>
                    <h3 className="font-serif text-maroon text-lg mb-1">Address</h3>
                    <p className="font-sans text-maroon-light text-sm leading-relaxed m-0">
                      Lane 6, Koregaon Park,<br />
                      Pune, Maharashtra 411001<br />
                      India
                    </p>
                    <a
                      href="https://maps.google.com/?q=Boho+Boho+Pune"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans text-xs tracking-[0.1em] uppercase text-warm-yellow mt-3 no-underline transition-colors duration-300 hover:text-maroon group"
                    >
                      Get Directions
                      <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              {/* Timings */}
              <ScrollReveal animation="fadeUp" delay={0.15}>
                <div className="flex gap-4 mb-10 pb-10 border-b border-maroon/8">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-cream-dark rounded-full">
                    <Clock size={18} className="text-warm-yellow" />
                  </div>
                  <div>
                    <h3 className="font-serif text-maroon text-lg mb-1">Hours</h3>
                    <div className="font-sans text-maroon-light text-sm leading-relaxed space-y-1">
                      <p className="m-0">Monday – Friday: 8:00 AM – 11:00 PM</p>
                      <p className="m-0">Saturday – Sunday: 9:00 AM – 11:30 PM</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Contact */}
              <ScrollReveal animation="fadeUp" delay={0.2}>
                <div className="flex gap-4 mb-10 pb-10 border-b border-maroon/8">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-cream-dark rounded-full">
                    <Phone size={18} className="text-warm-yellow" />
                  </div>
                  <div>
                    <h3 className="font-serif text-maroon text-lg mb-1">Contact</h3>
                    <div className="space-y-2">
                      <a
                        href="tel:+919876543210"
                        className="flex items-center gap-2 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow"
                      >
                        +91 98765 43210
                      </a>
                      <a
                        href="mailto:hello@bohobohocafe.com"
                        className="flex items-center gap-2 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow"
                      >
                        <Mail size={14} />
                        hello@bohobohocafe.com
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Social */}
              <ScrollReveal animation="fadeUp" delay={0.25}>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-cream-dark rounded-full">
                    <Camera size={18} className="text-warm-yellow" />
                  </div>
                  <div>
                    <h3 className="font-serif text-maroon text-lg mb-1">Follow Us</h3>
                    <a
                      href="https://www.instagram.com/bohobohopune/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-sm text-maroon no-underline transition-colors duration-300 hover:text-warm-yellow group"
                    >
                      @bohobohopune
                      <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right — Form + Map */}
            <div>
              <ScrollReveal animation="fadeUp" delay={0.1}>
                <h2 className="font-serif text-maroon text-3xl md:text-4xl mb-12">
                  Get in <span className="italic font-light">Touch</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal animation="fadeUp" delay={0.2}>
                <form onSubmit={handleSubmit} className="space-y-6 mb-16">
                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block font-sans text-xs tracking-[0.1em] uppercase text-maroon-light mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-maroon/20 font-sans text-maroon text-base outline-none transition-all duration-300 focus:border-warm-yellow placeholder:text-maroon-light/40"
                      placeholder="Your full name"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block font-sans text-xs tracking-[0.1em] uppercase text-maroon-light mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-maroon/20 font-sans text-maroon text-base outline-none transition-all duration-300 focus:border-warm-yellow placeholder:text-maroon-light/40"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block font-sans text-xs tracking-[0.1em] uppercase text-maroon-light mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-0 py-3 bg-transparent border-0 border-b border-maroon/20 font-sans text-maroon text-base outline-none transition-all duration-300 focus:border-warm-yellow resize-none placeholder:text-maroon-light/40"
                      placeholder="Tell us what's on your mind…"
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`inline-flex items-center gap-3 font-sans text-xs tracking-[0.12em] uppercase px-8 py-4 border-none cursor-pointer transition-all duration-400 ${
                      submitted
                        ? 'bg-sage text-cream'
                        : 'bg-maroon text-cream hover:bg-maroon-light'
                    }`}
                  >
                    {submitted ? (
                      'Message Sent ✓'
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </motion.button>
                </form>
              </ScrollReveal>

              {/* Map Placeholder */}
              <ScrollReveal animation="fadeUp" delay={0.3}>
                <div className="relative overflow-hidden bg-cream-dark border border-maroon/8 aspect-[16/9]">
                  {/* Styled map placeholder */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <MapPin size={32} className="text-warm-yellow mb-3" />
                    <p className="font-serif text-maroon text-xl mb-1">Boho Boho Café</p>
                    <p className="font-sans text-maroon-light text-sm mb-4">Koregaon Park, Pune</p>
                    <a
                      href="https://maps.google.com/?q=Boho+Boho+Pune+Koregaon+Park"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.1em] uppercase px-6 py-3 border border-maroon text-maroon no-underline transition-all duration-300 hover:bg-maroon hover:text-cream"
                    >
                      Open in Google Maps
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                  {/* Subtle grid pattern */}
                  <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                      backgroundImage: `linear-gradient(var(--color-maroon) 1px, transparent 1px), linear-gradient(90deg, var(--color-maroon) 1px, transparent 1px)`,
                      backgroundSize: '40px 40px',
                    }}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
