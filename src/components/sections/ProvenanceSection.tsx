'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';
import { SmartImage } from '@/components/SmartMedia';

interface ProvenanceSectionProps {
  lang: Language;
  onEnquire: (subject: string) => void;
}

export default function ProvenanceSection({
  lang,
  onEnquire,
}: ProvenanceSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="provenance"
      className="scroll-mt-20 py-14 sm:py-24 lg:py-32 bg-[#110F0D] border-b border-[#26201A]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-28">
        {/* Spread 1: Annabel's Mayfair Installation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="p-2 sm:p-3 border border-[#C8A972]/30 bg-[#15120F]">
              <div className="aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-[#090807]">
                <SmartImage
                  src={SHOWROOM_CONFIG.annabelsInSituImage}
                  alt="Dimitri Stefanov installing a rock crystal chandelier at Annabel's, Berkeley Square, Mayfair"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2.5 px-0.5 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#C8A972]">
                <span>Annabel’s · Mayfair</span>
                <span>Berkeley Square, W1</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A972]">
              <span className="w-7 h-px bg-[#C8A972]" />
              <span>Landmark Provenance</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F7F2E9] leading-[1.06]">
              Trusted in London’s Most Iconic Private Rooms & Palaces Abroad
            </h2>

            <p className="text-sm sm:text-base leading-[1.75] text-[#ACA295] max-w-2xl font-light">
              From landmark Mayfair private members’ clubs such as Annabel’s on Berkeley Square to
              country estates, embassies, and royal residences across Europe, Turkey, and the
              Middle East, Dimitri personally oversees the engineering and white-glove installation
              of monumental chandeliers.
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onEnquire('Monumental Commission / On-Site Installation')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-[#C8A972] hover:bg-[#C8A972] text-[#E5CBA0] hover:text-[#110F0D] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium transition cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Spread 2: Philip Turner Lineage (Portrait Only) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-12 lg:gap-16 items-center pt-12 sm:pt-16 border-t border-[#221D18]">
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 order-2 lg:order-1">
            <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A972]">
              <span className="w-7 h-px bg-[#C8A972]" />
              <span>{t.heritage.eyebrow}</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F7F2E9] leading-[1.08]">
              {t.heritage.title}
            </h2>

            <p className="text-sm sm:text-base leading-[1.75] text-[#ACA295] font-light">
              {t.heritage.paragraph1}
            </p>
            <p className="text-sm sm:text-base leading-[1.75] text-[#ACA295] font-light">
              {t.heritage.paragraph2}
            </p>

            <div className="border-y border-[#2A241D] py-4">
              <span className="block text-[9px] uppercase tracking-[0.28em] text-[#C8A972] mb-1">
                {t.heritage.stylesLabel}
              </span>
              <p className="font-serif italic text-lg sm:text-xl text-[#E5CBA0]">
                {t.heritage.stylesValue}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="p-2.5 sm:p-3 border border-[#2C251E] bg-[#15120F]">
              <div className="aspect-[4/4.6] overflow-hidden bg-[#090807]">
                <SmartImage
                  src={SHOWROOM_CONFIG.portraitImage}
                  alt="Dimitri Stefanov"
                  className="w-full h-full object-cover object-[50%_12%] grayscale contrast-110"
                />
              </div>
              <p className="text-[9px] uppercase tracking-[0.24em] text-[#9E9487] pt-2.5 px-1">
                Dimitri Stefanov · Master Maker
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
