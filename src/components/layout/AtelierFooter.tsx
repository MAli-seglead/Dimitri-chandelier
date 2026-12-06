'use client';

import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface AtelierFooterProps {
  lang: Language;
  onEnquire?: (subject: string) => void;
}

export default function AtelierFooter({
  lang,
  onEnquire,
}: AtelierFooterProps) {
  const t = TRANSLATIONS[lang];
  const nav = t.nav as Record<string, string | undefined>;
  const [year, setYear] = React.useState(2026);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const handleEnquire = () => {
    if (onEnquire) {
      onEnquire('Atelier Consultation / Bespoke Enquiry');
      return;
    }
    const visitEl = document.getElementById('visit');
    if (visitEl) {
      visitEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0B0908] pt-14 sm:pt-20 pb-12 sm:pb-14 border-t border-[#26201A]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C8A972] block">
              Dimitri Stefanov · London Atelier
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#F7F2E9] leading-snug">
              Bespoke Chandeliers, Rock Crystal &amp; Period Restoration
            </h2>
            <p className="text-xs sm:text-sm leading-[1.75] text-[#9E9487] max-w-md font-light">
              Private consultations, architectural drawings, and worldwide installation enquiries
              handled directly by the atelier.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={handleEnquire}
                className="inline-flex items-center gap-2 border border-[#C8A972]/60 hover:border-[#C8A972] hover:bg-[#C8A972] text-[#E5CBA0] hover:text-[#110F0D] px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] font-medium transition cursor-pointer"
              >
                <span>{nav.bookViewing ?? 'Book Viewing'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A972] block">
              Showroom &amp; Contact
            </span>
            <div className="space-y-2.5 text-xs text-[#C8BEB0]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#C8A972] shrink-0 mt-0.5" />
                <span>517 King’s Road, Chelsea, London SW10 0TX</span>
              </div>
              <a
                href={`tel:${SHOWROOM_CONFIG.landlineTel}`}
                className="flex items-center gap-2.5 hover:text-[#E5CBA0] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.landlineDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#E5CBA0] transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${SHOWROOM_CONFIG.email}`}
                className="flex items-center gap-2.5 hover:text-[#E5CBA0] transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C8A972] block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs text-[#9E9487]">
              <li>
                <a href="#catalogue" className="hover:text-[#F5EFE6] transition">
                  {nav.collection ?? nav.catalogue ?? 'Collection'}
                </a>
              </li>
              <li>
                <a href="#provenance" className="hover:text-[#F5EFE6] transition">
                  {nav.provenance ?? 'Provenance'}
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#F5EFE6] transition">
                  {nav.visit ?? 'Visit'}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1E1915] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6459]">
            Chelsea · London · Worldwide
          </span>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#6E6459]">
            &copy; {year} Dimitri Stefanov Chandeliers. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
