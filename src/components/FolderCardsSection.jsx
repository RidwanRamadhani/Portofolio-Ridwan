import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, CERTIFICATES, AWARDS } from '../data/content';

function PreviewMiniCard({ item, index, isHovered }) {
  const [imgError, setImgError] = useState(false);

  const rotations = [-7, 0, 7];
  const xOffsets = [-22, 0, 22];
  const baseY = [8, 4, 10];
  const hoverY = [-36, -46, -32];

  return (
    <motion.div
      animate={{
        y: isHovered ? hoverY[index] : baseY[index],
        x: isHovered ? xOffsets[index] * 1.25 : xOffsets[index] * 0.65,
        rotate: isHovered ? rotations[index] : rotations[index] * 0.4,
        scale: isHovered ? 1.03 : 0.96,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="absolute bottom-14 left-1/2 h-28 w-44 -translate-x-1/2 overflow-hidden rounded-xl border border-white/20 bg-slate-800 shadow-xl"
      style={{ zIndex: index + 1 }}
    >
      {item?.image && !imgError ? (
        <img
          src={item.image}
          alt={item.title || 'Preview'}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${
            item?.accent || 'from-slate-700 to-slate-900'
          } p-3 text-white`}
        >
          <span className="inline-block w-fit rounded bg-white/20 px-1.5 py-0.5 text-[9px] font-semibold">
            {item?.badge || item?.issuer || 'Portfolio'}
          </span>
          <p className="line-clamp-2 text-[11px] font-bold leading-tight">
            {item?.title || 'Segera Hadir'}
          </p>
        </div>
      )}
    </motion.div>
  );
}

function FolderCard({ label, count, previews, onSelect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileTap={{ scale: 0.98 }}
      className="group relative mx-auto flex h-56 w-full max-w-[300px] flex-col justify-end text-left focus:outline-none"
    >
      {/* Folder Top Tab + Back */}
      <div className="relative h-48 w-full">
        {/* Top-left tab */}
        <div className="absolute -top-3 left-0 h-6 w-28 rounded-t-xl border-t border-l border-r border-white/10 bg-[#151e30]" />
        {/* Back plate */}
        <div className="absolute inset-0 rounded-2xl rounded-tl-none border border-white/10 bg-[#151e30] shadow-xl" />

        {/* Stacked preview cards peeking out */}
        <div className="pointer-events-none absolute inset-0 overflow-visible">
          {previews.length > 0 ? (
            previews.slice(0, 3).map((item, idx) => (
              <PreviewMiniCard key={item.id || idx} item={item} index={idx} isHovered={hovered} />
            ))
          ) : (
            <PreviewMiniCard
              item={{ title: 'Belum ada item', badge: label, accent: 'from-slate-700 to-slate-800' }}
              index={1}
              isHovered={hovered}
            />
          )}
        </div>

        {/* Front Folder Flap */}
        <motion.div
          animate={{
            rotateX: hovered ? -12 : 0,
            y: hovered ? 3 : 0,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          style={{ transformOrigin: 'bottom center' }}
          className="absolute inset-x-0 bottom-0 z-20 flex h-36 flex-col justify-end rounded-2xl border border-white/15 bg-gradient-to-b from-[#1a2438]/95 to-[#0e1523]/98 p-5 shadow-[0_-8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <div className="flex items-end justify-between">
            <div>
              <div className="font-display text-2xl font-extrabold text-white">{count}</div>
              <div className="text-sm font-medium text-slate-300">{label}</div>
            </div>
            <div className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs tracking-widest text-slate-300 transition group-hover:border-blue-500/50 group-hover:bg-blue-600/20 group-hover:text-white">
              •••
            </div>
          </div>
        </motion.div>
      </div>
    </motion.button>
  );
}

export default function FolderCardsSection({ onSelectTab }) {
  const folders = [
    {
      id: 'projects',
      label: 'Projects',
      count: PROJECTS.length,
      previews: PROJECTS.slice(0, 3),
    },
    {
      id: 'certificates',
      label: 'Certificates',
      count: CERTIFICATES.length,
      previews: CERTIFICATES.slice(0, 2),
    },
    {
      id: 'awards',
      label: 'Awards',
      count: AWARDS.length,
      previews: AWARDS.slice(0, 3),
    },
  ];

  return (
    <section className="relative w-full py-16 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-6 sm:grid-cols-3 sm:gap-8"
      >
        {folders.map((folder) => (
          <FolderCard
            key={folder.id}
            label={folder.label}
            count={folder.count}
            previews={folder.previews}
            onSelect={() => onSelectTab(folder.id)}
          />
        ))}
      </motion.div>
    </section>
  );
}
