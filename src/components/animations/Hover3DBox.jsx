import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export default function Hover3DBox({ 
  children, 
  className = '', 
  strength = 15,
  scaleOnHover = 1.05
}) {
  const boxRef = useRef(null);
  const contentRef = useRef(null);
  
  useEffect(() => {
    const box = boxRef.current;
    const content = contentRef.current;
    if (!box || !content) return;

    // We track mouse position over the element
    const handleMouseMove = (e) => {
      const rect = box.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      // Calculate delta from center
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const dx = mouseX - centerX;
      const dy = mouseY - centerY;
      
      const targetX = (dx / centerX) * strength;
      const targetY = (dy / centerY) * strength;

      gsap.to(content, {
        x: targetX,
        y: targetY,
        scale: scaleOnHover,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(content, {
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
      });
    };

    box.addEventListener('mousemove', handleMouseMove);
    box.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      box.removeEventListener('mousemove', handleMouseMove);
      box.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, scaleOnHover]);

  return (
    <div 
      ref={boxRef} 
      className={`relative overflow-hidden cursor-crosshair transform-gpu z-10 ${className}`}
    >
      <div 
        ref={contentRef} 
        className="w-full h-full will-change-transform"
        style={{ transformOrigin: 'center center' }}
      >
        {children}
      </div>
    </div>
  );
}
