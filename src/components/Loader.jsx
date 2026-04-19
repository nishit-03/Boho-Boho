import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-cream"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.2, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      onAnimationComplete={onComplete}
    >
      <div className="relative flex items-center justify-center">
        {/* Spinning circle outline */}
        <motion.div
          className="absolute w-56 h-56 md:w-64 md:h-64 border border-maroon/20 rounded-full"
          initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
          animate={{ rotate: 360, scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        
        {/* Inner solid growing circle */}
        <motion.div
          className="absolute w-56 h-56 md:w-64 md:h-64 border-t-2 border-maroon rounded-full"
          initial={{ rotate: 0 }}
          animate={{ rotate: 720 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />

        {/* Logo Text */}
        <motion.div className="overflow-hidden z-10 px-4">
          <motion.h2 
            className="font-serif text-4xl md:text-5xl font-semibold tracking-wide text-maroon m-0 text-center"
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            BOHO BOHO
          </motion.h2>
        </motion.div>
      </div>

      <motion.p
        className="absolute bottom-16 font-sans text-sm md:text-base font-medium tracking-[0.25em] uppercase text-maroon"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        Slow Living
      </motion.p>
    </motion.div>
  );
}
