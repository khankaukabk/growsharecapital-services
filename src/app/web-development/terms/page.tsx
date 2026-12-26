// File: src/app/web-development/terms/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Web Hosting & Maintenance Agreement',
  description:
    'Terms of service, recurring billing, and hosting scope for GrowShare Capital LLC web development plans.',
  alternates: {
    canonical: 'https://services.growsharecapital.org/web-development/terms',
  },
};

export default function WebDevelopmentTermsPage() {
  return (
    <div className="bg-[#FAFAF9] min-h-screen text-[#1C1917] font-sans selection:bg-stone-300 selection:text-stone-900 pb-24">
      <header className="pt-14 pb-10 px-4 border-b border-stone-200 bg-white">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/web-development"
            className="inline-flex items-center text-[10px] font-mono uppercase tracking-widest text-stone-500 hover:text-[#064E3B] transition-colors mb-8 no-underline"
          >
            <ArrowLeft className="w-3 h-3 mr-2" />
            Back to Web Development
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-[#D4AF37]" />
            <h1 className="text-3xl md:text-4xl font-serif text-stone-900 font-light tracking-tight m-0">
              Web Hosting &amp; Maintenance Agreement
            </h1>
          </div>
          <p className="text-stone-500 font-serif text-sm m-0">Last Updated: December 2026</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 mt-12">
        <div className="bg-white border border-stone-300 shadow-xs p-8 md:p-12 space-y-8 text-sm text-stone-600 font-serif leading-relaxed rounded-none">
          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">1. Agreement to Terms</h2>
            <p>
              By subscribing to the web development, hosting, and maintenance services (&quot;Services&quot;) provided by GrowShare Capital LLC (&quot;Company&quot;, &quot;we&quot;, or &quot;us&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, do not subscribe to or use the Services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">2. Scope of Services</h2>
            <p className="mb-2">
              The specific services provided, including page count, hosting infrastructure, and monthly content updates, are determined by the subscription tier selected at checkout.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-stone-500">
              <li>
                <strong>Content Updates:</strong> Defined as minor text edits, image swaps, or standard post uploads. Content updates do not include full page redesigns, new database workflows, or major structural changes unless agreed upon in writing.
              </li>
              <li>
                <strong>Unused Updates:</strong> Monthly content updates do not roll over to future billing cycles.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">3. Payments, Billing, and Cancellation</h2>
            <ul className="list-disc pl-5 space-y-2 text-stone-500">
              <li>
                <strong>Recurring Billing:</strong> Services are billed month-to-month. By submitting your payment method, you authorize Stripe to charge your selected plan rate each month.
              </li>
              <li>
                <strong>Processing Fees:</strong> Standard card processing fees (2.9% + $0.30) are itemized and applied at checkout.
              </li>
              <li>
                <strong>Cancellation:</strong> You may cancel your subscription at any time. Upon cancellation, your website remains active through the end of your current paid billing period. Partial months are not prorated.
              </li>
              <li>
                <strong>Failed Payments:</strong> If a recurring charge fails, we will contact you. If payment remains unresolved after 14 days, hosting services may be paused until the account balance is brought current.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">4. Intellectual Property &amp; Ownership</h2>
            <ul className="list-disc pl-5 space-y-2 text-stone-500">
              <li>
                <strong>Client Ownership:</strong> You retain full ownership of your registered domain name, logos, written copy, and brand photography.
              </li>
              <li>
                <strong>Platform Ownership:</strong> GrowShare Capital LLC retains ownership of its underlying Next.js application templates, deployment configurations, and proprietary platform code.
              </li>
              <li>
                <strong>Portability:</strong> Managed codebases run on Google Cloud Run and cannot be exported directly into third-party drag-and-drop builders such as Wix or Squarespace.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">5. Limitation of Liability</h2>
            <p>
              While we deploy on managed Google Cloud Run infrastructure for high availability, uninterrupted uptime cannot be promised under all network or third-party conditions. GrowShare Capital LLC is not liable for indirect, incidental, or consequential damages resulting from downtime, third-party outages, or external incidents. Total liability under this agreement is limited to the subscription fee paid by you during the one (1) month preceding a claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-serif text-stone-900 mb-3">6. Dispute Resolution</h2>
            <p>
              If a payment dispute or chargeback is opened without prior written notice to our support desk, GrowShare Capital LLC reserves the right to pause hosting services and submit deployment logs, onboarding records, and this Agreement to the payment processor as documentation of service delivery.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
