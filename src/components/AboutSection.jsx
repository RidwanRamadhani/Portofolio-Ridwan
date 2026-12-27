import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Code2, X, ExternalLink, Download } from 'lucide-react';
import { PROFILE } from '../data/content';
import { RevealHeading, RevealLabel, RevealParagraph } from './TextReveal';

export default function AboutSection({ onViewProjects }) {
  const [imgError, setImgError] = useState(false);
  const [spideyImgError, setSpideyImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 45 });
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <section id="about" className="relative w-full pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealHeading
          as="h2"
          className="mb-12 text-center font-display text-3xl font-extrabold tracking-tight text-white sm:mb-16 sm:text-5xl"
        >
          About Me
        </RevealHeading>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Greeting + Name + View CV */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <RevealLabel as="p" className="text-xl font-bold text-blue-500 sm:text-2xl">
              Hi, I&apos;m
            </RevealLabel>
            <RevealHeading
              as="h3"
              delay={0.05}
              className="mt-1 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              {PROFILE.name}
            </RevealHeading>
            <RevealLabel as="p" delay={0.1} className="mt-2 text-sm font-medium text-slate-400">
              {PROFILE.age} tahun • {PROFILE.major}, {PROFILE.university}
            </RevealLabel>
            <div className="mt-6 flex justify-center lg:justify-start">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
              >
                <FileText className="h-4 w-4" />
                View CV
              </motion.button>
            </div>
          </div>

          {/* Center: Portrait with Spider-Man cursor-reveal mask overlay matching reference video */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:col-span-4"
          >
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onMouseMove={handleMouseMove}
              className={`group relative overflow-hidden ${
                imgError
                  ? 'h-[340px] w-[270px] rounded-2xl border border-white/10 bg-gradient-to-b from-slate-800/70 to-[#0b1220] shadow-2xl sm:h-[400px] sm:w-[310px]'
                  : 'aspect-[461/1024] h-[390px] bg-transparent sm:h-[440px]'
              }`}
            >
              {!imgError ? (
                <>
                  {/* Base Portrait */}
                  <img
                    src={PROFILE.profileImage}
                    alt={PROFILE.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full select-none object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
                  />

                  {/* Interactive Spider-Man Reveal Layer (red & web pattern clipped to portrait silhouette) */}
                  <div
                    className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      WebkitMaskImage: `radial-gradient(circle 95px at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)`,
                      maskImage: `radial-gradient(circle 95px at ${mousePos.x}% ${mousePos.y}%, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)`,
                    }}
                  >
                    {!spideyImgError ? (
                      <img
                        src="/assets/profile-ridwan-spidey.png"
                        alt={`${PROFILE.name} Spider-Man`}
                        onError={() => setSpideyImgError(true)}
                        className="h-full w-full select-none object-contain object-bottom"
                      />
                    ) : (
                      <div className="relative h-full w-full">
                        <img
                          src={PROFILE.profileImage}
                          alt=""
                          aria-hidden="true"
                          className="h-full w-full select-none object-contain object-bottom"
                          style={{
                            filter: 'contrast(1.3) brightness(0.95) saturate(1.4)',
                          }}
                        />
                        {/* Crimson & Spider-web overlay clipped strictly to portrait silhouette */}
                        <div
                          className="absolute inset-0"
                          style={{
                            WebkitMaskImage: `url(${PROFILE.profileImage})`,
                            maskImage: `url(${PROFILE.profileImage})`,
                            WebkitMaskSize: 'contain',
                            maskSize: 'contain',
                            WebkitMaskRepeat: 'no-repeat',
                            maskRepeat: 'no-repeat',
                            WebkitMaskPosition: 'bottom center',
                            maskPosition: 'bottom center',
                            background:
                              'radial-gradient(circle at 50% 35%, rgba(220, 38, 38, 0.65), rgba(153, 27, 27, 0.58) 55%, rgba(30, 58, 138, 0.65) 100%)',
                            mixBlendMode: 'multiply',
                          }}
                        />
                        <div
                          className="absolute inset-0 opacity-75"
                          style={{
                            WebkitMaskImage: `url(${PROFILE.profileImage})`,
                            maskImage: `url(${PROFILE.profileImage})`,
                            WebkitMaskSize: 'contain',
                            maskSize: 'contain',
                            WebkitMaskRepeat: 'no-repeat',
                            maskRepeat: 'no-repeat',
                            WebkitMaskPosition: 'bottom center',
                            maskPosition: 'bottom center',
                            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%23090d16' stroke-width='1.2' stroke-opacity='0.65'%3E%3Ccircle cx='32' cy='32' r='10'/%3E%3Ccircle cx='32' cy='32' r='22'/%3E%3Ccircle cx='32' cy='32' r='34'/%3E%3Cpath d='M32 0V64M0 32H64M9 9L55 55M55 9L9 55'/%3E%3C/g%3E%3C/svg%3E")`,
                            backgroundSize: '56px 56px',
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Subtle Spider-Man Cursor Ring */}
                  <div
                    className="pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-red-500/45 shadow-[0_0_24px_rgba(220,38,38,0.3)] transition-opacity duration-200"
                    style={{
                      left: `${mousePos.x}%`,
                      top: `${mousePos.y}%`,
                      opacity: isHovered ? 1 : 0,
                    }}
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-slate-800/80 to-slate-950 p-6 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border border-blue-500/30 bg-blue-600/15 font-display text-3xl font-extrabold text-blue-400">
                    RR
                  </div>
                  <p className="mt-4 text-sm font-semibold text-white">{PROFILE.name}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    TODO: Tambahkan foto ke public/assets/profile-ridwan.png
                  </p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080c14] via-[#080c14]/70 to-transparent" />
            </div>
          </motion.div>

          {/* Right: Bio + View Projects */}
          <div className="text-center lg:col-span-4 lg:text-left">
            <RevealParagraph className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.bio}
            </RevealParagraph>
            <div className="mt-6 flex justify-center lg:justify-start">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onViewProjects}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
              >
                <Code2 className="h-4 w-4" />
                View Projects
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* CV Modal with embedded PDF preview + Download */}
      {cvModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="relative flex h-[88vh] w-full max-w-4xl flex-col rounded-2xl border border-white/10 bg-[#0f1623] p-5 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3 pr-10">
              <div>
                <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                  Curriculum Vitae — {PROFILE.name}
                </h4>
                <p className="text-xs text-slate-400">
                  {PROFILE.major} • {PROFILE.university}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.cvUrl}
                  download="CV-Ridwan-Ramadhani.pdf"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-500"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Tab Baru
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCvModalOpen(false)}
              aria-label="Tutup modal CV"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mt-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
              <iframe
                src={PROFILE.cvUrl}
                title={`CV ${PROFILE.name}`}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
