import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Naskh_Arabic } from 'next/font/google';
import './globals.css';
import { SHOWROOM_CONFIG } from '@/data/catalogue';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jakarta',
});

const notoArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
});

export const metadata: Metadata = {
  metadataBase: new URL(SHOWROOM_CONFIG.siteUrl),
  title: 'Dimitri Stefanov Chandeliers | Bespoke Rock Crystal & Antique Chandeliers Chelsea, London',
  description:
    'Master maker and restorer of museum-grade rock crystal chandeliers, gilt-bronze lighting, and antiques at 517 King’s Road, Chelsea, London. Worldwide insured shipping & installation across the UK, Europe, Middle East & USA.',
  keywords: [
    'Rock Crystal Chandeliers London',
    'Dimitri Stefanov Chandeliers',
    'Antique Chandelier Restoration London',
    'Bespoke Chandeliers Chelsea Kings Road',
    'Louis XV Rock Crystal Chandelier',
    'Chandelier Cleaning Service London',
    'Palace Chandeliers Middle East',
  ],
  openGraph: {
    title: 'Dimitri Stefanov Chandeliers | 517 King’s Road, Chelsea, London',
    description:
      'Handmade & antique rock crystal chandeliers, restoration, and global white-glove installation. Trained under 20th-century master Philip Turner.',
    url: SHOWROOM_CONFIG.siteUrl,
    siteName: 'Dimitri Stefanov Chandeliers',
    locale: 'en_GB',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    name: SHOWROOM_CONFIG.brandName,
    description:
      'Specialist in handmade rock crystal chandeliers, antique lighting restoration, gilt-bronze wall lights, mirrors, and global installation.',
    url: SHOWROOM_CONFIG.siteUrl,
    telephone: '+44-20-7352-2171',
    email: SHOWROOM_CONFIG.email,
    priceRange: '££££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '517 King’s Road',
      addressLocality: 'Chelsea, London',
      postalCode: 'SW10 0TX',
      addressCountry: 'GB',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 51.4816,
      longitude: -0.1819,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '10:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: '11:00',
        closes: '17:00',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoArabic.variable}`}
    >
      <body className="font-sans antialiased bg-[#090908] text-stone-100 selection:bg-[#c9a96e]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
