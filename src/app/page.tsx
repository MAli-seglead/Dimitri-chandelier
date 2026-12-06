'use client';

import React, { useState } from 'react';
import { CatalogueItem, Language, SHOWROOM_CONFIG } from '@/data/catalogue';
import AtelierNavbar from '@/components/layout/AtelierNavbar';
import AtelierFooter from '@/components/layout/AtelierFooter';
import HeroAtelier from '@/components/sections/HeroAtelier';
import CinematicScrollShowcase from '@/components/CinematicScrollShowcase';
import CollectionGallery from '@/components/sections/CollectionGallery';
import CraftsmanshipSection from '@/components/sections/CraftsmanshipSection';
import ProvenanceSection from '@/components/sections/ProvenanceSection';
import ShowroomMap from '@/components/ShowroomMap';
import DossierModal from '@/components/DossierModal';
import ConciergeWidget from '@/components/ConciergeWidget';

export default function HomePage() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedItem, setSelectedItem] = useState<CatalogueItem | null>(null);
  const [customModalSubject, setCustomModalSubject] = useState<string | undefined>(undefined);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isRtl = lang === 'ar';

  const openItemDossier = (item: CatalogueItem) => {
    setSelectedItem(item);
    setCustomModalSubject(undefined);
    setIsModalOpen(true);
  };

  const openGeneralModal = (subject: string) => {
    setSelectedItem(null);
    setCustomModalSubject(subject);
    setIsModalOpen(true);
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`min-h-screen bg-[#110F0D] text-[#F5EFE6] overflow-x-clip ${
        isRtl ? 'font-arabic' : 'font-sans'
      }`}
    >
      <AtelierNavbar
        lang={lang}
        setLang={setLang}
        onBookViewing={() => openGeneralModal('Private Chelsea Gallery Viewing')}
      />

      <main>
        <HeroAtelier
          lang={lang}
          onCommissionClick={() => openGeneralModal('Bespoke Commission / Restoration')}
        />

        <div id="atelier-film" className="scroll-mt-20">
          <CinematicScrollShowcase
            lang={lang}
            videoSrc="/videos/ai-chandelier.mp4"
            fallbackPoster={SHOWROOM_CONFIG.macroQuartzImage}
            onCommissionClick={() => openGeneralModal('Bespoke Chandelier Commission')}
          />
        </div>

        <CollectionGallery lang={lang} onSelectItem={openItemDossier} />

        <CraftsmanshipSection lang={lang} onEnquire={openGeneralModal} />

        <ProvenanceSection lang={lang} onEnquire={openGeneralModal} />

        <ShowroomMap
          lang={lang}
          onBookViewing={() => openGeneralModal('Private Chelsea Gallery Viewing')}
        />
      </main>

      <AtelierFooter lang={lang} />

      <DossierModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={selectedItem}
        customSubject={customModalSubject}
        lang={lang}
      />

      <ConciergeWidget lang={lang} />
    </div>
  );
}
