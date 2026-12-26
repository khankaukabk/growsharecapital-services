// File: src/app/page.tsx
import type { Metadata } from 'next';
import WebDevelopmentClient from './web-dev-client';

export const metadata: Metadata = {
  title: 'Custom Websites & Managed Hosting | GrowShare Web Studio',
  description:
    'Custom Next.js websites and managed Google Cloud Run hosting starting at $35/month. Built and maintained directly by software engineers.',
  alternates: {
    canonical: 'https://services.growsharecapital.org',
  },
};

export default function HomePage() {
  return <WebDevelopmentClient />;
}
