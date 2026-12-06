'use client';

import React, { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { Language } from '@/data/catalogue';

interface AtelierConciergeProps {
  lang?: Language;
  isOpen?: boolean;
  onClose?: () => void;
  initialSubject?: string;
}

export default function AtelierConcierge({
  lang,
  isOpen: controlledOpen,
  onClose,
  initialSubject = '',
}: AtelierConciergeProps) {
  void lang;
  const [internalOpen, setInternalOpen] = useState(false);
  const [message, setMessage] = useState('');
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const toggleOpen = () => {
    if (open && onClose) {
      onClose();
    } else if (controlledOpen === undefined) {
      setInternalOpen((prev) => !prev);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={toggleOpen}
        aria-label="Open Atelier Concierge chat"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C8A972]/60 bg-[#14110E]/95 hover:bg-[#C8A972] text-[#E5CBA0] hover:text-[#110F0D] px-3 py-2 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-medium shadow-lg backdrop-blur-sm transition cursor-pointer"
      >
        <MessageSquare className="w-3.5 h-3.5 shrink-0" />
        <span className="hidden sm:inline">Concierge</span>
      </button>

      {open && (
        <div className="fixed bottom-16 right-4 sm:bottom-20 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm border border-[#2C251E] bg-[#14110E] text-[#F5EFE6] shadow-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#26201A] pb-3">
            <div>
              <span className="block text-[9px] uppercase tracking-[0.25em] text-[#C8A972]">
                London Atelier
              </span>
              <h3 className="font-serif text-lg text-[#F7F2E9]">
                Atelier Concierge
              </h3>
            </div>
            <button
              type="button"
              onClick={toggleOpen}
              aria-label="Close Atelier Concierge"
              className="p-1 text-[#9E9487] hover:text-[#F5EFE6] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {initialSubject && (
            <p className="text-xs text-[#C8A972]">
              Subject: {initialSubject}
            </p>
          )}

          <p className="text-xs leading-relaxed text-[#ACA295]">
            Ask about bespoke chandelier sizing, rock crystal restoration, or private viewings in Chelsea.
          </p>

          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your enquiry..."
            className="w-full bg-[#0D0B09] border border-[#2C251E] focus:border-[#C8A972] outline-none p-2.5 text-xs text-[#F5EFE6] placeholder:text-[#6E6459]"
          />

          <button
            type="button"
            onClick={() => setMessage('')}
            className="w-full bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] font-semibold py-2.5 text-[10px] uppercase tracking-[0.22em] transition cursor-pointer"
          >
            Send Enquiry
          </button>
        </div>
      )}
    </>
  );
}
