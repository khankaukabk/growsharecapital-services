// File: src/app/layout.tsx
import type { Metadata, Viewport } from 'next';
import {
  Playfair_Display,
  Montserrat,
  Pinyon_Script,
  Cinzel,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import StudioShell from '@/components/studio-shell';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const pinyonScript = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon-script',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

const canonicalUrl = 'https://services.growsharecapital.org';
const defaultOgImage = `${canonicalUrl}/og/web-development.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'GrowShare Web Studio | Custom Websites & Managed Hosting',
    template: '%s | GrowShare Web Studio',
  },
  description:
    'Stop renting rigid templates. Custom Next.js websites and managed Google Cloud Run hosting for small businesses starting at $35/month.',
  openGraph: {
    title: 'GrowShare Web Studio | Custom Websites & Managed Hosting',
    description:
      'Done-for-you custom Next.js websites and managed Cloud Run hosting starting at $35/month.',
    url: canonicalUrl,
    siteName: 'GrowShare Web Studio',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        secureUrl: defaultOgImage,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'GrowShare Web Studio Custom Websites',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowShare Web Studio | Custom Websites & Managed Hosting',
    description:
      'Done-for-you custom Next.js websites and managed Cloud Run hosting starting at $35/month.',
    images: [defaultOgImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#FAFAF9',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${montserrat.variable} ${jetbrainsMono.variable} ${pinyonScript.variable} ${cinzel.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-[#FAFAF9] text-[#1C1917] antialiased">
        <StudioShell>{children}</StudioShell>
      </body>
    </html>
  );
}
