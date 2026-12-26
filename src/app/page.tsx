// File: src/app/page.tsx
import type { Metadata } from 'next';
import ServicesHomeClient from './client-page';

export const metadata: Metadata = {
  title: "GrowShare Services | Custom Websites & Safura's Studio",
  description:
    "Managed Next.js website development and Cloud Run hosting starting at $35/month, alongside Safura's Bakery, Henna bookings, and Art.",
  alternates: {
    canonical: 'https://services.growsharecapital.org',
  },
};

export default function ServicesHomePage() {
  return <ServicesHomeClient />;
}
