import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { PROFILE } from '../data/content';

export default function HeroSection({ onScrollNext }) {
  const containerRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.7], [1, 1.12]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex h-screen min-h-[640px] w-full items-center justify-center overflow-hidden bg-[#080c14]"
    >
      {/* Full-bleed Hero Photo extending all the way to the bottom */}
      <motion.div style={{ scale: bgScale }} className="absolute inset-0">
        {!imgError ? (
          <img
            src={PROFILE.heroImage}
            alt="Hero Background"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-[center_72%]"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-[#0b1b2b] via-[#132943] to-[#080c14]" />
        )}
        {/* Subtle vignette for contrast & smooth bottom blend into About Me */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-[#080c14]/95" />
      </motion.div>

      {/* Welcome Typography positioned slightly lower for comfortable reading */}
      <motion.div
        style={{ scale: titleScale, y: titleY, opacity: titleOpacity }}
        className="pointer-events-none relative z-10 px-6 pt-20 text-center select-none sm:pt-28"
      >
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-extrabold uppercase tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Welcome To My
          <span className="block">Portofolio</span>
        </motion.h1>
      </motion.div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={onScrollNext}
        aria-label="Scroll to About"
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 rounded-full border border-white/15 bg-white/5 p-2.5 text-white/75 backdrop-blur-sm transition hover:bg-white/15 hover:text-white"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </button>
    </section>
  );
}
