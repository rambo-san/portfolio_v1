import type { Metadata } from 'next';
import { Cormorant_Garamond, Cinzel, Inter, Gayathri, Anek_Malayalam } from 'next/font/google';

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
});

const gayathri = Gayathri({
  variable: '--font-gayathri',
  subsets: ['malayalam'],
  weight: ['400', '700'],
  display: 'swap',
});

const anekMalayalam = Anek_Malayalam({
  variable: '--font-anek-malayalam',
  subsets: ['malayalam'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://anjanawedsjishnu.ramboz.in'),
  title: 'Anjana & Jishnu — Wedding Invitation | 13 September 2026',
  description:
    'With the divine blessings of the Almighty and our families, we warmly invite you to celebrate the auspicious wedding of Anjana and Jishnu on Sunday, 13th September 2026.',
  openGraph: {
    title: 'Anjana & Jishnu — Wedding Invitation',
    description:
      'We cordially invite you to grace the auspicious wedding ceremony. Subha Muhurtham: 11:51 AM to 12:10 PM, Sunday 13 September 2026.',
    url: 'https://anjanawedsjishnu.ramboz.in',
    siteName: 'Anjana & Jishnu',
    images: [
      {
        url: '/wedding/sharewhatsaappimage.jpg',
        width: 1536,
        height: 1024,
        alt: 'Anjana & Jishnu Wedding Invitation',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anjana & Jishnu — Wedding Invitation',
    description:
      'Sunday, 13 September 2026. With blessings, we invite you to celebrate our wedding.',
    images: ['/wedding/sharewhatsaappimage.jpg'],
  },
};

export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${cormorant.variable} ${cinzel.variable} ${inter.variable} ${gayathri.variable} ${anekMalayalam.variable} min-h-screen antialiased overflow-x-hidden selection:bg-[#C8A261]/30 selection:text-[#191615]`}
      style={{ backgroundColor: '#FBF8F3', color: '#191615' }}
    >
      {children}
    </div>
  );
}
