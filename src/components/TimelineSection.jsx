import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Code2, PenTool, BarChart3 } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/content';
import { RevealHeading, RevealLabel, RevealParagraph } from './TextReveal';

const EXPERIENCE_ICONS = {
  Code2,
  PenTool,
  BarChart3,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: 'easeOut' },
  },
};

function TimelineItem({ index, title, subtitle, detail, period, logo, fallbackInitials, icon: Icon }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      whileHover={{ x: 3 }}
      transition={{ duration: 0.2 }}
      className="flex items-start gap-4"
    >
      {/* Numbered circle */}
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#11192b] text-xs font-bold text-slate-300">
        {index + 1}
      </div>

      {/* Content */}
      <div className="flex-1 pb-6 border-b border-white/5 last:border-b-0">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 ${
                logo && !logoError ? 'bg-white' : 'bg-slate-900'
              }`}
            >
              {logo && !logoError ? (
                <img
                  src={logo}
                  alt={title}
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain p-0.5"
                />
              ) : Icon ? (
                <Icon className="h-4 w-4 text-blue-400" />
              ) : (
                <span className="text-xs font-bold text-blue-400">{fallbackInitials}</span>
              )}
            </div>
            <div>
              <RevealHeading as="h4" className="font-display text-sm font-bold text-white sm:text-base">
                {title}
              </RevealHeading>
              <RevealLabel as="p" className="text-xs font-semibold text-slate-300 sm:text-sm">
                {subtitle}
              </RevealLabel>
            </div>
          </div>

          <RevealLabel className="rounded-full border border-white/10 bg-[#11192b] px-3 py-1 text-[11px] font-medium text-slate-300">
            {period}
          </RevealLabel>
        </div>

        <RevealParagraph className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
          {detail}
        </RevealParagraph>
      </div>
    </motion.div>
  );
}

export default function TimelineSection() {
  return (
    <section className="relative w-full py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:gap-14">
        {/* Education Column */}
        <div>
          <RevealHeading as="h3" className="mb-8 font-display text-2xl font-bold text-white">
            Education
          </RevealHeading>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 'some' }}
            className="space-y-6"
          >
            {EDUCATION.map((item, idx) => (
              <TimelineItem
                key={item.id}
                index={idx}
                title={item.institution}
                subtitle={item.program}
                detail={item.detail}
                period={item.period}
                logo={item.logo}
                fallbackInitials={item.fallbackInitials}
                icon={GraduationCap}
              />
            ))}
          </motion.div>
        </div>

        {/* Experience Column */}
        <div>
          <RevealHeading as="h3" className="mb-8 font-display text-2xl font-bold text-white">
            Experience
          </RevealHeading>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 'some' }}
            className="space-y-6"
          >
            {EXPERIENCE.map((item, idx) => (
              <TimelineItem
                key={item.id}
                index={idx}
                title={item.organization}
                subtitle={item.role}
                detail={item.detail}
                period={item.period}
                fallbackInitials={item.fallbackInitials}
                icon={EXPERIENCE_ICONS[item.iconName] || Briefcase}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
