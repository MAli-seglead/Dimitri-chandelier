export type Language = 'en' | 'ar' | 'tr';

export type CategoryId =
  | 'all'
  | 'chandeliers'
  | 'wall-mirrors-curiosities'
  | 'lamps-lanterns';

export interface LocalizedText {
  en: string;
  ar: string;
  tr: string;
}

export interface CatalogueItem {
  id: string;
  slug: string;
  photoBg: 'dark' | 'light';
  category: Exclude<CategoryId, 'all'>;
  image: string;
  fallbackImages?: string[];
  badge: LocalizedText;
  title: LocalizedText;
  periodAndStyle: LocalizedText;
  dimensions: string;
  materials: LocalizedText;
  provenanceNote: LocalizedText;
}

export const SHOWROOM_CONFIG = {
  brandName: 'Dimitri Stefanov',
  logoPath: '/images/DimitriStefanov-rock-chandeliers-logo-l.jpg',
  macroQuartzImage: '/images/chandelier-rock-crystal.jpg',
  annabelsInSituImage: '/images/dimitri-stefanov-chandeliers-Annabels-in-situ.jpg',
  showroomInteriorImage: '/images/dimitri-stefanov-chandelier-shop-inside-2.jpg',
  portraitImage: '/images/dimitri_old.jpg',
  addressLine1: '517 King’s Road',
  addressLine2: 'Chelsea, London SW10 0TX',
  email: 'dimitri@dimitristefanov.com',
  landlineDisplay: '+44 (0) 207 352 2171',
  landlineTel: '+442073522171',
  whatsappDisplay: '+44 (0) 7713 285 936',
  whatsappNumber: '447713285936',
  siteUrl: 'https://rockcrystalchandeliers.co.uk',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=517+Kings+Road+Chelsea+London+SW10+0TX',
  hours: {
    weekdays: 'Monday – Saturday: 10:00 – 18:00',
    sunday: 'Sunday: 11:00 – 17:00',
  },
};

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  {
    id: 'pair-rock-crystal-parakeet-sconces',
    slug: 'pair-carved-rock-crystal-parakeet-wall-sconces',
    photoBg: 'dark',
    category: 'wall-mirrors-curiosities',
    image: '/images/chandaliers_20150113__021_.jpg',
    badge: {
      en: 'Sculptural Pair',
      ar: 'زوج منحوت نادر',
      tr: 'Heykelsi Çift',
    },
    title: {
      en: 'Pair of Carved Rock Crystal Parakeet Wall Appliqués',
      ar: 'زوج أبليكات جدارية بطيور الكريستال الصخري المنحوتة',
      tr: 'El Oyması Kaya Kristali Papağan Figürlü Çift Duvar Apliği',
    },
    periodAndStyle: {
      en: 'French Baguès Tradition · Two-Light Pair',
      ar: 'المدرسة الفرنسية الكلاسيكية · زوج جداري',
      tr: 'Fransız Baguès Geleneği · Çift Aplik',
    },
    dimensions: 'Symmetrical Left & Right Facing Pair',
    materials: {
      en: 'Parrots carved from solid natural rock crystal blocks, faceted crystal vases, gilt-bronze foliage and crystal blossoms.',
      ar: 'طيور منحوتة من كتل الكريستال الصخري الطبيعي مع مزهريات كريستال وأغصان برونزية مذهّبة.',
      tr: 'Tek parça doğal kaya kristalinden oyulmuş kuş figürleri, kristal vazo kaideler ve altın bronz yapraklar.',
    },
    provenanceNote: {
      en: 'Combines lapidary stone carving with delicate French decorative metalwork.',
      ar: 'تحفة تجمع بين نحت الأحجار الكريمة اليدوي وصياغة البرونز الفرنسي.',
      tr: 'Değerli taş oymacılığı ile Fransız bronz işçiliğini buluşturan nadir bir çift.',
    },
  },
  {
    id: 'baroque-giltwood-oval-mirror',
    slug: 'carved-giltwood-acanthus-oval-mirror',
    photoBg: 'dark',
    category: 'wall-mirrors-curiosities',
    image: '/images/chandaliers_mitko_20150313_088-1.jpg',
    badge: {
      en: 'Antique Mirror',
      ar: 'مرآة أثرية',
      tr: 'Antika Ayna',
    },
    title: {
      en: 'Carved Giltwood Baroque Acanthus Oval Mirror',
      ar: 'مرآة بيضاوية أثرية من الخشب المنحوت المذهّب',
      tr: 'Barok Akantus Yaprak Oymalı Altın Varaklı Oval Ayna',
    },
    periodAndStyle: {
      en: 'Continental Baroque · Antique Mercury Plate',
      ar: 'الطراز الباروكي الأوروبي · مرآة أثرية',
      tr: 'Avrupa Barok Dönemi · Antika Ayna',
    },
    dimensions: 'Chimneypiece or Console Scale',
    materials: {
      en: 'Deeply carved limewood with scrolling acanthus leaves, burnished water-gilding, original foxed mirror glass.',
      ar: 'خشب منحوت بعمق بأوراق الأكانثوس الملتفة، مطلي بالذهب المصقول مع زجاج مرآة أثري معتّق.',
      tr: 'Derin oyma akantus yapraklı ahşap çerçeve, su varaklı altın kaplama ve özgün patinalı ayna camı.',
    },
    provenanceNote: {
      en: 'Sympathetically conserved in Chelsea to retain its original bole and warm patina.',
      ar: 'مُرممة بعناية في استوديو تشيلسي للحفاظ على التذهيب الأصلي.',
      tr: 'Özgün altın varak dokusu korunarak Chelsea atölyemizde restore edilmiştir.',
    },
  },
  {
    id: 'harlequin-porcelain-figural-lamp',
    slug: 'polychrome-porcelain-harlequin-lamp',
    photoBg: 'dark',
    category: 'wall-mirrors-curiosities',
    image: '/images/chandaliers_20150113__041_-1.jpg',
    badge: {
      en: 'Collector Curiosity',
      ar: 'تحفة فنية نادرة',
      tr: 'Koleksiyonluk Obje',
    },
    title: {
      en: 'Polychrome Porcelain Commedia dell’Arte Harlequin Lamp',
      ar: 'مصباح فني نادر من البورسلين الملوّن لشخصية أرلكينو',
      tr: 'Çok Renkli Porselen Commedia dell’Arte Harlequin Lamba',
    },
    periodAndStyle: {
      en: 'Arts Décoratifs · Hand-Painted Glaze',
      ar: 'فنون زخرفية · تحفة مقتنيات نادرة',
      tr: 'Arts Décoratifs · El Boyaması Porselen',
    },
    dimensions: 'Library, Study or Cabinet Scale',
    materials: {
      en: 'Hand-painted glazed porcelain in diamond-lozenge costume with ruffled collar and gilt-trimmed bicorne hat.',
      ar: 'بورسلين مزجج وملوّن يدوياً بتفاصيل مذهّبة دقيقة.',
      tr: 'El boyaması sırlı porselen, baklava desenli kostüm ve altın yaldız detaylar.',
    },
    provenanceNote: {
      en: 'Selected from Dimitri’s private Arts Décoratifs cabinet on King’s Road.',
      ar: 'مختارة من خزانة التحف الفنية النادرة في صالة كينغز رود.',
      tr: 'Dimitri’nin King’s Road galerisindeki özel Arts Décoratifs seçkisinden.',
    },
  },
  {
    id: 'pair-rock-crystal-cage',
    slug: 'pair-louis-xv-gilt-bronze-rock-crystal-cage-chandeliers',
    photoBg: 'dark',
    category: 'chandeliers',
    image: '/images/ds-sq2_2.jpg',
    fallbackImages: ['/images/ds-sq2.jpg', '/images/chandelier-rock-crystal.jpg'],
    badge: {
      en: 'Matched Pair',
      ar: 'زوج متطابق',
      tr: 'Eşleşen Çift',
    },
    title: {
      en: 'Pair of Gilt Bronze & Rock Crystal Cage Chandeliers',
      ar: 'زوج ثريات القفص من البرونز المذهّب والكريستال الصخري',
      tr: 'Altın Vermeyli Bronz ve Kaya Kristali Çift Kafes Avize',
    },
    periodAndStyle: {
      en: 'Louis XV Style · Six-Light Pair',
      ar: 'طراز لويس الخامس عشر · زوج متطابق',
      tr: 'XV. Louis Tarzı · Eşleşen Çift',
    },
    dimensions: 'Six-Light Salon Proportions · Matched Pair',
    materials: {
      en: 'Solid gilt-bronze architectural cage, turned natural rock crystal shaft, crystal obelisk spires and rosettes.',
      ar: 'إطار قفصي من البرونز المذهّب، عمود مركزي من الكريستال الصخري الطبيعي، ومسلات وأزهار كريستالية.',
      tr: 'Masif altın vermeyli bronz kafes, doğal kaya kristali merkez sütun, dikilitaşlar ve rozetler.',
    },
    provenanceNote: {
      en: 'Hand-assembled in our King’s Road atelier and wired to modern international standards.',
      ar: 'مجمّعة يدوياً في مشغل كينغز رود ومجهّزة وفق المعايير الدولية الحديثة.',
      tr: 'King’s Road atölyemizde elde üretilmiş ve modern uluslararası standartlara uyarlanmıştır.',
    },
  },
  {
    id: 'pair-french-bronze-amethyst',
    slug: 'pair-french-gilt-bronze-rock-crystal-amethyst-chandeliers',
    photoBg: 'dark',
    category: 'chandeliers',
    image: '/images/1bles_b_master-1536x1536.jpg',
    fallbackImages: ['/images/pair-amethyst-chandeliers.jpg', '/images/dimitri-stefanov-chandelier-shop-inside-2.jpg'],
    badge: {
      en: 'Flagship Pair',
      ar: 'ثريات القصور',
      tr: 'Başyapıt Çift',
    },
    title: {
      en: 'Pair of French Gilt Bronze, Rock Crystal & Amethyst Chandeliers',
      ar: 'زوج ثريات من البرونز الفرنسي والكريستال الصخري والجمشت',
      tr: 'Fransız Altın Bronz, Kaya Kristali ve Ametist Çift Avize',
    },
    periodAndStyle: {
      en: 'Louis XV Style · Quartz & Violet Amethyst',
      ar: 'طراز لويس الخامس عشر · كوارتز وجمشت',
      tr: 'XV. Louis Tarzı · Kuvars ve Ametist',
    },
    dimensions: 'Grand Salon Matched Pair · Custom Sizing Available',
    materials: {
      en: 'Gilt-bronze armature hung with large hand-carved rock crystal plaques and natural violet amethyst drops.',
      ar: 'هيكل من البرونز المذهّب مرصّع بصفائح الكريستال الصخري وقطرات الجمشت البنفسجي الطبيعي.',
      tr: 'Altın vermeyli bronz gövde, el oyması kaya kristali plakalar ve doğal mor ametist damlalar.',
    },
    provenanceNote: {
      en: 'Crafted for grand drawing rooms and private residences with full white-glove installation.',
      ar: 'مصممة للمجالس الكبرى والقصور مع خدمة التركيب المتخصص حول العالم.',
      tr: 'Büyük salonlar ve özel malikaneler için yerinde montaj hizmetiyle sunulmaktadır.',
    },
  },
  {
    id: 'empire-marble-swan-lamps',
    slug: 'pair-empire-ormolu-rouge-marble-swan-urn-lamps',
    photoBg: 'light',
    category: 'lamps-lanterns',
    image: '/images/empire-marble-swan-lamps.jpg',
    fallbackImages: ['/images/Pasted 16-11-2026 at 15.06.46.jpg'],
    badge: {
      en: 'Empire Pair',
      ar: 'زوج إمبراطوري',
      tr: 'Ampir Çift',
    },
    title: {
      en: 'Pair of Empire Ormolu & Rouge Marble Swan Urn Lamps',
      ar: 'زوج مصابيح إمبراطورية من الرخام الأحمر والبرونز المذهّب',
      tr: 'Ampir Tarzı Kızıl Mermer ve Bronz Kuğu Kulplu Çift Abajur',
    },
    periodAndStyle: {
      en: 'French Empire Style · Chased Ormolu',
      ar: 'الطراز الإمبراطوري الفرنسي · زوج متطابق',
      tr: 'Fransız Ampir Tarzı · Çift Abajur',
    },
    dimensions: 'Console & Side Table Scale · Pleated Silk Shades',
    materials: {
      en: 'Carved rouge griotte marble urns with cast ormolu swan handles, drapery swags, and hand-sewn silk shades.',
      ar: 'رخام أحمر منحوت مع مقابض بجع من البرونز المذهّب ومظلات حريرية مطوية.',
      tr: 'Oymalı kızıl mermer gövde, altın vermeyli kuğu kulplar ve el dikimi ipek şapkalar.',
    },
    provenanceNote: {
      en: 'Wired in our Chelsea workshop with braided silk flex.',
      ar: 'مجهّزة في مشغل تشيلسي بتمديدات مغلفة بالحرير.',
      tr: 'Chelsea atölyemizde ipek kablolama ile hazırlanmıştır.',
    },
  },
];
