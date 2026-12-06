'use client';

import React from 'react';
import { MapPin, Clock, Phone, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface ShowroomMapProps {
  lang: Language;
  onBookViewing?: () => void;
}

export default function ShowroomMap({
  lang,
  onBookViewing,
}: ShowroomMapProps) {
  const t = TRANSLATIONS[lang];
  const visit = t.visit as Record<string, string | undefined>;

  return (
    <div className="border border-[#28221B] bg-[#110F0D] p-6 sm:p-8 lg:p-10 space-y-6 sm:space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-[#221D18]">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{visit.addressLabel ?? 'Showroom Address'}</span>
          </div>
          <p className="font-serif text-lg text-[#F5EFE6]">
            517 King’s Road, Chelsea
          </p>
          <p className="text-xs text-[#9E9487]">London SW10 0TX, United Kingdom</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
            <Clock className="w-3.5 h-3.5 shrink-0" />
            <span>{visit.hoursLabel ?? 'Opening Hours'}</span>
          </div>
          <p className="font-serif text-lg text-[#F5EFE6]">
            {visit.hoursValue ?? 'Open Daily · By Appointment'}
          </p>
          <p className="text-xs text-[#9E9487]">
            {visit.hoursNote ?? 'Private architectural consultations available'}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <span className="text-[10px] uppercase tracking-[0.24em] text-[#C8A972] block">
          {visit.directContactLabel ?? 'Direct Concierge'}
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

      {onBookViewing && (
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
      )}
    </div>
  );
}
