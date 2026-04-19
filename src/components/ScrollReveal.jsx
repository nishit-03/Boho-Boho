import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * ScrollReveal — GSAP ScrollTrigger wrapper
 * @param {string} animation - 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scaleIn' | 'textReveal'
 * @param {number} delay - delay in seconds
 * @param {number} duration - animation duration
 * @param {string} className - additional CSS classes
 * @param {boolean} stagger - stagger child elements
 */
export default function ScrollReveal({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 1,
  className = '',
  stagger = false,
  staggerAmount = 0.15,
  triggerStart = 'top 85%',
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = stagger ? el.children : el;

    const animations = {
      fadeUp: {
        from: { opacity: 0, y: 60, },
        to: { opacity: 1, y: 0 },
      },
      fadeIn: {
        from: { opacity: 0 },
        to: { opacity: 1 },
      },
      slideLeft: {
        from: { opacity: 0, x: -80 },
        to: { opacity: 1, x: 0 },
      },
      slideRight: {
        from: { opacity: 0, x: 80 },
        to: { opacity: 1, x: 0 },
      },
      scaleIn: {
        from: { opacity: 0, scale: 0.9 },
        to: { opacity: 1, scale: 1 },
      },
      textReveal: {
        from: { opacity: 0, y: 100, rotationX: -80 },
        to: { opacity: 1, y: 0, rotationX: 0 },
      },
    };

    const anim = animations[animation] || animations.fadeUp;

    gsap.set(targets, anim.from);

    gsap.to(targets, {
      ...anim.to,
      duration,
      delay,
      ease: 'power3.out',
      stagger: stagger ? staggerAmount : 0,
      scrollTrigger: {
        trigger: el,
        start: triggerStart,
        toggleActions: 'play none none none',
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === el) st.kill();
      });
    };
  }, [animation, delay, duration, stagger, staggerAmount, triggerStart]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
