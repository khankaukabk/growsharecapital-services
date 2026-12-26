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
    default: 'GrowShare Services | Custom Websites & Studio',
    template: '%s | GrowShare Services',
  },
  description:
    "Custom Next.js websites, managed Cloud Run hosting from $35/mo, and Safura's Bakery, Henna, and Art studio services.",
  openGraph: {
    title: 'GrowShare Services | Custom Websites & Studio',
    description:
      "Custom Next.js websites with managed hosting from $35/mo, plus Safura's Bakery, Henna, and Art bookings.",
    url: canonicalUrl,
    siteName: 'GrowShare Services',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: defaultOgImage,
        secureUrl: defaultOgImage,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'GrowShare Custom Websites & Studio Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowShare Services | Custom Websites & Studio',
    description:
      "Custom Next.js websites with managed hosting from $35/mo, plus Safura's Bakery, Henna, and Art bookings.",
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
