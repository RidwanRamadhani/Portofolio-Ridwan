import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ImageIcon } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/content';

const SUBTLE_ROTATIONS = [-4, 3, -2, 4, -3, 2, -4, 3, -2, 4];

function PolaroidCard({ photo, index, shouldReduceMotion }) {
  const [imgError, setImgError] = useState(false);
  const rotation = SUBTLE_ROTATIONS[index % SUBTLE_ROTATIONS.length];

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.94, rotate: rotation * 1.2 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, rotate: rotation }}
      viewport={{ once: false, amount: 'some' }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : (index % 5) * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: 0, y: -8, zIndex: 30 }}
      className="relative aspect-[4/5] w-36 cursor-pointer overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_12px_28px_rgba(15,23,42,0.14)] transition-shadow hover:shadow-[0_22px_44px_rgba(15,23,42,0.24)] sm:w-44 md:w-48"
    >
      {!imgError ? (
        <img
          src={photo.image}
          alt={photo.caption}
          onError={() => setImgError(true)}
          className="h-full w-full select-none object-cover object-center"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-3 text-center">
          <ImageIcon className="h-6 w-6 text-slate-400" />
          <p className="mt-1 text-[10px] font-semibold text-slate-700">{photo.caption}</p>
        </div>
      )}
    </motion.div>
  );
}

export default function PhotoCollageSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-topo-light relative w-full overflow-x-clip py-12 sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-6 sm:gap-5">
        {GALLERY_PHOTOS.map((photo, index) => (
          <PolaroidCard
            key={photo.id}
            photo={photo}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
