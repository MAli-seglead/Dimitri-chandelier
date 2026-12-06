'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Send, Sparkles } from 'lucide-react';
import { Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';

interface ConciergeWidgetProps {
  lang: Language;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

export default function ConciergeWidget({ lang }: ConciergeWidgetProps) {
  const t = TRANSLATIONS[lang].concierge;
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const activeMessages: ChatMessage[] =
    messages.length === 0 ? [{ role: 'assistant', text: t.welcome }] : messages;

  const sendMessage = async (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || loading) return;

    const updated: ChatMessage[] = [...activeMessages, { role: 'user', text: trimmed }];
    setMessages(updated);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, lang }),
      });
      const data = await res.json();
      setMessages([...updated, { role: 'assistant', text: data.reply }]);
    } catch {
      setMessages([
        ...updated,
        {
          role: 'assistant',
          text: 'Direct Atelier WhatsApp: +44 7713 285 936.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="panel"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="w-[340px] sm:w-[380px] rounded-2xl bg-[#161310]/95 backdrop-blur-xl text-[#F2ECE1] border border-[#C8A972]/35 shadow-[0_25px_70px_rgba(0,0,0,0.8)] overflow-hidden"
          >
            <div className="p-5 bg-[#1D1915] border-b border-[#2C2620] flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C8A972]">
                  <Sparkles className="w-3 h-3" />
                  <span>{t.badge}</span>
                </span>
                <h4 className="font-serif text-xl text-[#F2ECE1] mt-0.5">{t.title}</h4>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                className="text-[#968C7F] hover:text-[#F2ECE1] p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
              {activeMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`text-xs leading-relaxed p-3.5 rounded-xl ${
                    msg.role === 'assistant'
                      ? 'bg-[#1F1B17] border border-[#2E2822] text-[#E6DFD3]'
                      : 'bg-[#C8A972] text-[#12100E] font-medium ms-6'
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {messages.length === 0 && (
                <div className="pt-1 space-y-1.5">
                  {t.quickPrompts.map((prompt, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="block w-full text-start text-xs px-3.5 py-2.5 rounded-lg bg-[#1B1714] border border-[#2C2620] hover:border-[#C8A972]/60 text-[#C9BFA9] transition cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {loading && <div className="text-xs text-[#C8A972] px-1 animate-pulse">•••</div>}
            </div>

            <div className="p-4 bg-[#1A1613] border-t border-[#2C2620] space-y-2.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex rounded-xl border border-[#332C25] bg-[#110F0D] overflow-hidden focus-within:border-[#C8A972]"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t.placeholder}
                  className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-[#F2ECE1] placeholder:text-[#786F64] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="bg-[#C8A972] hover:bg-[#DFC089] text-[#12100E] px-3.5 cursor-pointer transition"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <a
                href={`https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2 text-[11px] uppercase tracking-[0.16em] text-[#C8A972] hover:text-[#E5CBA0] transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t.whatsappHandoff}</span>
              </a>
            </div>
          </motion.div>
        ) : (
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-2.5 rounded-full bg-[#1A1714]/95 backdrop-blur-md hover:bg-[#231F1B] text-[#F2ECE1] border border-[#C8A972]/45 px-5 py-3.5 shadow-[0_14px_35px_rgba(0,0,0,0.65)] text-[11px] uppercase tracking-[0.2em] transition cursor-pointer"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A972] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C8A972]" />
            </span>
            <span>Atelier Concierge</span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
