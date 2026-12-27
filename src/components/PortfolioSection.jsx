import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Award,
  Trophy,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  Eye,
  X,
  Calendar,
  Hash,
} from 'lucide-react';
import { PROJECTS, CERTIFICATES, AWARDS } from '../data/content';
import { RevealHeading, RevealLabel, RevealParagraph } from './TextReveal';

const TABS = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'awards', label: 'Awards', icon: Trophy },
];

function ProjectCard({ item, onOpenDetail }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.06)] transition-shadow hover:border-blue-300/80 hover:shadow-[0_14px_35px_rgba(37,99,235,0.12)] sm:w-[340px]"
    >
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${item.accent} p-5 text-white`}
          >
            <span className="w-fit rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold backdrop-blur-sm">
              {item.badge}
            </span>
            <div>
              <p className="font-display text-lg font-extrabold leading-snug">{item.title}</p>
              <p className="mt-0.5 text-xs text-white/80">{item.category}</p>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <RevealHeading as="h4" className="font-display text-lg font-bold text-slate-900">
              {item.title}
            </RevealHeading>
          </div>
          <RevealLabel className="mt-1 inline-block rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
            {item.badge}
          </RevealLabel>
          <RevealParagraph className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {item.description}
          </RevealParagraph>
        </div>

        <div className="mt-5 flex items-center justify-between gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenDetail({ kind: 'project', data: item })}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>

          {item.liveUrl && (
            <a
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition hover:text-blue-600"
            >
              Visit
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function CertificateCard({ item, onOpenDetail }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="group relative flex w-[290px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgb(15,23,42,0.06)] transition-shadow hover:border-blue-300/80 hover:shadow-[0_14px_35px_rgba(37,99,235,0.12)] sm:w-[360px]"
    >
      <div className="relative h-56 w-full overflow-hidden bg-slate-100">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-5 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded bg-blue-500/20 px-2 py-0.5 text-[10px] font-semibold text-blue-300">
                {item.issuer}
              </span>
              <span className="text-[10px] text-slate-400">{item.issuedDate}</span>
            </div>
            <div>
              <p className="text-[11px] font-medium text-blue-300">{item.type}</p>
              <h4 className="mt-1 font-display text-base font-bold leading-snug text-white">
                {item.title}
              </h4>
            </div>
            <p className="font-mono text-[11px] text-slate-400">Kode: {item.credentialCode}</p>
          </div>
        )}

        {/* Hover / centered View Certificate button */}
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900/25 opacity-0 backdrop-blur-[1px] transition-opacity duration-200 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onOpenDetail({ kind: 'certificate', data: item })}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition hover:bg-blue-700"
          >
            <Eye className="h-4 w-4" />
            View Certificate
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <RevealHeading as="h4" className="font-display text-sm font-bold text-slate-900 sm:text-base">
            {item.title}
          </RevealHeading>
          <RevealParagraph className="mt-1 text-xs text-slate-500">
            {item.type} • Terbit {item.issuedDate}
          </RevealParagraph>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <RevealLabel className="font-mono text-[11px] text-slate-500">
            {item.credentialCode}
          </RevealLabel>
          <button
            type="button"
            onClick={() => onOpenDetail({ kind: 'certificate', data: item })}
            className="text-xs font-semibold text-blue-600 hover:underline"
          >
            Detail
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function PortfolioSection({ activeTab, onChangeTab }) {
  const carouselRef = useRef(null);
  const [modalItem, setModalItem] = useState(null);

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;
    const amount = direction === 'left' ? -360 : 360;
    carouselRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="bg-topo-light relative w-full py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Centered Pill Tab Switcher */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onChangeTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition sm:px-6 sm:py-2.5 sm:text-sm ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePortfolioTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-blue-600 shadow-md shadow-blue-600/25"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative mt-10">
          <button
            type="button"
            onClick={() => scrollCarousel('left')}
            aria-label="Scroll left"
            className="absolute -left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollCarousel('right')}
            aria-label="Scroll right"
            className="absolute -right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-700 md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              ref={carouselRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 pt-2 scrollbar-none md:px-6"
            >
              {activeTab === 'projects' &&
                PROJECTS.map((project) => (
                  <ProjectCard key={project.id} item={project} onOpenDetail={setModalItem} />
                ))}

              {activeTab === 'certificates' &&
                CERTIFICATES.map((cert) => (
                  <CertificateCard key={cert.id} item={cert} onOpenDetail={setModalItem} />
                ))}

              {activeTab === 'awards' && (
                <div className="mx-auto flex w-full max-w-md flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center">
                  <Trophy className="h-10 w-10 text-slate-400" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-800">
                    Belum Ada Penghargaan Ditambahkan
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Tambahkan data penghargaan di{' '}
                    <code className="rounded bg-slate-100 px-1 py-0.5 text-slate-700">
                      src/data/content.js
                    </code>{' '}
                    pada bagian <code className="rounded bg-slate-100 px-1 py-0.5">AWARDS</code>.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Detail / Certificate Modal */}
      {modalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setModalItem(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalItem(null)}
              aria-label="Tutup modal"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            {modalItem.kind === 'project' ? (
              <div>
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {modalItem.data.badge}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-slate-900">
                  {modalItem.data.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {modalItem.data.fullDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {modalItem.data.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(modalItem.data.liveUrl || modalItem.data.secondaryUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {modalItem.data.liveUrl && (
                      <a
                        href={modalItem.data.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Buka Situs Utama
                      </a>
                    )}
                    {modalItem.data.secondaryUrl && (
                      <a
                        href={modalItem.data.secondaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Domain Alternatif
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div>
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {modalItem.data.issuer} • {modalItem.data.type}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-slate-900 sm:text-2xl">
                  {modalItem.data.title}
                </h3>

                <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  <img
                    src={modalItem.data.image}
                    alt={modalItem.data.title}
                    className="max-h-[360px] w-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span>
                      Terbit: <strong className="text-slate-900">{modalItem.data.issuedDate}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Hash className="h-4 w-4 text-blue-600" />
                    <span>
                      Kode: <strong className="font-mono text-slate-900">{modalItem.data.credentialCode}</strong>
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-slate-600">{modalItem.data.description}</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </section>
  );
}
