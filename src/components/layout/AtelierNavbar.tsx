'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Language } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface AtelierNavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  onBookViewing: () => void;
}

const NAV_LINKS: Record<Language, { label: string; href: string }[]> = {
  en: [
    { label: 'Film', href: '#atelier-film' },
    { label: 'Collection', href: '#collection' },
    { label: 'Craftsmanship', href: '#services' },
    { label: 'Provenance', href: '#provenance' },
    { label: 'Showroom', href: '#visit' },
  ],
  ar: [
    { label: 'الفيلم', href: '#atelier-film' },
    { label: 'المقتنيات', href: '#collection' },
    { label: 'الحرفية', href: '#services' },
    { label: 'الإرث', href: '#provenance' },
    { label: 'المعرض', href: '#visit' },
  ],
  tr: [
    { label: 'Film', href: '#atelier-film' },
    { label: 'Koleksiyon', href: '#collection' },
    { label: 'Ustalık', href: '#services' },
    { label: 'Miras', href: '#provenance' },
    { label: 'Showroom', href: '#visit' },
  ],
};

export default function AtelierNavbar({
  lang,
  setLang,
  onBookViewing,
}: AtelierNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';
  const links = NAV_LINKS[lang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* =====================================================================
          DESKTOP / TABLET NAV (md+): Clean contained glassy pill on scroll
          ===================================================================== */}
      <div className="hidden md:flex fixed top-0 inset-x-0 z-40 justify-center pointer-events-none px-4 lg:px-6 pt-4">
        <nav
          className={`pointer-events-auto overflow-hidden flex items-center justify-between gap-3 xl:gap-6 rounded-full backdrop-blur-2xl border transition-all duration-500 ease-out ${
            scrolled
              ? 'w-full max-w-[980px] h-12 px-4 lg:px-5 bg-[#120F0D]/90 border-[#E5CBA0]/40 shadow-[0_14px_40px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(255,255,255,0.14)]'
              : 'w-full max-w-[1320px] h-16 px-5 lg:px-7 bg-[#120F0D]/88 border-[#C8A972]/25 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          }`}
        >
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 shrink-0 group">
            <span
              className={`rounded-full border border-[#C8A972]/55 bg-[#191512] flex items-center justify-center font-serif text-[#E5CBA0] group-hover:bg-[#C8A972] group-hover:text-[#110F0D] transition-all duration-300 shrink-0 ${
                scrolled ? 'w-7 h-7 text-[10px]' : 'w-8 h-8 text-xs'
              }`}
            >
              DS
            </span>
            <span
              className={`font-serif tracking-[0.12em] lg:tracking-[0.14em] text-[#F7F2E9] group-hover:text-[#E5CBA0] whitespace-nowrap transition-all duration-300 ${
                scrolled ? 'text-xs lg:text-sm' : 'text-base lg:text-lg'
              }`}
            >
              DIMITRI STEFANOV
            </span>
          </a>

          {/* Core Navigation Links (Shown from lg / 1024px+ so medium widths never crowd) */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`uppercase tracking-[0.16em] xl:tracking-[0.2em] text-[#E6DEC8] hover:text-[#E5CBA0] whitespace-nowrap transition-all duration-300 ${
                  scrolled ? 'text-[9px] xl:text-[10px]' : 'text-[10px] xl:text-[11px]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Right Controls: Menu trigger on md-lg + Private Viewing CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-8 h-8 rounded-full border border-[#C8A972]/40 bg-[#191512] flex items-center justify-center text-[#E5CBA0] cursor-pointer"
            >
              <Menu className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onBookViewing}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#C8A972]/20 hover:bg-[#C8A972] border border-[#C8A972]/60 text-[#F3DCA9] hover:text-[#110F0D] uppercase tracking-[0.16em] xl:tracking-[0.18em] font-medium whitespace-nowrap transition-all duration-300 cursor-pointer ${
                scrolled ? 'px-3.5 py-1 text-[9px]' : 'px-4 py-1.5 text-[10px]'
              }`}
            >
              <span>{t.nav.bookViewing}</span>
              <ArrowUpRight className="w-3 h-3 shrink-0" />
            </button>
          </div>
        </nav>
      </div>

      {/* =====================================================================
          MOBILE NAV (< md): Clean fixed top bar + text-only drawer
          ===================================================================== */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 bg-[#120F0D]/92 backdrop-blur-xl border-b border-[#C8A972]/20">
        <div className="px-4 h-15 flex items-center justify-between gap-3">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-full border border-[#C8A972]/45 bg-[#1B1714] flex items-center justify-center font-serif text-xs text-[#E5CBA0]">
              DS
            </span>
            <span className="font-serif text-base tracking-[0.12em] text-[#F5EFE6] whitespace-nowrap">
              DIMITRI STEFANOV
            </span>
          </a>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#9E9487]">
              {(
                [
                  { code: 'en', label: 'EN' },
                  { code: 'ar', label: 'عربي' },
                  { code: 'tr', label: 'TR' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`px-1.5 py-0.5 rounded transition cursor-pointer ${
                    lang === opt.code
                      ? 'bg-[#C8A972] text-[#110F0D] font-semibold'
                      : 'text-[#9E9487] hover:text-[#F5EFE6]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="w-9 h-9 rounded-full border border-[#C8A972]/35 bg-[#1B1714]/80 flex items-center justify-center text-[#E5CBA0] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* NAVIGATION DRAWER (Text-only on mobile, no images) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            dir={isRtl ? 'rtl' : 'ltr'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#110F0D]/96 backdrop-blur-2xl p-6 flex flex-col justify-between"
          >
            <div className="max-w-3xl w-full mx-auto">
              <div className="flex items-center justify-between pb-5 border-b border-[#29231D]">
                <span className="font-serif text-lg tracking-[0.14em] text-[#F5EFE6]">
                  DIMITRI STEFANOV
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-[#342C24] flex items-center justify-center text-[#F5EFE6] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-6 flex flex-col divide-y divide-[#221D18]">
                {links.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 font-serif text-2xl text-[#F5EFE6] hover:text-[#E5CBA0] transition"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="max-w-3xl w-full mx-auto">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookViewing();
                }}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] font-semibold py-3.5 text-xs uppercase tracking-[0.22em] transition cursor-pointer"
              >
                <span>{t.nav.bookViewing}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
