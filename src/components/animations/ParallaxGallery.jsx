import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxGallery({ images }) {
  const containerRef = useRef(null);
  
  // Use Framer Motion's useScroll hooked to the section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'] // When the top of container hits bottom of viewport -> bottom of container hits top of viewport
  });

  // Calculate parallax transforms for 3 columns
  const yColumn1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const yColumn2 = useTransform(scrollYProgress, [0, 1], ['20%', '-50%']); // Faster
  const yColumn3 = useTransform(scrollYProgress, [0, 1], ['-20%', '10%']); // Reverse or slightly slower

  const col1Images = [images[0], images[1], images[2]];
  const col2Images = [images[3], images[4], images[5], images[6]];
  const col3Images = [images[7], images[8], images[9]];

  return (
    <div ref={containerRef} className="relative w-full h-[100vh] overflow-hidden bg-cream-dark px-4 md:px-12 flex justify-center items-center">
      <div className="w-full max-w-[1400px] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 h-[200vh] -mt-[50vh]">
        
        {/* Column 1 */}
        <motion.div 
          style={{ y: yColumn1 }} 
          className="flex flex-col gap-6 md:gap-10 hidden md:flex"
        >
          {col1Images.map((src, i) => (
            <div key={`col1-${i}`} className="w-full relative overflow-hidden rounded-lg">
              <img src={src} alt="Gallery image" className="w-full h-auto object-cover" />
            </div>
          ))}
        </motion.div>

        {/* Column 2 */}
        <motion.div 
          style={{ y: yColumn2 }} 
          className="flex flex-col gap-6 md:gap-10 pt-20"
        >
          {col2Images.map((src, i) => (
            <div key={`col2-${i}`} className="w-full relative overflow-hidden rounded-lg">
              <img src={src} alt="Gallery image" className="w-full h-auto object-cover" />
            </div>
          ))}
        </motion.div>

        {/* Column 3 */}
        <motion.div 
          style={{ y: yColumn3 }} 
          className="flex flex-col gap-6 md:gap-10 hidden md:flex"
        >
          {col3Images.map((src, i) => (
            <div key={`col3-${i}`} className="w-full relative overflow-hidden rounded-lg">
              <img src={src} alt="Gallery image" className="w-full h-auto object-cover" />
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
