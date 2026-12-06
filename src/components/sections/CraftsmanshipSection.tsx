'use client';

import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Language } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface CraftsmanshipSectionProps {
  lang: Language;
  onEnquire: (subject: string) => void;
}

export default function CraftsmanshipSection({
  lang,
  onEnquire,
}: CraftsmanshipSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="services"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-32 bg-[#15120F] border-b border-[#26201A]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-14 space-y-2.5">
          <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A972]">
            <span className="w-7 h-px bg-[#C8A972]" />
            <span>{t.services.eyebrow}</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F7F2E9] leading-[1.06]">
            {t.services.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.services.items.map((srv, idx) => (
            <div
              key={idx}
              className="bg-[#110F0D] border border-[#28221B] hover:border-[#C8A972]/50 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors"
            >
              <div className="space-y-3">
                <span className="font-serif italic text-2xl text-[#C8A972] block">
                  0{idx + 1}
                </span>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
                  {srv.subtitle}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5EFE6] leading-snug">
                  {srv.title}
                </h3>
                <p className="text-sm leading-[1.8] text-[#A89F92] font-light">
                  {srv.description}
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => onEnquire(srv.title)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#C8A972]/55 hover:bg-[#C8A972] text-[#E5CBA0] hover:text-[#110F0D] px-5 py-3 text-[10px] uppercase tracking-[0.22em] transition cursor-pointer"
                >
                  <span>{srv.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trade & Interior Designers */}
        <div className="mt-12 sm:mt-16 border border-[#C8A972]/25 bg-[#110F0D] p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3.5">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A972] block">
              {t.trade.eyebrow}
            </span>
            <h3 className="font-serif text-2xl sm:text-4xl text-[#F7F2E9] leading-snug">
              {t.trade.title}
            </h3>
            <p className="text-sm leading-[1.8] text-[#ACA295] max-w-2xl font-light">
              {t.trade.description}
            </p>
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-t border-[#26201A]">
              {[t.trade.bullet1, t.trade.bullet2, t.trade.bullet3].map((b, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[#C9BFA9]">
                  <Check className="w-3.5 h-3.5 text-[#C8A972] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 lg:text-end">
            <button
              type="button"
              onClick={() => onEnquire('Interior Designer / Trade Partnership')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] font-semibold px-7 py-4 text-[11px] uppercase tracking-[0.22em] transition cursor-pointer"
            >
              <span>{t.trade.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
