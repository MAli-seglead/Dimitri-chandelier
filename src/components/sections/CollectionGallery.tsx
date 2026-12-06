'use client';

import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATALOGUE_ITEMS,
  CatalogueItem,
  CategoryId,
  Language,
} from '@/data/catalogue';
import { TRANSLATIONS } from '@/data/translations';
import { SmartImage } from '@/components/SmartMedia';

interface CollectionGalleryProps {
  lang: Language;
  onSelectItem: (item: CatalogueItem) => void;
}

const FILTER_LABELS: Record<
  Language,
  { all: string; chandeliers: string; wall: string; lamps: string }
> = {
  en: {
    all: 'All Works',
    chandeliers: 'Chandeliers',
    wall: 'Wall Lights & Mirrors',
    lamps: 'Lamps & Lanterns',
  },
  ar: {
    all: 'جميع الأعمال',
    chandeliers: 'الثريات',
    wall: 'الإضاءة الجدارية والمرايا',
    lamps: 'المصابيح والفوانيس',
  },
  tr: {
    all: 'Tüm Eserler',
    chandeliers: 'Avizeler',
    wall: 'Aplikler & Aynalar',
    lamps: 'Abajurlar',
  },
};

export default function CollectionGallery({
  lang,
  onSelectItem,
}: CollectionGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const t = TRANSLATIONS[lang];
  const labels = FILTER_LABELS[lang];

  const filteredItems =
    activeCategory === 'all'
      ? CATALOGUE_ITEMS
      : CATALOGUE_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="collection"
      className="scroll-mt-20 py-16 sm:py-24 lg:py-32 border-b border-[#26201A] bg-[#12100E]"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-8 sm:pb-12 mb-10 sm:mb-14 border-b border-[#26201A]">
          <div className="max-w-2xl space-y-2.5">
            <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#C8A972]">
              <span className="w-7 h-px bg-[#C8A972]" />
              <span>{t.collection.eyebrow}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#F7F2E9] leading-[1.06]">
              {t.collection.title}
            </h2>
            <p className="text-sm sm:text-base leading-[1.8] text-[#A89F92] font-light">
              {t.collection.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: labels.all },
                { id: 'chandeliers', label: labels.chandeliers },
                { id: 'wall-mirrors-curiosities', label: labels.wall },
                { id: 'lamps-lanterns', label: labels.lamps },
              ] as const
            ).map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 sm:px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border transition cursor-pointer ${
                    active
                      ? 'bg-[#C8A972] text-[#110F0D] border-[#C8A972] font-semibold'
                      : 'bg-[#161310] text-[#A89F92] border-[#2C251E] hover:border-[#C8A972]/50 hover:text-[#F5EFE6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group bg-[#15120F] border border-[#28221B] hover:border-[#C8A972]/55 transition-colors cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div
                  className={`relative aspect-[4/5] w-full flex items-center justify-center p-6 sm:p-8 overflow-hidden ${
                    item.photoBg === 'dark'
                      ? 'bg-[#090807]'
                      : 'bg-[#E6E0D5]'
                  }`}
                >
                  <SmartImage
                    src={item.image}
                    fallbackSrcs={item.fallbackImages}
                    alt={item.title[lang]}
                    className={`max-h-full max-w-full object-contain group-hover:scale-103 transition-transform duration-500 ${
                      item.photoBg === 'light' ? 'mix-blend-multiply' : ''
                    }`}
                  />
                </div>

                <div className="p-5 sm:p-6 space-y-1.5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C8A972]">
                    {item.periodAndStyle[lang]}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#F5EFE6] leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs text-[#8E8273] pt-0.5">{item.dimensions}</p>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-4 border-t border-[#221D18] flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#C9BFA9] group-hover:text-[#E5CBA0] transition-colors">
                <span>{t.collection.requestDossier}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C8A972]" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
