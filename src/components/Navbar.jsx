import React, { useState } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

function MascotBuddy({ isLight }) {
  const [wink, setWink] = useState(false);

  return (
    <motion.div
      layoutId="navMascot"
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      onClick={(e) => {
        e.stopPropagation();
        setWink(true);
        setTimeout(() => setWink(false), 450);
      }}
      whileHover={{ y: -3, scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      title="Hi!"
      className="pointer-events-auto absolute -top-7 left-1/2 -translate-x-1/2 cursor-pointer select-none"
    >
      <svg
        width="34"
        height="30"
        viewBox="0 0 34 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={isLight ? 'drop-shadow-[0_4px_8px_rgba(15,23,42,0.22)]' : 'drop-shadow-[0_4px_10px_rgba(37,99,235,0.45)]'}
      >
        {/* Little side hand/wave */}
        <motion.circle
          cx="4.5"
          cy="19"
          r="3"
          fill="#FFFFFF"
          stroke={isLight ? '#E2E8F0' : 'none'}
          strokeWidth="1"
          animate={wink ? { y: [-2, 0, -2] } : { y: 0 }}
          transition={{ duration: 0.4 }}
        />
        {/* Main rounded buddy body */}
        <rect
          x="7"
          y="4"
          width="22"
          height="20"
          rx="10"
          fill="#FFFFFF"
          stroke={isLight ? '#E2E8F0' : 'none'}
          strokeWidth="1"
        />
        {/* Eyes */}
        {wink ? (
          <>
            <path d="M13 13.5 Q14.5 11.5 16 13.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M20 13.5 Q21.5 11.5 23 13.5" stroke="#0F172A" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="14.5" cy="13.5" r="1.9" fill="#0F172A" />
            <circle cx="21.5" cy="13.5" r="1.9" fill="#0F172A" />
          </>
        )}
        {/* Tiny smile */}
        <circle cx="18" cy="17.2" r="1.1" fill="#0F172A" opacity="0.75" />
      </svg>
    </motion.div>
  );
}

export default function Navbar({ activeSection, isLight, onNavigate }) {
  return (
    <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
      <nav
        aria-label="Primary Navigation"
        className={`relative flex items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-colors duration-300 ${
          isLight
            ? 'border-slate-200/90 bg-white/85 text-slate-700 shadow-[0_10px_35px_-10px_rgba(15,23,42,0.18)]'
            : 'border-white/10 bg-[#0d1526]/80 text-slate-200 shadow-[0_10px_35px_-10px_rgba(0,0,0,0.65)]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`relative rounded-full px-4 py-1.5 text-xs sm:px-5 sm:py-2 sm:text-sm font-semibold transition-colors duration-200 ${
                isActive
                  ? 'text-white'
                  : isLight
                  ? 'text-slate-600 hover:text-slate-900'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {isActive && (
                <>
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-blue-600 shadow-md shadow-blue-600/35"
                  />
                  <MascotBuddy isLight={isLight} />
                </>
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
