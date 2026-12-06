'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { CatalogueItem, Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';
import { SmartImage } from './SmartMedia';

interface DossierModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: CatalogueItem | null;
  customSubject?: string;
  lang: Language;
}

export default function DossierModal({
  isOpen,
  onClose,
  item,
  customSubject,
  lang,
}: DossierModalProps) {
  const t = TRANSLATIONS[lang].modal;
  const isRtl = lang === 'ar';

  const [inquiryType, setInquiryType] = useState<'private' | 'trade' | 'commission'>('private');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  const subjectTitle = item ? item.title[lang] : customSubject || 'Private Gallery Appointment';
  const typeLabel = t.types[inquiryType];

  const buildMessage = () =>
    [
      `Dimitri Stefanov Chandeliers — 517 King’s Road`,
      `Enquiry: ${subjectTitle}`,
      `Type: ${typeLabel}`,
      name ? `Name: ${name}` : '',
      location ? `Location: ${location}` : '',
      email ? `Email: ${email}` : '',
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleEmail = () => {
    window.location.href = `mailto:${SHOWROOM_CONFIG.email}?subject=${encodeURIComponent(
      `${typeLabel}:${subjectTitle}`
    )}&body=${encodeURIComponent(buildMessage())}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="fixed inset-0 z-50 flex justify-end overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: isRtl ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRtl ? '-100%' : '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#161310] text-[#F2ECE1] border-s border-[#C8A972]/25 h-full overflow-y-auto p-7 sm:p-10 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#2B251F]">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#C8A972]">
                  {t.eyebrow}
                </span>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-full border border-[#2E2822] flex items-center justify-center text-[#A89F92] hover:text-[#F2ECE1] hover:border-[#C8A972] transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-6 space-y-4 border-b border-[#2B251F]">
                {item && (
                  <div
                    className={`w-full aspect-[16/10] rounded-xl flex items-center justify-center p-5 overflow-hidden border border-[#2B251F] ${
                      item.photoBg === 'dark'
                        ? 'bg-[#0B0A09]'
                        : 'bg-[radial-gradient(circle_at_center,#EBE5DA_0%,#C9BFA9_100%)]'
                    }`}
                  >
                    <SmartImage
                      src={item.image}
                      fallbackSrcs={item.fallbackImages}
                      alt={item.title[lang]}
                      className={`max-h-full max-w-full object-contain ${
                        item.photoBg === 'light' ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </div>
                )}

                {item && (
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#C8A972]">
                    {item.periodAndStyle[lang]}
                  </p>
                )}

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F2ECE1] leading-snug">
                  {subjectTitle}
                </h3>

                {item && (
                  <div className="space-y-2 text-xs sm:text-sm text-[#B5AA9C] leading-relaxed">
                    <p className="font-medium text-[#E5CBA0]">{item.dimensions}</p>
                    <p>{item.materials[lang]}</p>
                    <p className="italic text-[#968C7F]">{item.provenanceNote[lang]}</p>
                  </div>
                )}
              </div>

              <div className="py-6 space-y-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.22em] text-[#968C7F] mb-2.5">
                    {t.inquiryTypeLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['private', 'trade', 'commission'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setInquiryType(key)}
                        className={`py-2.5 px-2 text-[11px] rounded-lg border transition cursor-pointer ${
                          inquiryType === key
                            ? 'border-[#C8A972] bg-[#C8A972] text-[#12100E] font-semibold'
                            : 'border-[#2E2822] bg-[#1C1815] text-[#B5AA9C] hover:border-[#C8A972]/50'
                        }`}
                      >
                        {t.types[key]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full bg-[#1C1815] border border-[#2E2822] rounded-lg px-4 py-3 text-sm text-[#F2ECE1] placeholder:text-[#786F64] focus:outline-none focus:border-[#C8A972]"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.emailPlaceholder}
                    className="w-full bg-[#1C1815] border border-[#2E2822] rounded-lg px-4 py-3 text-sm text-[#F2ECE1] placeholder:text-[#786F64] focus:outline-none focus:border-[#C8A972]"
                  />
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.locationPlaceholder}
                    className="w-full bg-[#1C1815] border border-[#2E2822] rounded-lg px-4 py-3 text-sm text-[#F2ECE1] placeholder:text-[#786F64] focus:outline-none focus:border-[#C8A972]"
                  />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="w-full bg-[#1C1815] border border-[#2E2822] rounded-lg px-4 py-3 text-sm text-[#F2ECE1] placeholder:text-[#786F64] focus:outline-none focus:border-[#C8A972] resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#2B251F] space-y-3">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl bg-[#C8A972] hover:bg-[#DFC089] text-[#12100E] font-semibold text-xs uppercase tracking-[0.2em] py-4 px-6 transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.sendWhatsapp}</span>
              </button>
              <button
                type="button"
                onClick={handleEmail}
                className="w-full flex items-center justify-between rounded-xl border border-[#38312A] hover:border-[#C8A972] text-[#F2ECE1] text-xs uppercase tracking-[0.2em] py-3.5 px-6 transition cursor-pointer"
              >
                <span>{t.sendEmail}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8A972]" />
              </button>
              <p className="text-[11px] text-[#8E8273] pt-1">{t.vatNotice}</p>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
