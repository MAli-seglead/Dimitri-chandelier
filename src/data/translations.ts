import type { Language } from './catalogue';

export interface TranslationSchema {
  topBarLocation: string;
  nav: {
    collection: string;
    showroomFilm: string;
    services: string;
    heritage: string;
    trade: string;
    contact: string;
    bookViewing: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    quote: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    pedigreeStat1Label: string;
    pedigreeStat1Value: string;
    pedigreeStat2Label: string;
    pedigreeStat2Value: string;
    pedigreeStat3Label: string;
    pedigreeStat3Value: string;
  };
  videoShowcase: {
    eyebrow: string;
    title: string;
    description: string;
    pieceTitle: string;
    pieceDetails: string;
    enquireVideoCta: string;
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      chandeliers: string;
      lampsLanterns: string;
      commissions: string;
    };
    requestDossier: string;
    whatsappDirect: string;
  };
  services: {
    eyebrow: string;
    title: string;
    items: {
      title: string;
      subtitle: string;
      description: string;
      cta: string;
    }[];
  };
  heritage: {
    eyebrow: string;
    title: string;
    paragraph1: string;
    paragraph2: string;
    stylesLabel: string;
    stylesValue: string;
  };
  trade: {
    eyebrow: string;
    title: string;
    description: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    cta: string;
  };
  visit: {
    eyebrow: string;
    title: string;
    exportTitle: string;
    exportText: string;
    hoursTitle: string;
    directContactTitle: string;
    openMaps: string;
  };
  modal: {
    eyebrow: string;
    inquiryTypeLabel: string;
    types: {
      private: string;
      trade: string;
      commission: string;
    };
    namePlaceholder: string;
    emailPlaceholder: string;
    locationPlaceholder: string;
    notesPlaceholder: string;
    sendWhatsapp: string;
    sendEmail: string;
    vatNotice: string;
  };
  concierge: {
    badge: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    quickPrompts: string[];
    whatsappHandoff: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  en: {
    topBarLocation: '517 King’s Road · Chelsea, London SW10 0TX',
    nav: {
      collection: 'Collection',
      showroomFilm: 'Showroom Film',
      services: 'Commissions & Restoration',
      heritage: 'The Craftsman',
      trade: 'Interior Designers',
      contact: 'Chelsea Gallery',
      bookViewing: 'Private Viewing',
    },
    hero: {
      eyebrow: 'Chelsea, London · Master Rock Crystal Atelier',
      headline: 'Museum-Grade Rock Crystal & Antique Chandeliers',
      quote: '“I strive to stock and create chandeliers that give pleasure for generations to come.”',
      subheadline:
        'Trained under 20th-century master chandelier maker Philip Turner, Dimitri Stefanov creates, restores, and installs extraordinary rock crystal and gilt-bronze lighting for private residences, palaces, and historic estates worldwide.',
      primaryCta: 'Explore the Collection',
      secondaryCta: 'Commission or Restore a Piece',
      pedigreeStat1Label: 'Lineage',
      pedigreeStat1Value: 'Trained under Philip Turner',
      pedigreeStat2Label: 'London Gallery',
      pedigreeStat2Value: '517 King’s Road, Chelsea',
      pedigreeStat3Label: 'Global White-Glove Delivery',
      pedigreeStat3Value: 'UK · Europe · Middle East · USA',
    },
    videoShowcase: {
      eyebrow: 'From the King’s Road Window',
      title: 'Natural Rock Crystal, Cobalt Glass & Amethyst in Motion',
      description:
        'Unlike machine-cut lead glass, hand-carved natural quartz rock crystal holds centuries-old mineral inclusions that refract candlelight and warm LEDs with unmistakable depth.',
      pieceTitle:
        'Featured Gallery Piece: Gilt Bronze, Cobalt Blue, Amethyst & Rock Crystal Chandelier',
      pieceDetails:
        'Currently on view at 517 King’s Road, Chelsea · Private video viewing available via WhatsApp',
      enquireVideoCta: 'Enquire About This Chandelier',
    },
    collection: {
      eyebrow: 'Selected Works',
      title: 'Present Collection & Commissions',
      subtitle:
        'Each piece is individually restored or handmade to order in English, French, Italian, Spanish, and Russian period styles. Prices and full dimensional dossiers are shared upon private request.',
      filters: {
        all: 'All Works',
        chandeliers: 'Rock Crystal Chandeliers',
        lampsLanterns: 'Lamps & Lanterns',
        commissions: 'Palace-Scale Commissions',
      },
      requestDossier: 'Request Dossier & Price',
      whatsappDirect: 'WhatsApp Atelier',
    },
    services: {
      eyebrow: 'Bespoke & Conservation Services',
      title: 'Craftsmanship Without Compromise',
      items: [
        {
          title: 'Bespoke Commissions',
          subtitle: 'Tailored to Architectural Scale',
          description:
            'Custom-designed rock crystal, amethyst, and gilt-bronze chandeliers handmade over weeks or months to suit grand staircases, dining salons, yachts, and palaces.',
          cta: 'Discuss a Commission',
        },
        {
          title: 'Antique Restoration & Gilding',
          subtitle: 'Museum-Level Conservation',
          description:
            'Replacement of missing antique rock crystal drops, precious-metal plating and mercury-style gilding, metalwork repairs, and sympathetic rewiring to modern standards.',
          cta: 'Request Restoration Assessment',
        },
        {
          title: 'Specialist Cleaning & Global Installation',
          subtitle: 'London, Europe, North America & Middle East',
          description:
            'Delicate on-site crystal cleaning in London estates and full international installation by our own team for monumental and intricate antique chandeliers.',
          cta: 'Book Specialist Service',
        },
      ],
    },
    heritage: {
      eyebrow: 'Origin & Pedigree',
      title: 'Dimitri Stefanov — Master of Rock Crystal',
      paragraph1:
        'A respected figure in the London antique lighting trade, Dimitri Stefanov trained under Philip Turner—one of the foremost chandelier makers of the 20th century with over five decades of mastery.',
      paragraph2:
        'Working with natural rock crystal, rare coloured glass, precious-metal gilding, and delicate period bronze requires both technical precision and an empathetic eye. Whether restoring an 18th-century original or crafting a future heirloom, only a select number of pieces leave our workshop each year.',
      stylesLabel: 'Period Styles Mastered',
      stylesValue:
        'French (Louis XIV, XV, XVI & Empire) · English Regency · Italian · Spanish · Imperial Russian',
    },
    trade: {
      eyebrow: 'Trade & Architectural Partnerships',
      title: 'For Interior Designers, Architects & Private Family Offices',
      description:
        'We collaborate closely with leading Chelsea, Mayfair, European, Turkish, and Gulf interior design studios on residential, palace, and luxury hospitality projects.',
      bullet1: 'High-resolution tear sheets, exact suspension weights & electrical specifications',
      bullet2: 'Custom scaling, bespoke crystal colourways & matched pairs made to order',
      bullet3:
        'VAT-exempt antique & international export invoicing with fully insured air/sea crating',
      cta: 'Register Trade / Project Enquiry',
    },
    visit: {
      eyebrow: 'Visit the Gallery',
      title: '517 King’s Road, Chelsea',
      exportTitle: 'Worldwide Insured Shipping & VAT-Free Export',
      exportText:
        'VAT does not apply to items exported outside the UK or pieces classified as antique. Every piece is packed by specialist fine-art shippers with full all-risk insurance.',
      hoursTitle: 'Gallery Opening Hours',
      directContactTitle: 'Direct Atelier Contact',
      openMaps: 'Open in Google Maps',
    },
    modal: {
      eyebrow: 'Private Client & Trade Desk',
      inquiryTypeLabel: 'Nature of Enquiry',
      types: {
        private: 'Private Acquisition',
        trade: 'Interior Designer / Tear Sheet',
        commission: 'Custom Size / Restoration',
      },
      namePlaceholder: 'Your Full Name',
      emailPlaceholder: 'Email Address',
      locationPlaceholder: 'Delivery City / Country (e.g., London, Riyadh, Istanbul, New York)',
      notesPlaceholder: 'Ceiling height, custom sizing requirements, or questions...',
      sendWhatsapp: 'Send Instantly via WhatsApp',
      sendEmail: 'Send Formal Email Enquiry',
      vatNotice:
        'Direct response from Dimitri Stefanov’s Chelsea showroom · English, Arabic & Turkish spoken.',
    },
    concierge: {
      badge: '24/7 Multilingual Concierge',
      title: 'Atelier Advisor (EN · عربي · TR)',
      subtitle: 'Ask about bespoke sizing, restoration, export VAT, or showroom viewings',
      welcome:
        'Welcome to Dimitri Stefanov Chandeliers on King’s Road, Chelsea. You may ask me anything in English, Arabic, or Turkish regarding our collection, custom commissions, restoration, or worldwide shipping.',
      placeholder: 'Ask in English, العربية, or Türkçe...',
      quickPrompts: [
        'Do you ship & install in the Middle East?',
        'How do I get a restoration quote?',
        'Is export outside the UK VAT-free?',
      ],
      whatsappHandoff: 'Speak Directly on WhatsApp',
    },
  },
  ar: {
    topBarLocation: '517 طريق كينغز رود · تشيلسي، لندن SW10 0TX',
    nav: {
      collection: 'المقتنيات',
      showroomFilm: 'عرض الفيديو',
      services: 'التصميم الخاص والترميم',
      heritage: 'الحرفية والإرث',
      trade: 'لمصممي الديكور',
      contact: 'صالة تشيلسي',
      bookViewing: 'موعد معاينة خاص',
    },
    hero: {
      eyebrow: 'تشيلسي، لندن · دار ثريات الكريستال الصخري الفاخر',
      headline: 'ثريات الكريستال الصخري النادرة والتحف الأثرية بمستوى المتاحف',
      quote: '«أسعى لاقتناء وابتكار ثريات تمنح البهجة والجمال لأجيال متعاقبة.»',
      subheadline:
        'تدرّب ديمتري ستيفانوف على يد فيليب تيرنر، أحد أعظم صُنّاع الثريات في القرن العشرين، ليبدع ويرمّم وينفّذ أرقى ثريات الكريستال الصخري والبرونز المذهّب للقصور والفلل الخاصة والمعالم التاريخية حول العالم.',
      primaryCta: 'استكشف المقتنيات',
      secondaryCta: 'اطلب تصميماً خاصاً أو ترميماً',
      pedigreeStat1Label: 'المدرسة الحرفية',
      pedigreeStat1Value: 'تتلمذ على يد فيليب تيرنر',
      pedigreeStat2Label: 'صالة العرض في لندن',
      pedigreeStat2Value: '517 كينغز رود، تشيلسي',
      pedigreeStat3Label: 'شحن وتركيب عالمي مؤمّن',
      pedigreeStat3Value: 'بريطانيا · الخليج والشرق الأوسط · أوروبا · أمريكا',
    },
    videoShowcase: {
      eyebrow: 'مباشرة من واجهة صالة كينغز رود',
      title: 'تناغم الكريستال الصخري الطبيعي مع الزجاج الكوبالتي الأزرق والجمشت',
      description:
        'على عكس الزجاج الصناعي التقليدي، يتميز الكريستال الصخري (الكوارتز الطبيعي) المنحوت يدوياً بتكوينات طبيعية فريدة تعكس الضوء ببريق عميق وفخامة خالدة.',
      pieceTitle:
        'قطعة مميزة بالمعرض: ثرية البرونز المذهّب والزجاج الكوبالتي الأزرق والجمشت والكريستال الصخري',
      pieceDetails:
        'معروضة حالياً في صالة 517 كينغز رود، تشيلسي · إمكانية المعاينة المرئية المباشرة عبر واتساب',
      enquireVideoCta: 'استفسر عن هذه الثرية',
    },
    collection: {
      eyebrow: 'مختارات حصرية',
      title: 'المجموعة الحالية والأعمال الخاصة',
      subtitle:
        'تُصنع كل ثرية يدوياً أو تُرمم بدقة متناهية وفق الطرز الفرنسية والإنجليزية والإيطالية والإسبانية والروسية العريقة. تُرسل ملفات الأسعار والمقاسات التفصيلية عند الطلب الخاص.',
      filters: {
        all: 'جميع الأعمال',
        chandeliers: 'ثريات الكريستال الصخري',
        lampsLanterns: 'المصابيح والفوانيس',
        commissions: 'ثريات القصور الضخمة',
      },
      requestDossier: 'طلب ملف المواصفات والسعر',
      whatsappDirect: 'تواصل عبر واتساب',
    },
    services: {
      eyebrow: 'خدمات التصميم والترميم المتخصصة',
      title: 'حرفية استثنائية بلا مساومة',
      items: [
        {
          title: 'تصاميم خاصة حسب الطلب',
          subtitle: 'مقاسات هندسية للقصور والمجالس',
          description:
            'تصميم وتصنيع ثريات الكريستال الصخري والجمشت والبرونز المذهّب يدوياً بمقاسات خاصة تناسب القصور والسلالم الملكية واليخوت الفاخرة.',
          cta: 'ناقش مشروعك الخاص',
        },
        {
          title: 'ترميم الثريات الأثرية والتذهيب',
          subtitle: 'عناية فنية بمعايير المتاحف',
          description:
            'تعويض قطع الكريستال الصخري المفقودة، الطلاء بالمعادن الثمينة والذهب، إصلاح الهياكل البرونزية، وتحديث التمديدات الكهربائية بأمان تام.',
          cta: 'اطلب تقييم ترميم',
        },
        {
          title: 'التنظيف المتخصص والتركيب الدولي',
          subtitle: 'لندن، الخليج والشرق الأوسط، أوروبا وأمريكا',
          description:
            'خدمة تنظيف احترافية للثريات الثمينة في لندن، بالإضافة إلى سفر فريقنا المتخصص للإشراف على تركيب الثريات الضخمة في القصور والمشاريع حول العالم.',
          cta: 'احجز خدمة متخصصة',
        },
      ],
    },
    heritage: {
      eyebrow: 'الأصالة والخبرة',
      title: 'ديمتري ستيفانوف — خبير الكريستال الصخري',
      paragraph1:
        'يُعد ديمتري ستيفانوف اسماً مرموقاً في عالم الإضاءة الأثرية في لندن، حيث صقل موهبته على يد المعلّم الكبير فيليب تيرنر الذي امتدت خبرته لأكثر من خمسين عاماً في صناعة الثريات.',
      paragraph2:
        'يتطلب التعامل مع الكريستال الصخري الطبيعي والتذهيب بالمعادن النفيسة عيناً خبيرة ولمسة فنية دقيقة. ونظراً لأن كل قطعة تستغرق أسابيع أو أشهراً من العمل اليدوي، لا يُنتج مشغلنا سوى عدد محدود من الروائع سنوياً لتبقى إرثاً للأجيال.',
      stylesLabel: 'الطرز التاريخية المتقنة',
      stylesValue:
        'الفرنسي (لويس الرابع عشر والخامس عشر والإمبراطوري) · الإنجليزي · الإيطالي · الإسباني · الروسي القيصري',
    },
    trade: {
      eyebrow: 'شراكات المصممين والمكاتب الخاصة',
      title: 'لمصممي الديكور الداخلي والمهندسين المعماريين والمكاتب العائلية',
      description:
        'نتعاون بشكل وثيق مع نخبة مكاتب التصميم الداخلي في لندن والخليج العربي وتركيا لتنفيذ مشاريع القصور والفلل الخاصة والفنادق الفاخرة.',
      bullet1: 'ملفات مواصفات عالية الدقة وأوزان التعليق والمخططات الكهربائية للمهندسين',
      bullet2: 'إمكانية تعديل المقاسات وتنفيذ أزواج متطابقة وألوان كريستال مخصصة حسب التصميم',
      bullet3:
        'فواتير تصدير معفاة من ضريبة القيمة المضافة (VAT) مع تغليف فني وشحن جوي/بحري مؤمّن بالكامل',
      cta: 'تواصل لمشاريع التصميم والتجارة',
    },
    visit: {
      eyebrow: 'زيارة صالة العرض',
      title: '517 كينغز رود، تشيلسي — لندن',
      exportTitle: 'شحن عالمي مؤمّن وإعفاء ضريبي للتصدير',
      exportText:
        'لا تُطبق ضريبة القيمة المضافة (VAT) على القطع المصدّرة خارج المملكة المتحدة أو القطع المصنفة كتحف أثرية. يتم تغليف وشحن كافة المقتنيات عبر شركات متخصصة في نقل التحف الثمينة مع تأمين شامل.',
      hoursTitle: 'ساعات عمل المعرض',
      directContactTitle: 'التواصل المباشر',
      openMaps: 'فتح الموقع في خرائط جوجل',
    },
    modal: {
      eyebrow: 'مكتب كبار العملاء والمصممين',
      inquiryTypeLabel: 'نوع الاستفسار',
      types: {
        private: 'اقتناء خاص',
        trade: 'مصمم ديكور / ملف مواصفات',
        commission: 'مقاس خاص / ترميم',
      },
      namePlaceholder: 'الاسم الكامل',
      emailPlaceholder: 'البريد الإلكتروني',
      locationPlaceholder: 'المدينة / الدولة (مثال: لندن، الرياض، دبي، الدوحة، إسطنبول)',
      notesPlaceholder: 'ارتفاع السقف، المقاسات المطلوبة، أو أي تفاصيل إضافية...',
      sendWhatsapp: 'إرسال فوري عبر واتساب',
      sendEmail: 'إرسال عبر البريد الإلكتروني',
      vatNotice: 'متابعة مباشرة من صالة تشيلسي · نتحدث الإنجليزية والعربية والتركية بطلاقة.',
    },
    concierge: {
      badge: 'مستشار المعرض الذكي 24/7',
      title: 'مستشار صالة العرض (عربي · EN · TR)',
      subtitle: 'اسأل عن المقاسات الخاصة، الشحن للشرق الأوسط، الإعفاء الضريبي أو الترميم',
      welcome:
        'أهلاً بكم في دار ديمتري ستيفانوف للثريات في كينغز رود، تشيلسي. يسعدني الإجابة عن استفساراتكم بالعربية أو الإنجليزية أو التركية حول المقتنيات، التصاميم الخاصة، أو الشحن والتركيب الدولي.',
      placeholder: 'اكتب سؤالك بالعربية أو الإنجليزية أو التركية...',
      quickPrompts: [
        'هل يتوفر شحن وتركيب لدول الخليج والشرق الأوسط؟',
        'هل التصدير خارج بريطانيا معفى من الضريبة VAT؟',
        'كيف أطلب تسعيرة لترميم ثرية أثرية؟',
      ],
      whatsappHandoff: 'تحدث معنا مباشرة عبر واتساب',
    },
  },
  tr: {
    topBarLocation: '517 King’s Road · Chelsea, Londra SW10 0TX',
    nav: {
      collection: 'Koleksiyon',
      showroomFilm: 'Galeri Videosu',
      services: 'Özel Üretim & Restorasyon',
      heritage: 'Ustalık Mirası',
      trade: 'İç Mimarlar İçin',
      contact: 'Chelsea Galerisi',
      bookViewing: 'Özel Randevu',
    },
    hero: {
      eyebrow: 'Chelsea, Londra · Kaya Kristali & Antika Avize Atölyesi',
      headline: 'Müze Kalitesinde Kaya Kristali ve Antika Avizeler',
      quote: '“Nesiller boyu hayranlık uyandıracak avizeler üretmeye ve seçmeye özen gösteriyorum.”',
      subheadline:
        '20. yüzyılın en önemli avize ustalarından Philip Turner’ın yanında yetişen Dimitri Stefanov; özel malikaneler, yalılar, saraylar ve tarihi yapılar için el yapımı kaya kristali avizeler üretmekte ve restore etmektedir.',
      primaryCta: 'Koleksiyonu İnceleyin',
      secondaryCta: 'Özel Üretim veya Restorasyon',
      pedigreeStat1Label: 'Ustalık Geleneği',
      pedigreeStat1Value: 'Philip Turner Ekolü',
      pedigreeStat2Label: 'Londra Showroom',
      pedigreeStat2Value: '517 King’s Road, Chelsea',
      pedigreeStat3Label: 'Sigortalı Küresel Teslimat',
      pedigreeStat3Value: 'İngiltere · Türkiye · Orta Doğu · Avrupa',
    },
    videoShowcase: {
      eyebrow: 'King’s Road Vitrininden',
      title: 'Doğal Kaya Kristali, Kobalt Mavisi Cam ve Ametistin Işıltısı',
      description:
        'Fabrikasyon kesme camların aksine, el oyması doğal kuvars kaya kristali yüzyıllık mineral dokusuyla ışığı benzersiz bir derinlik ve sıcaklıkla kırar.',
      pieceTitle:
        'Vitrin Eseri: Altın Vermeyli Bronz, Kobalt Mavisi, Ametist ve Kaya Kristali Avize',
      pieceDetails:
        '517 King’s Road, Chelsea galerimizde sergilenmektedir · WhatsApp üzerinden canlı video gösterimi',
      enquireVideoCta: 'Bu Eser Hakkında Bilgi Alın',
    },
    collection: {
      eyebrow: 'Seçkin Eserler',
      title: 'Güncel Koleksiyon ve Özel Siparişler',
      subtitle:
        'Her bir eser İngiliz, Fransız, İtalyan, İspanyol ve Rus dönem üsluplarında el işçiliğiyle üretilir veya restore edilir. Fiyat ve teknik ölçü dosyaları özel talep üzerine paylaşılır.',
      filters: {
        all: 'Tüm Eserler',
        chandeliers: 'Kaya Kristali Avizeler',
        lampsLanterns: 'Abajur & Fenerler',
        commissions: 'Saray Ölçekli Özel Üretim',
      },
      requestDossier: 'Teknik Dosya & Fiyat İste',
      whatsappDirect: 'WhatsApp Hattı',
    },
    services: {
      eyebrow: 'Özel Üretim & Konservasyon Hizmetleri',
      title: 'Kusursuz El İşçiliği ve Uzmanlık',
      items: [
        {
          title: 'Özel Sipariş Avize Tasarımı',
          subtitle: 'Mekâna ve Mimariye Özel Ölçüler',
          description:
            'Galeri boşlukları, yalılar, oteller, yatlar ve saraylar için haftalar süren titiz el işçiliğiyle üretilen kaya kristali, ametist ve altın bronz avizeler.',
          cta: 'Özel Proje Görüşmesi',
        },
        {
          title: 'Antika Restorasyon & Altın Varak',
          subtitle: 'Müze Standartlarında Onarım',
          description:
            'Eksik antika kaya kristali taşların tamamlanması, değerli metal kaplama ve altın vermey, bronz onarımı ve modern elektrik standartlarına uyarlama.',
          cta: 'Restorasyon Ekspertizi İste',
        },
        {
          title: 'Uzman Temizlik & Uluslararası Montaj',
          subtitle: 'Londra, Türkiye, Avrupa ve Orta Doğu',
          description:
            'Londra içi yerinde hassas kristal bakımı ve büyük ölçekli avizeler için dünyanın her yerinde kendi uzman ekibimizle yerinde montaj hizmeti.',
          cta: 'Hizmet Randevusu Alın',
        },
      ],
    },
    heritage: {
      eyebrow: 'Köken ve Ustalık',
      title: 'Dimitri Stefanov — Kaya Kristali Ustası',
      paragraph1:
        'Londra antika aydınlatma dünyasının saygın isimlerinden Dimitri Stefanov, elli yılı aşkın deneyime sahip 20. yüzyılın önde gelen avize ustası Philip Turner’ın yanında yetişmiştir.',
      paragraph2:
        'Doğal kaya kristali, nadir renkli camlar ve değerli metal kaplamalarla çalışmak hem teknik ustalık hem de sanatsal bir göz gerektirir. Her yıl yalnızca sınırlı sayıda üretilen eserlerimiz, nesilden nesile aktarılacak birer miras niteliğindedir.',
      stylesLabel: 'Uzmanlaşılan Dönem Üslupları',
      stylesValue:
        'Fransız (XIV, XV, XVI. Louis & Ampir) · İngiliz Regency · İtalyan · İspanyol · Rus İmparatorluk',
    },
    trade: {
      eyebrow: 'İç Mimar & Proje İş Birlikleri',
      title: 'İç Mimarlar, Mimarlar ve Özel Koleksiyonerler İçin',
      description:
        'Londra, İstanbul, Avrupa ve Körfez bölgesindeki seçkin mimarlık ofisleriyle konut, yalı, saray ve lüks otel projelerinde doğrudan çalışıyoruz.',
      bullet1: 'Yüksek çözünürlüklü katalog föyleri (tear-sheet), ağırlık ve teknik montaj detayları',
      bullet2: 'Projeye özel ebatlandırma, renkli kristal seçenekleri ve eşleşen çift üretimi',
      bullet3: 'İngiltere dışı ihracatta ve antika eserlerde KDV (VAT) muafiyeti ve tam sigortalı nakliye',
      cta: 'Mimari Proje Kaydı Oluşturun',
    },
    visit: {
      eyebrow: 'Galeriyi Ziyaret Edin',
      title: '517 King’s Road, Chelsea — Londra',
      exportTitle: 'Tam Sigortalı Uluslararası Nakliye & KDV (VAT) Muafiyeti',
      exportText:
        'Birleşik Krallık dışına ihraç edilen ürünlerde ve antika statüsündeki eserlerde KDV (VAT) uygulanmaz. Tüm eserler antika taşımacılığında uzman partnerlerimizle tam sigortalı olarak gönderilir.',
      hoursTitle: 'Çalışma Saatleri',
      directContactTitle: 'Doğrudan İletişim',
      openMaps: 'Google Haritalar’da Aç',
    },
    modal: {
      eyebrow: 'Özel Müşteri & Mimar Masası',
      inquiryTypeLabel: 'Talep Türü',
      types: {
        private: 'Özel Satın Alma',
        trade: 'İç Mimar / Teknik Föy',
        commission: 'Özel Ölçü / Restorasyon',
      },
      namePlaceholder: 'Adınız Soyadınız',
      emailPlaceholder: 'E-posta Adresiniz',
      locationPlaceholder: 'Teslimat Şehri / Ülke (Örn: İstanbul, Londra, Dubai, Bodrum)',
      notesPlaceholder: 'Tavan yüksekliği, özel ölçü talebiniz veya sorularınız...',
      sendWhatsapp: 'WhatsApp ile Hemen Gönder',
      sendEmail: 'E-posta Olarak Gönder',
      vatNotice:
        'Chelsea galerimizden doğrudan dönüş yapılır · İngilizce, Türkçe ve Arapça iletişim desteği.',
    },
    concierge: {
      badge: '7/24 Çok Dilli Danışman',
      title: 'Galeri Danışmanı (TR · EN · عربي)',
      subtitle: 'Özel ölçü, Türkiye/uluslararası teslimat, KDV muafiyeti veya restorasyon sorun',
      welcome:
        'King’s Road, Chelsea’deki Dimitri Stefanov Chandeliers galerisine hoş geldiniz. Koleksiyonumuz, özel siparişler, restorasyon veya uluslararası sigortalı teslimat hakkında Türkçe, İngilizce veya Arapça soru sorabilirsiniz.',
      placeholder: 'Türkçe, English veya العربية yazın...',
      quickPrompts: [
        'Türkiye ve Orta Doğu’ya sigortalı gönderim ve montaj var mı?',
        'İngiltere dışı alımlarda KDV (VAT) muafiyeti nasıl işliyor?',
        'Antika avize restorasyonu için nasıl fiyat alabilirim?',
      ],
      whatsappHandoff: 'WhatsApp’tan Doğrudan Yazın',
    },
  },
};
