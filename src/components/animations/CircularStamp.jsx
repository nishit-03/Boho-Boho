import { motion } from 'framer-motion';

export default function CircularStamp({ 
  text = "• BOHO BOHO • SLOW LIVING ", 
  size = 120, 
  className = "" 
}) {
  const chars = text.split('');
  
  return (
    <motion.div 
      className={`relative rounded-full flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      animate={{ rotate: 360 }}
      transition={{ duration: 15, ease: "linear", repeat: Infinity }}
    >
      {/* Inner subtle circle line */}
      <div className="absolute inset-2 border-[0.5px] border-cream/30 rounded-full" />
      
      {/* Center dot or icon */}
      <div className="absolute w-1.5 h-1.5 bg-warm-yellow rounded-full" />

      {/* Circular text */}
      <div className="absolute inset-0">
        {chars.map((char, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-0 origin-[0_100%] font-serif text-[11px] tracking-widest text-cream uppercase"
            style={{
              height: `${size / 2}px`,
              transform: `translateX(-50%) rotate(${(i * 360) / chars.length}deg)`,
              transformOrigin: 'bottom center'
            }}
          >
            {char}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
