// File: src/app/client-page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Paintbrush,
  CheckCircle2,
  Compass,
} from 'lucide-react';

export default function ServicesHomeClient() {
  return (
    <div className="bg-[#FAFAF9] text-[#1C1917] font-sans selection:bg-stone-300 selection:text-stone-950 antialiased w-full max-w-[100vw] overflow-x-clip box-border">
      <section className="bg-[#FAFAF9] pt-8 pb-12 sm:pt-14 sm:pb-18 px-4 sm:px-6 border-b border-stone-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between border-b border-stone-300/80 pb-4 mb-8 md:mb-12 gap-2">
            <div className="flex items-center gap-2 text-[10.5px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#064E3B]">
              <span className="h-2 w-2 bg-[#064E3B] shrink-0 inline-block" />
              <span>GrowShare Services Studio</span>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-stone-400 uppercase font-bold">
              Digital Engineering &amp; Artisan Studio
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 lg:gap-14 items-end">
            <div className="lg:col-span-8 min-w-0">
              <h1 className="text-[2.2rem] sm:text-6xl lg:text-[5.2rem] font-serif font-light tracking-tight text-stone-950 leading-[1.06] md:leading-[0.96] m-0">
                Custom Web Builds <br />
                <span className="italic text-stone-400">&amp; Studio Services.</span>
              </h1>
            </div>

            <div className="lg:col-span-4 lg:pb-2 space-y-4 lg:border-l lg:border-stone-300 lg:pl-8 min-w-0">
              <p className="text-[14.5px] sm:text-sm text-stone-600 font-light leading-relaxed m-0 font-serif">
                Explore flat-rate{' '}
                <strong className="font-semibold text-stone-950">
                  custom Next.js websites and managed hosting
                </strong>{' '}
                for small businesses, alongside{' '}
                <strong className="font-semibold text-[#064E3B]">
                  Safura&apos;s Bakery, Henna appointments, and Art
                </strong>.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  href="/web-development"
                  className="group inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] font-bold bg-[#1C1917] text-white py-3.5 px-3 hover:bg-[#064E3B] transition-colors no-underline rounded-none text-center"
                >
                  <span>Web Plans</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/safuras"
                  className="inline-flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.15em] font-bold bg-white text-stone-950 py-3.5 px-3 hover:bg-stone-100 transition-colors border border-stone-300 hover:border-stone-950 no-underline rounded-none text-center"
                >
                  <span>Safura&apos;s</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#064E3B] shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white border-b border-stone-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] font-bold text-stone-500">
              Service 01 // Digital Engineering
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-[#064E3B]">
              Plans From $35 / Month
            </span>
          </div>

          <div className="bg-white border border-stone-300 overflow-hidden shadow-xs grid lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative bg-[#1C1917] border-b lg:border-b-0 lg:border-r border-stone-300 min-h-[260px]">
              <Image
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200"
                alt="Custom Web Development & Cloud Run Hosting"
                fill
                unoptimized
                priority
                className="object-cover opacity-90"
              />
              <div className="absolute top-4 left-4 bg-[#1C1917] text-white border border-stone-700 text-[9.5px] font-mono uppercase tracking-widest font-bold px-3 py-1.5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-[#D4AF37] inline-block" />
                <span>Custom Builds • Open Now</span>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#064E3B]">
                  <Code2 className="w-4 h-4 stroke-[1.75]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-bold">
                    Managed Next.js &amp; Cloud Run Infrastructure
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-light text-stone-950 m-0 leading-tight">
                  Custom Websites &amp; Managed Hosting
                </h2>

                <p className="text-sm font-serif text-stone-600 leading-relaxed m-0">
                  Skip template builders and fragile plugin stacks. Our engineers design, host, and maintain custom Next.js websites, checkout portals, and business platforms for a predictable flat monthly rate.
                </p>

                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  <div className="bg-[#FAFAF9] border border-stone-200 p-3.5 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-[#064E3B] block">
                      01
                    </span>
                    <h3 className="font-serif text-sm font-medium text-stone-950 m-0">
                      Custom Next.js Code
                    </h3>
                    <p className="font-serif text-xs text-stone-500 m-0 leading-snug">
                      Mobile-first React builds engineered directly for your brand.
                    </p>
                  </div>
                  <div className="bg-[#FAFAF9] border border-stone-200 p-3.5 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-[#064E3B] block">
                      02
                    </span>
                    <h3 className="font-serif text-sm font-medium text-stone-950 m-0">
                      Cloud Run Hosting
                    </h3>
                    <p className="font-serif text-xs text-stone-500 m-0 leading-snug">
                      SSL, domain setup, monthly health checks, and content updates included.
                    </p>
                  </div>
                  <div className="bg-[#FAFAF9] border border-stone-200 p-3.5 space-y-1">
                    <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-[#064E3B] block">
                      03
                    </span>
                    <h3 className="font-serif text-sm font-medium text-stone-950 m-0">
                      Payments &amp; Portals
                    </h3>
                    <p className="font-serif text-xs text-stone-500 m-0 leading-snug">
                      Optional Stripe checkouts, booking forms, and database workflows.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/web-development"
                  className="group inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] font-bold bg-[#1C1917] text-white px-6 py-3.5 hover:bg-[#064E3B] border border-[#1C1917] hover:border-[#064E3B] transition-colors no-underline rounded-none"
                >
                  <span>View Pricing &amp; Subscribe</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/web-development/terms"
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] font-bold text-stone-600 hover:text-stone-950 no-underline"
                >
                  <span>Hosting Agreement</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-[#EFECE6] border-b border-stone-300">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] font-bold text-stone-500">
              Service 02 // Artisan Studio
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest font-bold text-[#8A3A3A]">
              Bakery • Henna • Fine Art
            </span>
          </div>

          <div className="bg-white border border-stone-300 overflow-hidden shadow-xs p-6 sm:p-10">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-[#8A3A3A]">
                  <Paintbrush className="w-4 h-4 stroke-[1.75]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-bold">
                    Safura&apos;s Studio Collection
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-light text-stone-950 m-0 leading-tight">
                  Safura&apos;s Bakery, Henna &amp; Art
                </h2>

                <p className="text-sm font-serif text-stone-600 leading-relaxed m-0">
                  Small-batch artisan baked goods, natural bridal and event henna appointments, live event waitlist check-in, and original studio artwork.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/safuras"
                    className="group inline-flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] font-bold bg-[#1C1917] text-white px-6 py-3.5 hover:bg-[#8A3A3A] transition-colors no-underline rounded-none"
                  >
                    <span>Enter Safura&apos;s Studio</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37] transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link
                    href="/safuras/bakery"
                    className="inline-flex items-center justify-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] font-bold bg-[#FAFAF9] text-stone-950 px-5 py-3.5 hover:bg-stone-100 border border-stone-300 hover:border-stone-950 transition-colors no-underline rounded-none"
                  >
                    <span>Artisan Bakery</span>
                  </Link>
                  <Link
                    href="/safuras/booking"
                    className="inline-flex items-center justify-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.16em] font-bold bg-[#FAFAF9] text-stone-950 px-5 py-3.5 hover:bg-stone-100 border border-stone-300 hover:border-stone-950 transition-colors no-underline rounded-none"
                  >
                    <span>Book Henna</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                {[
                  { title: "Safura's Bakery", desc: 'Small-batch cakes, pastries, and custom event orders.', href: '/safuras/bakery' },
                  { title: 'Henna & Live Waitlist', desc: 'Private party bookings and live on-site line check-in.', href: '/safuras/henna' },
                  { title: 'Original Art Gallery', desc: 'Canvas works and custom studio commissions.', href: '/safuras/art' },
                ].map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group bg-[#FAFAF9] border border-stone-200 hover:border-stone-900 p-4 flex items-center justify-between gap-3 transition-colors no-underline text-[#1C1917]"
                  >
                    <div>
                      <h3 className="font-serif text-base font-medium text-stone-950 group-hover:text-[#8A3A3A] m-0">
                        {card.title}
                      </h3>
                      <p className="font-serif text-xs text-stone-500 m-0 mt-0.5">{card.desc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-stone-950 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 sm:px-6 bg-[#F0FDF4]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <Compass className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm font-serif text-stone-700 m-0 leading-relaxed">
              Looking for <strong className="text-stone-950">Alabama or Tennessee Zabiha Halal Beef &amp; Whole Lamb Pools</strong>? Reservations live on our main agriculture platform with $0 due upfront.
            </p>
          </div>
          <a
            href="https://www.growsharecapital.org/agriculture"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest font-bold text-[#064E3B] hover:text-stone-950 transition-colors shrink-0 no-underline"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Visit growsharecapital.org</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </div>
  );
}
