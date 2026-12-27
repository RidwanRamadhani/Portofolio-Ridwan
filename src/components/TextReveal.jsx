import React from 'react';
import { motion } from 'framer-motion';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export function RevealHeading({ children, className = '', as = 'h2', delay = 0 }) {
  const MotionTag = motion[as] || motion.h2;

  return (
    <div className="overflow-hidden">
      <MotionTag
        initial={{ opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.55, delay, ease: REVEAL_EASE }}
        className={className}
      >
        {children}
      </MotionTag>
    </div>
  );
}

export function RevealParagraph({ children, className = '', delay = 0.05 }) {
  return (
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.45, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </motion.p>
  );
}

export function RevealLabel({ children, className = '', as = 'span', delay = 0.08 }) {
  const MotionTag = motion[as] || motion.span;

  return (
      <MotionTag
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 'some' }}
        transition={{ duration: 0.38, delay, ease: REVEAL_EASE }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
