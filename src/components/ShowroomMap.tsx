'use client';

import React from 'react';
import { MapPin, Clock, Phone, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';
import { SmartImage } from '@/components/SmartMedia';

interface ShowroomVisitSectionProps {
  lang: Language;
  onBookViewing: () => void;
}

export default function ShowroomMap({
  lang,
  onBookViewing,
}: ShowroomVisitSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="visit"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-32 bg-[#14110E] border-b border-[#26201A]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-10 sm:mb-14 space-y-2.5">
          <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A972]">
            <span className="w-7 h-px bg-[#C8A972]" />
            <span>{t.visit.eyebrow}</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F7F2E9] leading-[1.06]">
            {t.visit.title}
          </h2>
          <p className="text-sm sm:text-base leading-[1.8] text-[#A89F92] font-light">
            {t.visit.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-stretch">
          {/* Left Column: Showroom Photo + Location Notes */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="p-2.5 border border-[#C8A972]/30 bg-[#110F0D]">
              <div className="aspect-[16/10] overflow-hidden bg-[#090807]">
                <SmartImage
                  src={SHOWROOM_CONFIG.showroomInteriorImage}
                  alt="517 King's Road, Chelsea, London SW10 0TX"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#C8A972]">
                <span>517 King’s Road · Chelsea</span>
                <span>London SW10 0TX</span>
              </div>
            </div>

            <div className="border border-[#28221B] bg-[#110F0D] p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-[#221D18] pb-3">
                <span className="text-[10px] uppercase tracking-[0.26em] text-[#C8A972]">
                  Chelsea Location Notes
                </span>
                <a
                  href="https://maps.google.com/?q=517+Kings+Road+London+SW10+0TX"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#E5CBA0] hover:text-[#F7F2E9] transition"
                >
                  <span>Open Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#A89F92]">
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-[#857A6C] mb-1">
                    District
                  </span>
                  <p className="text-[#F5EFE6]">King’s Road, West Chelsea (SW10)</p>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-[0.24em] text-[#857A6C] mb-1">
                    Appointments
                  </span>
                  <p className="text-[#F5EFE6]">Walk-ins & Private Viewings</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hours, Address & Direct Concierge (Aligned Bottom) */}
          <div className="lg:col-span-6 border border-[#28221B] bg-[#110F0D] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#221D18]">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.visit.addressLabel}</span>
                </div>
                <p className="font-serif text-lg text-[#F5EFE6]">
                  517 King’s Road, Chelsea
                </p>
                <p className="text-xs text-[#9E9487]">London SW10 0TX, United Kingdom</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.visit.hoursLabel}</span>
                </div>
                <p className="font-serif text-lg text-[#F5EFE6]">
                  {t.visit.hoursValue}
                </p>
                <p className="text-xs text-[#9E9487]">{t.visit.hoursNote}</p>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#C8A972] block">
                {t.visit.directContactLabel}
              </span>
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-5 text-xs text-[#D8CFC2]">
                <a
                  href={`tel:${SHOWROOM_CONFIG.landlineTel}`}
                  className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C8A972]" />
                  <span>{SHOWROOM_CONFIG.landlineDisplay}</span>
                </a>
                <a
                  href={`https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C8A972]" />
                  <span>{SHOWROOM_CONFIG.whatsappDisplay}</span>
                </a>
                <a
                  href={`mailto:${SHOWROOM_CONFIG.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C8A972]" />
                  <span>{SHOWROOM_CONFIG.email}</span>
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookViewing}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] font-semibold px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] transition cursor-pointer"
              >
                <span>{t.nav.bookViewing}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
