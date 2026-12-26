// File: src/app/web-development/layout.tsx
import type { Metadata } from 'next';

const OG_IMAGE = 'https://services.growsharecapital.org/og/web-development.jpg';

export const metadata: Metadata = {
  title: 'Custom Websites & Managed Hosting',
  description:
    'Stop renting rigid templates. We build, host, and maintain custom Next.js websites for businesses starting at $35/month.',
  alternates: {
    canonical: 'https://services.growsharecapital.org/web-development',
  },
  openGraph: {
    title: 'Custom Websites & Hosting | GrowShare Services',
    description:
      'Done-for-you custom Next.js websites and managed Cloud Run hosting from $35/month.',
    url: 'https://services.growsharecapital.org/web-development',
    siteName: 'GrowShare Services',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: OG_IMAGE,
        secureUrl: OG_IMAGE,
        width: 1200,
        height: 630,
        type: 'image/jpeg',
        alt: 'GrowShare Custom Websites & Managed Hosting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Websites & Hosting | GrowShare Services',
    description:
      'Done-for-you custom Next.js websites and managed Cloud Run hosting from $35/month.',
    images: [OG_IMAGE],
  },
};

export default function WebDevelopmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
