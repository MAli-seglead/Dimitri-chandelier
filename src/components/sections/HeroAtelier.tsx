'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';
import { SmartImage } from '@/components/SmartMedia';

interface HeroAtelierProps {
  lang: Language;
  onCommissionClick: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function HeroAtelier({
  lang,
  onCommissionClick,
}: HeroAtelierProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section className="relative min-h-[92svh] sm:min-h-screen flex items-end sm:items-center border-b border-[#26201A] overflow-hidden bg-[#0E0C0A]">
      {/* Full-Bleed Showroom Backdrop */}
      <div className="absolute inset-0">
        <SmartImage
          src={SHOWROOM_CONFIG.showroomInteriorImage}
          alt="Dimitri Stefanov Chandeliers showroom on King's Road, Chelsea"
          className="w-full h-full object-cover object-center opacity-55 sm:opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-[#0E0C0A]/65 to-[#0E0C0A]/45 sm:bg-gradient-to-r sm:from-[#0E0C0A]/92 sm:via-[#0E0C0A]/65 sm:to-[#0E0C0A]/25" />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-12 sm:py-28">
        <div className="max-w-2xl space-y-5 sm:space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] sm:tracking-[0.34em] text-[#D4B883]"
          >
            <span className="w-7 sm:w-10 h-px bg-[#C8A972]/80" />
            <span>{t.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EASE_OUT }}
            className="font-serif text-[2.35rem] sm:text-6xl xl:text-[4.5rem] leading-[1.04] tracking-[-0.01em] font-normal text-[#F7F2E9]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.blockquote
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_OUT }}
            className="font-serif italic text-base sm:text-xl text-[#E5CBA0]/95 max-w-lg"
          >
            {t.hero.quote}
          </motion.blockquote>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE_OUT }}
            className="text-sm sm:text-base leading-[1.75] text-[#C8BEB0] max-w-lg font-light"
          >
            {t.hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: EASE_OUT }}
            className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-6 pt-2"
          >
            <a
              href="#atelier-film"
              className="inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-full bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] font-semibold px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] transition-colors"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onCommissionClick}
              className="inline-flex items-center justify-center sm:justify-start gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E5CBA0] hover:text-[#F7F2E9] py-2.5 sm:py-2 transition-colors cursor-pointer"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.42 }}
            className="pt-5 border-t border-[#C8A972]/20 flex flex-wrap gap-x-8 gap-y-3 text-xs"
          >
            <div>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-[#9E9487]">
                {t.hero.pedigreeStat1Label}
              </span>
              <span className="font-serif italic text-base text-[#E5CBA0]">
                {t.hero.pedigreeStat1Value}
              </span>
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-[#9E9487]">
                {t.hero.pedigreeStat2Label}
              </span>
              <span className="font-serif italic text-base text-[#F5EFE6]">
                {t.hero.pedigreeStat2Value}
              </span>
            </div>
            <div>
              <span className="block text-[9px] uppercase tracking-[0.26em] text-[#9E9487]">
                517 King’s Road
              </span>
              <span className="font-serif italic text-base text-[#F5EFE6]">
                Chelsea, London
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
