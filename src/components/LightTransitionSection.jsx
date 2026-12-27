import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function LightTransitionSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const textScale = useTransform(scrollYProgress, [0.15, 0.55], [0.75, 1.35]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.65], [0.1, 1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0.35, 0.65], [0, 1]);

  return (
    <div
      ref={ref}
      className="relative flex h-56 w-full items-center justify-center overflow-hidden bg-[#080c14] sm:h-72"
    >
      {/* Light topographic wipe layer */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="bg-topo-light pointer-events-none absolute inset-0"
      />

      <motion.div
        style={{ scale: textScale, opacity: textOpacity }}
        className="pointer-events-none relative z-10 select-none text-center"
      >
        <span className="font-display text-5xl font-black uppercase tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-7xl md:text-8xl lg:text-9xl">
          PORTOFOLIO
        </span>
      </motion.div>
    </div>
  );
}
