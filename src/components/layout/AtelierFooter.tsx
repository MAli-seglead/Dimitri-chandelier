'use client';

import React from 'react';
import { Phone, MessageCircle, Mail, ShieldCheck } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface AtelierFooterProps {
  lang: Language;
}

export default function AtelierFooter({ lang }: AtelierFooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-[#0B0908] pt-14 sm:pt-20 pb-12 sm:pb-14 border-t border-[#26201A]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 pb-12 sm:pb-16 border-b border-[#221D18] items-center">
          <div className="lg:col-span-5 space-y-2.5">
            <span className="font-serif text-xl sm:text-3xl tracking-[0.08em] text-[#F5EFE6] block">
              DIMITRI STEFANOV
            </span>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C8A972]">
              517 King’s Road · Chelsea, London SW10 0TX
            </p>
            <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-3 sm:gap-6 text-xs text-[#C9BFA9]">
              <a
                href={`tel:${SHOWROOM_CONFIG.landlineTel}`}
                className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.landlineDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.whatsappDisplay}</span>
              </a>
              <a
                href={`mailto:${SHOWROOM_CONFIG.email}`}
                className="inline-flex items-center gap-2 hover:text-[#E5CBA0] transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#C8A972] shrink-0" />
                <span>{SHOWROOM_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#28221B] bg-[#12100E] p-5 sm:p-8 flex items-start gap-3.5 sm:gap-4">
            <ShieldCheck className="w-5 h-5 text-[#C8A972] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A972]">
                {t.visit.exportTitle}
              </p>
              <p className="text-xs leading-[1.8] text-[#A89F92] font-light">
                {t.visit.exportText}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 sm:pt-10 flex flex-col sm:flex-row items-start sm:items-baseline justify-between gap-3">
          <span className="font-serif text-2xl sm:text-4xl lg:text-5xl tracking-[0.06em] text-[#F5EFE6]/12 select-none">
            CHELSEA · LONDON · SW10
          </span>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#6E6459]">
            © {new Date().getFullYear()} Dimitri Stefanov Chandeliers. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
