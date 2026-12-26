// File: src/components/studio-shell.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import SocialIcons from '@/components/social-icons';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'Why Custom', href: '/#why-custom' },
  { label: 'Plans', href: '/#pricing-section' },
  { label: 'Terms', href: '/terms' },
];

export default function StudioShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const smsLink = `sms:+12055832556?body=${encodeURIComponent("Hello! I'm inquiring about GrowShare Custom Websites.")}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF9] text-[#1C1917]">
      <header className="sticky top-0 z-40 w-full bg-[#FAFAF9]/95 backdrop-blur-md border-b border-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 no-underline hover:opacity-80 transition-opacity"
          >
            <Image
              src="/logo-updated.png"
              alt="GrowShare Web Studio"
              width={220}
              height={55}
              className="h-9 sm:h-11 w-auto object-contain select-none"
              priority
            />
            <span className="hidden md:inline-block font-mono text-[9.5px] uppercase tracking-[0.22em] font-bold text-[#064E3B] bg-[#F0FDF4] border border-emerald-200 px-2.5 py-1">
              Web Studio
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="flex items-center gap-1 sm:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === '/terms' && pathname === '/terms';
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'px-2.5 sm:px-4 py-2 font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.18em] font-bold transition-colors no-underline rounded-none border',
                    isActive
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-transparent text-stone-600 border-transparent hover:text-[#1C1917] hover:border-stone-300 hover:bg-white'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <a
              href="https://www.growsharecapital.org"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.18em] font-bold bg-[#064E3B] text-white hover:bg-[#043D2E] border border-[#043D2E] transition-colors no-underline rounded-none ml-1"
            >
              <span>Main Platform</span>
              <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#F6F5F1] border-t border-stone-300 text-[#1C1917]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-stone-300/80">
            <div className="md:col-span-5 space-y-4">
              <Link href="/" className="inline-block">
                <Image
                  src="/logo-updated.png"
                  alt="GrowShare Capital LLC"
                  width={180}
                  height={45}
                  className="h-8 sm:h-9 w-auto object-contain"
                />
              </Link>
              <p className="text-xs font-serif text-stone-600 leading-relaxed max-w-sm m-0">
                Custom Next.js web engineering and managed Google Cloud Run hosting operated by GrowShare Capital LLC.
              </p>
              <SocialIcons iconClassName="opacity-80 hover:opacity-100 transition-all text-stone-600 hover:text-[#1C1917]" />
            </div>

            <div className="md:col-span-4 space-y-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-stone-400 font-bold block">
                Web Studio
              </span>
              <nav className="flex flex-col space-y-2 font-mono text-[11px] uppercase tracking-wider text-stone-600">
                <Link href="/#why-custom" className="hover:text-[#1C1917] no-underline">
                  Why Custom Code
                </Link>
                <Link href="/#pricing-section" className="hover:text-[#1C1917] no-underline">
                  Monthly Plans
                </Link>
                <Link href="/terms" className="hover:text-[#1C1917] no-underline">
                  Hosting Agreement
                </Link>
                <a
                  href="mailto:info@growsharecapital.org?subject=Requesting%20a%20Sample%20Website"
                  className="hover:text-[#1C1917] no-underline"
                >
                  Request a Sample
                </a>
              </nav>
            </div>

            <div className="md:col-span-3 space-y-3">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-stone-400 font-bold block">
                GrowShare Capital
              </span>
              <nav className="flex flex-col space-y-2 font-mono text-[11px] uppercase tracking-wider text-stone-600">
                <a
                  href="https://www.growsharecapital.org"
                  className="hover:text-[#064E3B] font-bold text-[#064E3B] no-underline"
                >
                  Main Platform ↗
                </a>
                <a
                  href="https://www.growsharecapital.org/agriculture"
                  className="hover:text-[#1C1917] no-underline"
                >
                  Regional Pools ↗
                </a>
                <a
                  href="https://www.growsharecapital.org/contact"
                  className="hover:text-[#1C1917] no-underline"
                >
                  Contact Desk ↗
                </a>
                <a
                  href="mailto:info@growsharecapital.org"
                  className="hover:text-[#1C1917] no-underline"
                >
                  info@growsharecapital.org
                </a>
              </nav>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-stone-500">
            <p className="m-0 text-center sm:text-left">
              EST. 2022 • © 2026 GrowShare Capital LLC • Memphis, TN
            </p>
            <div className="flex items-center gap-6">
              <a
                href="https://www.growsharecapital.org/privacy"
                className="hover:text-stone-950 no-underline"
              >
                Privacy Policy
              </a>
              <Link href="/terms" className="hover:text-stone-950 no-underline">
                Hosting Agreement
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={smsLink}
        aria-label="Text GrowShare Web Studio Support"
        className="fixed bottom-6 right-4 z-[60] flex items-center gap-3 bg-stone-900 text-[#FFFCF5] p-4 rounded-full shadow-2xl hover:bg-[#D4AF37] hover:text-stone-900 hover:-translate-y-1 transition-all duration-300 group border border-stone-800 hover:border-[#D4AF37] no-underline"
      >
        <img
          src="https://img.icons8.com/?size=100&id=dedW3z8Z8NWf&format=png&color=000000"
          alt="SMS Support"
          className="w-5 h-5 brightness-0 invert group-hover:invert-0 transition-all duration-300"
        />
        <span className="hidden md:block font-sans text-xs font-bold tracking-[0.15em] uppercase whitespace-nowrap">
          Text (205) 583-2556
        </span>
      </a>
    </div>
  );
}
