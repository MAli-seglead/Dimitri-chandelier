'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { CatalogueItem, Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import { SmartImage } from './SmartMedia';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

interface CatalogueTiltCardProps {
  item: CatalogueItem;
  lang: Language;
  requestLabel: string;
  onSelect: (item: CatalogueItem) => void;
  index: number;
}

export function CatalogueTiltCard({
  item,
  lang,
  requestLabel,
  onSelect,
  index,
}: CatalogueTiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springX = useSpring(mouseX, { stiffness: 220, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 28 });

  const rotateX = useTransform(springY, [0, 1], [4, -4]);
  const rotateY = useTransform(springX, [0, 1], [-4, 4]);

  const glareX = useTransform(springX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(springY, [0, 1], ['0%', '100%']);
  const specularSheen = useMotionTemplate`radial-gradient(380px circle at ${glareX} ${glareY}, rgba(200, 169, 114, 0.16), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(item)}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative bg-[#15120F] border border-[#28221B] hover:border-[#C8A972]/60 transition-colors duration-500 cursor-pointer flex flex-col justify-between h-full"
      >
        <motion.div
          style={{ background: specularSheen }}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        <div>
          {/* Top Catalogue Ledger Header */}
          <div className="px-5 py-3.5 border-b border-[#241E18] flex items-center justify-between text-[10px] uppercase tracking-[0.26em]">
            <span className="font-serif italic text-sm tracking-normal text-[#C8A972]">
              Plate {ROMAN_NUMERALS[index] || index + 1}
            </span>
            <span className="text-[#9E9487]">{item.badge[lang]}</span>
          </div>

          {/* Uniform 4:5 Exhibition Stage */}
          <div
            className={`relative aspect-[4/5] w-full flex items-center justify-center p-8 overflow-hidden ${
              item.photoBg === 'dark'
                ? 'bg-[#090807]'
                : 'bg-[radial-gradient(circle_at_center,#EBE5DA_0%,#C9BFA9_100%)]'
            }`}
          >
            <SmartImage
              src={item.image}
              fallbackSrcs={item.fallbackImages}
              alt={item.title[lang]}
              className={`max-h-full max-w-full object-contain group-hover:scale-106 transition-transform duration-700 ease-out ${
                item.photoBg === 'light' ? 'mix-blend-multiply' : ''
              }`}
            />

            {/* Slide-Up Dossier & WhatsApp Action Bar */}
            <div className="absolute inset-x-0 bottom-0 z-30 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out bg-[#12100E]/95 backdrop-blur-md border-t border-[#C8A972]/40 px-5 py-3.5 flex items-center justify-between gap-3">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5CBA0] font-medium">
                {requestLabel}
              </span>
              <a
                href={`https://wa.me/${SHOWROOM_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Dimitri, I am interested in: ${item.title.en}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 bg-[#C8A972] hover:bg-[#DFC28C] text-[#110F0D] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold transition"
              >
                <MessageCircle className="w-3 h-3" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Museum Placard Copy */}
          <div className="p-6 space-y-2 border-t border-[#241E18]">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#C8A972]">
              {item.periodAndStyle[lang]}
            </p>
            <h3 className="font-serif text-2xl text-[#F5EFE6] leading-snug group-hover:text-[#E5CBA0] transition-colors">
              {item.title[lang]}
            </h3>
            <p className="text-xs text-[#8E8273] pt-1">{item.dimensions}</p>
          </div>
        </div>

        {/* Bottom Subtle Inspect Bar */}
        <div className="px-6 py-3.5 border-t border-[#201B16] flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#9E9487] group-hover:text-[#E5CBA0] transition-colors">
          <span>SW10 Archive Dossier</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A972] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </motion.div>
    </motion.article>
  );
}

interface ServiceCardItem {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
}

interface AnimatedServiceCardsProps {
  items: ServiceCardItem[];
  onEnquire: (subject: string) => void;
}

const SERVICE_BACKGROUNDS = [
  '/images/chandelier-rock-crystal.jpg',
  '/images/dimitri-stefanov-chandelier-shop-inside-2.jpg',
  '/images/dimitri-stefanov-chandeliers-Annabels-in-situ.jpg',
];

export function AnimatedServiceCards({ items, onEnquire }: AnimatedServiceCardsProps) {
  const [activeIdx, setActiveIdx] = React.useState<number>(0);

  return (
    <div className="flex flex-col lg:flex-row border border-[#2C251E] divide-y lg:divide-y-0 lg:divide-x divide-[#2C251E] lg:h-[450px]">
      {items.map((srv, idx) => {
        const isActive = activeIdx === idx;
        return (
          <motion.div
            key={idx}
            layout
            onMouseEnter={() => setActiveIdx(idx)}
            onClick={() => setActiveIdx(idx)}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`group relative overflow-hidden cursor-pointer flex flex-col justify-between p-8 sm:p-10 transition-colors ${
              isActive ? 'lg:flex-[2]' : 'lg:flex-1'
            }`}
          >
            <img
              src={SERVICE_BACKGROUNDS[idx]}
              alt={srv.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
                isActive ? 'scale-105 opacity-35' : 'scale-100 opacity-12 grayscale'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0C0A] via-[#12100E]/85 to-[#12100E]/70" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-serif italic text-4xl text-[#C8A972]">
                0{idx + 1}
              </span>
              <span
                className={`w-9 h-9 border flex items-center justify-center transition-colors ${
                  isActive
                    ? 'bg-[#C8A972] border-[#C8A972] text-[#110F0D]'
                    : 'border-[#3A3229] text-[#9E9487]'
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 space-y-3 pt-10">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A972]">
                {srv.subtitle}
              </p>
              <h3 className="font-serif text-3xl text-[#F5EFE6] leading-snug">
                {srv.title}
              </h3>
              <p
                className={`text-sm text-[#B8AEA0] leading-relaxed transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'lg:line-clamp-2 opacity-70'
                }`}
              >
                {srv.description}
              </p>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onEnquire(srv.title);
                  }}
                  className="inline-flex items-center gap-2 border border-[#C8A972]/60 bg-[#12100E]/70 hover:bg-[#C8A972] text-[#E5CBA0] hover:text-[#110F0D] px-5 py-2.5 text-[10px] uppercase tracking-[0.22em] transition cursor-pointer"
                >
                  <span>{srv.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
