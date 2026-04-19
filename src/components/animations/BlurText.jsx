import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function BlurText({
  text,
  delay = 0,
  className = '',
  animateBy = 'words', // 'words' or 'letters'
  direction = 'top', // 'top' or 'bottom'
}) {
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });

  const defaultTransitions = {
    hidden: { 
      opacity: 0, 
      transform: direction === 'top' ? 'translate3d(0,-20px,0) rotateX(45deg)' : 'translate3d(0,20px,0) rotateX(-45deg)',
      transformOrigin: '50% 100%'
    },
    visible: { 
      opacity: 1, 
      transform: 'translate3d(0,0px,0) rotateX(0deg)' 
    },
  };

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={{ perspective: '1000px' }}>
      {elements.map((element, i) => (
        <motion.span
          key={i}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          transition={{
            duration: 0.6,
            delay: delay + i * (animateBy === 'words' ? 0.05 : 0.02),
            ease: [0.21, 0.47, 0.32, 0.98], // outSine-ish smoother ease
          }}
          variants={defaultTransitions}
          className="inline-block"
          style={{ marginRight: animateBy === 'words' && i !== elements.length - 1 ? '0.25em' : '0' }}
        >
          {element === ' ' ? '\u00A0' : element}
        </motion.span>
      ))}
    </span>
  );
}
