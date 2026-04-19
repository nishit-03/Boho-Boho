import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import PageTransition from '../components/PageTransition';
import Magnetic from '../components/animations/Magnetic';
import CircularStamp from '../components/animations/CircularStamp';
import ParallaxGallery from '../components/animations/ParallaxGallery';

// Assets
import heroImg from '../assets/hero.jpg';
import storyImg from '../assets/story.jpg';
import galleryFood from '../assets/gallery-food.jpg';
import galleryDessert from '../assets/gallery-dessert.jpg';
import experienceAmbiance from '../assets/experience-ambiance.jpg';

gsap.registerPlugin(ScrollTrigger);

/* ─── Hero Section ──────────────────────────────── */
function HeroSection() {
  const heroRef = useRef(null);
  const headingRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const chars = headingRef.current.querySelectorAll('.hero-word');
      gsap.from(chars, {
        y: 120,
        opacity: 0,
        rotationX: -80,
        stagger: 0.08,
        duration: 1.4,
        ease: 'power4.out',
        delay: 0.3,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen min-h-[700px] flex items-end overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={imageRef}
          src={heroImg}
          alt="Boho Boho café interior"
          className="w-full h-[120%] object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon/80 via-maroon/40 to-maroon/15" />
        <div className="absolute top-[35%] right-[15%] hidden md:block">
          <CircularStamp size={140} text="• SEE MENU • BOHO BOHO PUNE " />
        </div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 pb-16 md:pb-24 w-full">
        <div ref={headingRef} className="mb-8">
          <h1 className="font-serif text-cream font-light leading-[0.95] tracking-[-0.03em] m-0 text-[clamp(3rem,9vw,8rem)]">
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block">Where</span>
            </span>{' '}
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block">Every</span>
            </span>
            <br />
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block">Sip</span>
            </span>{' '}
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block italic font-light">Tells</span>
            </span>{' '}
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block">a</span>
            </span>{' '}
            <span className="hero-word inline-block overflow-hidden">
              <span className="inline-block">Story</span>
            </span>
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col md:flex-row items-start md:items-end gap-6 md:gap-12"
        >
          <p className="font-sans text-cream/80 text-base md:text-lg max-w-md font-light leading-relaxed m-0">
            A bohemian escape in Koregaon Park, Pune — where slow living
            meets specialty coffee and soulful food.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.15em] uppercase px-8 py-4 bg-warm-yellow text-maroon no-underline transition-all duration-300 hover:bg-cream hover:text-maroon group"
          >
            Explore Menu
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Our Story Section ──────────────────────────── */
function StorySection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section className="min-h-screen py-24 bg-cream-dark relative z-10 overflow-hidden" ref={ref}>
      <div className="max-w-[1400px] w-full mx-auto px-4 md:px-8 lg:px-16">
        <ScrollReveal animation="fadeUp">
          <div className="flex items-center gap-4 mb-10 md:mb-16">
            <span className="w-12 h-px bg-warm-yellow"></span>
            <p className="font-sans text-xs tracking-[0.2em] uppercase text-warm-yellow m-0">
              Our Story
            </p>
          </div>
        </ScrollReveal>

        <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-start">
          <div className="w-full lg:w-[65%] relative overflow-hidden aspect-[4/3] lg:aspect-[16/11]">
            <motion.div
              className="absolute inset-0 w-full h-[130%] -top-[15%]"
              style={{ y: imageY }}
            >
              <img
                src={storyImg}
                alt="Boho Boho café corner"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          <div className="w-[92%] lg:w-[45%] lg:absolute lg:right-0 lg:top-[50%] lg:-translate-y-1/2 bg-cream p-8 md:p-14 lg:p-16 shadow-2xl mt-[-15%] lg:mt-0 z-20 mx-auto lg:mx-0">
            <ScrollReveal animation="fadeUp" delay={0.1}>
              <div className="font-serif text-maroon text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.1] mb-8">
                Born from a love of
                <br />
                <span className="italic font-light">Slow Living.</span>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.2}>
              <p className="text-maroon-light leading-[1.8] font-light text-sm md:text-base mb-6 m-0">
                Boho Boho was born from a simple dream — to create a space where time slows down,
                where every cup of coffee is an experience, and where the beauty of handcrafted
                things is celebrated.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.3}>
              <p className="text-maroon-light leading-[1.8] font-light text-sm md:text-base mb-10 m-0">
                Nestled in the leafy lanes of Koregaon Park, our café is an ode to the bohemian
                spirit — a place for dreamers, creators, and anyone who appreciates the art of
                doing nothing beautifully.
              </p>
            </ScrollReveal>

            <ScrollReveal animation="fadeUp" delay={0.5}>
              <Magnetic strength={0.3}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 font-sans text-xs tracking-[0.1em] uppercase text-warm-yellow no-underline transition-colors duration-300 hover:text-maroon group"
                >
                  Read The Journey
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-2" />
                </Link>
              </Magnetic>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Founders Section (Horizontal GSAP Scroll) ────── */
function FoundersSection() {
  const containerRef = useRef(null);
  const slideRef = useRef(null);

  const founders = [
    {
      index: '01',
      name: 'Aanya Kapoor',
      firstName: 'Aanya',
      lastName: 'Kapoor',
      role: 'Creative Director & Co-Founder',
      quote: "We didn't build a café. We built a feeling.",
      bio: 'An architect turned café dreamer. Every corner of Boho Boho was designed with intention — each light, each chair, each quiet view a deliberate act of love.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop&crop=face',
      bg: '#2a0f07',
    },
    {
      index: '02',
      name: 'Rohan Mehta',
      firstName: 'Rohan',
      lastName: 'Mehta',
      role: 'Co-Founder & Head Roaster',
      quote: 'Every bean is a conversation waiting to happen.',
      bio: 'A specialty coffee obsessive who traveled across continents chasing the perfect roast. Every cup at Boho carries a story that began thousands of miles away.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&crop=face',
      bg: '#1a1208',
    },
    {
      index: '03',
      name: 'Meera Joshi',
      firstName: 'Meera',
      lastName: 'Joshi',
      role: 'Head Chef & Food Curator',
      quote: 'Food is how I say welcome.',
      bio: "Meera brings soul to every plate — fusing global flavours with local ingredients. Her food doesn't just nourish; it makes you feel something.",
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop&crop=face',
      bg: '#111009',
    },
  ];

  useEffect(() => {
    // Only run horizontal scroll logic on larger screens where it looks best
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        const slider = slideRef.current;
        
        // Pin the container and translate the slider horizontally
        gsap.to(slider, {
          x: () => -(slider.scrollWidth - window.innerWidth + 100),
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            scrub: 1, // Smooth scrubbing
            end: () => '+=' + slider.scrollWidth,
            invalidateOnRefresh: true,
          },
        });
      }, containerRef);
      
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-maroon py-20 md:py-0 md:h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-[1400px] w-full mx-auto px-6 md:px-12 lg:px-20 mb-12 md:mb-0 md:absolute md:top-24 md:left-0 md:w-full z-10 pointer-events-none">
        <ScrollReveal animation="fadeUp">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-px bg-warm-yellow/60" />
            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-yellow m-0">
              The People
            </p>
          </div>
          <h2 className="font-serif text-cream text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] tracking-tight m-0">
            A Story of <span className="italic font-light">Craft &amp; Calm.</span>
          </h2>
        </ScrollReveal>
      </div>

      {/* Horizontal slider container */}
      <div 
        ref={slideRef} 
        className="flex flex-col md:flex-row gap-10 md:gap-16 px-6 md:px-[20vw] md:pt-40 md:w-max items-center"
      >
        {founders.map((f, i) => (
          <div
            key={f.index}
            className="w-full md:w-[75vw] lg:w-[60vw] max-w-[900px] flex-shrink-0"
          >
            <div
              className="flex flex-col sm:flex-row gap-0 overflow-hidden rounded-[2rem] shadow-2xl items-stretch"
              style={{ background: f.bg }}
            >
              {/* Portrait */}
              <div
                className="w-full sm:w-[45%] relative overflow-hidden"
                style={{ height: 'auto', minHeight: '400px' }}
              >
                <img
                  src={f.image}
                  alt={f.name}
                  className="absolute inset-0 w-full h-full object-cover object-top grayscale-[20%] transition-transform duration-1000 hover:scale-105 hover:grayscale-0"
                />
                <span className="absolute top-6 left-6 font-sans text-[11px] tracking-[0.3em] text-white/80 uppercase backdrop-blur-md bg-black/20 px-3 py-1 rounded-full">
                  {f.index}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-center px-10 py-12 md:px-16 md:py-20 relative">
                <div className="absolute top-0 right-10 text-[10rem] font-serif italic text-warm-yellow/5 leading-none select-none">
                  "
                </div>
                <p className="font-sans text-[11px] tracking-[0.25em] uppercase text-warm-yellow/80 mb-4 z-10">
                  {f.role}
                </p>
                <h3 className="font-serif text-cream text-3xl md:text-[40px] leading-tight mb-8 m-0 z-10">
                  {f.firstName} <span className="italic font-light">{f.lastName}</span>
                </h3>
                <p className="font-serif italic text-cream/80 text-xl leading-relaxed mb-6 border-l-2 border-warm-yellow/40 pl-6 z-10">
                  {f.quote}
                </p>
                <p className="font-sans text-cream/50 text-base leading-relaxed max-w-md z-10">
                  {f.bio}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Glimpse Section (Visual Diary masonry grid) ── */
function GlimpseSection() {
  const images = [
    '/galleries/dome-1.jpg',
    '/galleries/dome-2.jpg',
    '/galleries/dome-3.jpg',
    '/galleries/dome-4.jpg',
    '/galleries/dome-5.jpg',
    '/galleries/dome-6.jpg',
    '/galleries/dome-7.jpg',
    '/galleries/dome-8.jpg',
    '/galleries/dome-9.jpg',
    '/galleries/dome-10.jpg',
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-16 bg-cream overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">

        {/* Header */}
        <ScrollReveal animation="fadeUp">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-yellow mb-3">
            Visual Diary
          </p>
          <h2 className="font-serif text-maroon text-[clamp(2rem,5vw,3.6rem)] leading-[1.05] tracking-tight mb-10">
            A Glimpse <span className="italic font-light">Inside</span>
          </h2>
        </ScrollReveal>

        {/* Parallax Scrolling Gallery */}
        <div className="mt-16">
          <ParallaxGallery images={images} />
        </div>
      </div>
    </section>
  );
}

/* ─── Experience Section ("More Than Just a Café") ── */
function ExperienceSection() {
  const cards = [
    {
      img: experienceAmbiance,
      alt: 'Boho Boho ambiance',
      title: 'The Ambiance',
      desc: 'Macramé, warm lights, and the scent of freshly ground beans — every detail curated to make you feel at home.',
    },
    {
      img: galleryDessert,
      alt: 'Coffee and flavours at Boho Boho',
      title: 'The Flavors',
      desc: 'From single-origin pour-overs to decadent desserts, each item on our menu is a small celebration.',
    },
    {
      img: galleryFood,
      alt: 'The vibe at Boho Boho',
      title: 'The Vibe',
      desc: 'A space for long conversations, quiet reading, or simply watching the world go by with your favourite brew.',
    },
  ];

  return (
    <section className="min-h-screen flex flex-col justify-center py-20 bg-cream">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">

        {/* Header */}
        <ScrollReveal animation="fadeUp">
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-warm-yellow mb-5">
            Experience
          </p>
          <h2 className="font-serif text-maroon text-[clamp(2.4rem,5.5vw,4.4rem)] leading-[1.1] tracking-tight mb-16">
            More Than
            <br />
            <span className="italic font-light">Just a Café</span>
          </h2>
        </ScrollReveal>

        {/* 3-column image + caption grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {cards.map((card, i) => (
            <ScrollReveal key={card.title} animation="fadeUp" delay={i * 0.1}>
              <div>
                {/* Image — taller aspect ratio for premium feel */}
                <div className="overflow-hidden aspect-[3/4] mb-7">
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                </div>
                {/* Caption link */}
                <Link
                  to="/menu"
                  className="font-sans text-base font-medium text-warm-yellow no-underline hover:text-maroon transition-colors duration-300 block mb-3"
                >
                  {card.title}
                </Link>
                <p className="font-sans text-maroon/55 text-sm leading-[1.75] max-w-[300px] m-0">
                  {card.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── "We're Waiting" CTA + Giant BOHO BOHO ─────── */
function WeAreWaitingSection() {
  return (
    <>
      {/* CTA block */}
      <section className="bg-cream py-32 md:py-48">
        <div className="max-w-[700px] mx-auto px-6 text-center">
          <ScrollReveal animation="fadeUp">
            <p className="font-sans text-[10px] tracking-[0.38em] uppercase text-warm-yellow mb-8">
              We&rsquo;re Waiting
            </p>
            <h2 className="font-serif text-maroon text-[clamp(2.2rem,5vw,4rem)] leading-[1.2] tracking-tight mb-12">
              Come for the Coffee,
              <br />
              <span className="italic font-light">Stay for the Soul</span>
            </h2>
            <Magnetic strength={0.25}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 font-sans text-[11px] tracking-[0.22em] uppercase px-10 py-4 bg-maroon text-cream no-underline transition-all duration-300 hover:bg-maroon/85 group"
              >
                Reserve Your Table
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </ScrollReveal>
        </div>
      </section>

    </>
  );
}

/* ─── Default Export ─────────────────────────────── */
export default function Home() {
  return (
    <PageTransition>
      <HeroSection />
      <StorySection />
      <FoundersSection />
      <ExperienceSection />
      <GlimpseSection />
      <WeAreWaitingSection />
    </PageTransition>
  );
}
