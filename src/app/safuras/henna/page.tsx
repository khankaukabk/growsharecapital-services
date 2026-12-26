'use client';

import React from 'react';
import Link from 'next/link';
import { Image as ImageIcon, QrCode, Instagram, Facebook, ArrowLeft, CalendarHeart, Sparkles } from 'lucide-react';

// --- Social QR Codes for the Cover Page (Auto-Generated!) ---
const SOCIAL_QR_IMAGES = {
  instagram: 'https://quickchart.io/qr?text=https://www.instagram.com/henna_art_by_safura&size=400',
  facebook: 'https://quickchart.io/qr?text=https://www.facebook.com/henna.safura&size=400',
};

// --- Lookbook Images ---
const PAGE_5_PART1_IMAGES = [
  'https://i.imgur.com/82jtoyt.jpeg',
  'https://i.imgur.com/HC5SmyZ.jpeg',
  'https://i.imgur.com/barDWMs.jpeg',
  'https://i.imgur.com/t2Vi9ez.jpeg'
];
const PAGE_5_PART2_IMAGES = [
  'https://i.imgur.com/i3OE6IC.png',
  'https://i.imgur.com/MKOka5Y.png',
  'https://i.imgur.com/9ULFvYN.png',
  'https://i.imgur.com/04llZ1Q.png'
];

const PAGE_10_PART1_IMAGES = [
  'https://i.imgur.com/Jt2ZHJ5.jpeg',
  'https://i.imgur.com/TEbiTyn.jpeg',
  'https://i.imgur.com/OFpdLsW.jpeg',
  'https://i.imgur.com/JYbL9M7.jpeg'
];
const PAGE_10_PART2_IMAGES = [
  'https://i.imgur.com/aT30gGr.jpeg',
  'https://i.imgur.com/0XAxCMi.jpeg',
  'https://i.imgur.com/KWQAYrt.png',
  'https://i.imgur.com/LJjoeVU.png'
];

const PAGE_15_PART1_IMAGES = [
  'https://i.imgur.com/Oam0iyk.jpeg',
  'https://i.imgur.com/rGT8rFk.jpeg',
  'https://i.imgur.com/Vo5zQSd.jpeg',
  'https://i.imgur.com/MUGPlPc.jpeg'
];
const PAGE_15_PART2_IMAGES = [
  'https://i.imgur.com/br0tCjw.jpeg',
  'https://i.imgur.com/YnrQ49Q.png',
  'https://i.imgur.com/LZpBz0R.png',
  'https://i.imgur.com/svsCD04.png'
];


// --- Reusable UI Components ---

// 1. The Cover Page Component
const CoverPage = () => (
  <div className="w-full max-w-[816px] bg-white shadow-2xl mx-auto mt-4 mb-12 md:mb-16 relative flex flex-col min-h-[85vh] md:min-h-[1056px] border-[8px] md:border-[16px] border-[#FAF9F6] print:shadow-none print:m-0 print:w-full print:max-w-none print:h-screen print:min-h-screen print:border-[12px] print:break-after-page print:break-inside-avoid print:overflow-hidden">
    <div className="flex-grow flex flex-col items-center justify-center p-6 md:p-10 text-center">

      <h1 className="text-4xl md:text-6xl font-serif text-stone-900 mb-4 md:mb-6 tracking-widest uppercase leading-tight mt-6 md:mt-8">
        Henna Art<br />
        <span className="italic font-light text-[#8A3A3A] text-3xl md:text-4xl lowercase tracking-wider pr-2 md:pr-3">by</span>Safura
      </h1>

      <div className="w-16 md:w-24 h-[1px] bg-[#8A3A3A] mb-6 md:mb-8"></div>

      <p className="text-stone-500 font-sans uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs mb-8 md:mb-10 px-4">
        Official Design Lookbook &amp; Services
      </p>

      {/* Editorial Hero Image */}
      <div className="w-full max-w-[280px] md:max-w-[340px] aspect-[4/5] bg-[#FAF9F6] p-4 flex flex-col items-center justify-center border border-stone-100 shadow-sm relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://i.imgur.com/CeRmWxo.png"
          alt="Henna Art by Safura Cover"
          className="w-full h-full object-contain relative z-10"
        />
      </div>

      {/* Posh Social QR Section */}
      <div className="mt-8 md:mt-10 pt-6 md:pt-8 border-t border-stone-100 flex items-center justify-center gap-8 md:gap-16 w-full max-w-[340px]">
        {/* Instagram QR */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white border border-stone-200 p-1.5 mb-2 md:mb-3 shadow-sm flex items-center justify-center">
            {SOCIAL_QR_IMAGES.instagram ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={SOCIAL_QR_IMAGES.instagram} alt="Instagram QR" className="w-full h-full object-contain" />
            ) : (
              <QrCode className="w-5 h-5 opacity-20 stroke-[1.5]" />
            )}
          </div>
          <Instagram className="w-3 h-3 md:w-4 md:h-4 text-stone-400 mb-1.5 stroke-[1.5]" />
          <span className="text-[7px] md:text-[8px] uppercase tracking-[0.25em] text-stone-500">Instagram</span>
        </div>

        {/* Facebook QR */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-white border border-stone-200 p-1.5 mb-2 md:mb-3 shadow-sm flex items-center justify-center">
            {SOCIAL_QR_IMAGES.facebook ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={SOCIAL_QR_IMAGES.facebook} alt="Facebook QR" className="w-full h-full object-contain" />
            ) : (
              <QrCode className="w-5 h-5 opacity-20 stroke-[1.5]" />
            )}
          </div>
          <Facebook className="w-3 h-3 md:w-4 md:h-4 text-stone-400 mb-1.5 stroke-[1.5]" />
          <span className="text-[7px] md:text-[8px] uppercase tracking-[0.25em] text-stone-500">Facebook</span>
        </div>
      </div>

    </div>
    <footer className="py-4 md:py-6 text-center text-[8px] md:text-[9px] font-sans text-stone-400 uppercase tracking-[0.2em] md:tracking-[0.3em] px-4">
      Hoover, Alabama &nbsp;|&nbsp; Established 2024
    </footer>
  </div>
);

// 2. The Elegant Welcome Letter Page Component
const WelcomePage = () => (
  <div className="w-full max-w-[816px] bg-white shadow-2xl mx-auto mb-12 md:mb-16 relative flex flex-col min-h-[85vh] md:min-h-[1056px] print:shadow-none print:m-0 print:w-full print:max-w-none print:h-screen print:min-h-screen print:break-after-page print:break-inside-avoid print:overflow-hidden">

    <header className="bg-white pt-10 md:pt-12 pb-4 md:pb-6 px-6 md:px-10 text-center flex flex-col items-center">
      <h1 className="text-2xl md:text-3xl font-serif text-stone-900 mb-3 md:mb-4 tracking-widest uppercase leading-snug">
        Welcome to Henna Art <br className="block md:hidden" /> <span className="text-[#8A3A3A] italic font-light lowercase tracking-wider pr-1">by</span> Safura
      </h1>
      <div className="w-12 md:w-16 h-[1px] bg-[#8A3A3A] mb-2"></div>
    </header>

    <main className="px-6 md:px-16 pb-8 flex-grow flex flex-col justify-center">
      <div className="max-w-2xl mx-auto w-full">

        <p className="text-stone-600 text-sm md:text-[13px] leading-relaxed mb-6 text-center italic font-serif">
          Thank you for choosing me to be a part of your celebrations, special moments, or everyday glam. I specialize in creating elegant, bespoke henna designs, ranging from delicate minimalist touches to intricate traditional artwork. <strong className="text-[#8A3A3A]">I am also happy to create fully customized designs of your choice to match your exact vision.</strong> My goal is to provide a luxurious, relaxing experience and beautiful, lasting body art that you will absolutely love.
        </p>

        <div className="mt-6 md:mt-8">
          <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-stone-800 mb-3 border-b border-stone-200 pb-2">
            Pricing At A Glance
          </h3>
          <p className="text-stone-600 text-sm md:text-[13px] leading-relaxed mb-3">
            To make your styling experience smooth, my catalog is divided into three simple collections. <strong>Please note: adult designs start at $10, and kids/children designs start at $5.</strong>
          </p>
          <ul className="text-stone-600 text-sm md:text-[13px] leading-relaxed space-y-3 mb-3">
            <li><strong className="text-[#8A3A3A] font-bold tracking-wide">The $5 Collection (Kids Only):</strong> Petite, delicate, and beautifully minimalist motifs perfect for children.</li>
            <li><strong className="text-[#8A3A3A] font-bold tracking-wide">The $10 Collection (Adults Start Here):</strong> Perfect for a quick, eye-catching everyday look.</li>
            <li><strong className="text-[#8A3A3A] font-bold tracking-wide">The $15 Collection:</strong> Intricate details with wider, elegant coverage.</li>
          </ul>
          <p className="text-stone-500 text-[10px] md:text-[11px] italic font-serif">(Custom quotes available upon request for heavy bridal pieces or fully customized designs).</p>
        </div>

        <div className="mt-6 md:mt-8">
          <h3 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-stone-800 mb-3 border-b border-stone-200 pb-2">
            The Safura Standard
          </h3>
          <ul className="text-stone-600 text-sm md:text-[13px] leading-relaxed space-y-3">
            <li><strong className="text-stone-800 font-serif font-semibold tracking-wide">100% Natural:</strong> I strictly use natural, chemical-free henna paste that is safe and gentle on the skin.</li>
            <li><strong className="text-stone-800 font-serif font-semibold tracking-wide">The Perfect Stain:</strong> Natural henna requires time to breathe. Your design will peak to its rich, dark color 24 to 48 hours after application.</li>
            <li><strong className="text-stone-800 font-serif font-semibold tracking-wide">Modesty &amp; Privacy:</strong> As I strictly observe Purdah, I kindly and respectfully request that no men be present in the room or area while I am working.</li>
          </ul>
        </div>

        <div className="mt-8 md:mt-10 text-center">
          <p className="text-stone-600 text-sm md:text-[13px] leading-relaxed italic font-serif mb-6">
            Please feel free to browse the lookbook to find your perfect design. If you have a custom idea in mind, I would love to bring it to life!
          </p>
          <p className="text-stone-800 text-[11px] md:text-[13px] uppercase tracking-widest mb-1">With love and art,</p>
          <h2 className="font-serif text-3xl italic text-[#8A3A3A] mb-2">Safura</h2>
        </div>

      </div>
    </main>

    <footer className="mt-auto border-t border-stone-100 pt-6 pb-6 px-4 md:px-10 bg-white flex flex-col items-center relative">
      <div className="flex flex-wrap justify-center gap-4 md:gap-10 mb-4">
        <a href="https://www.instagram.com/henna_art_by_safura?igsh=Nm8zOTNsb3NpanR0&utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-stone-500 hover:text-[#8A3A3A] transition-colors">
          <Instagram className="w-4 h-4 stroke-[1.5]" />
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest">@henna_art_by_safura</span>
        </a>
        <a href="https://www.facebook.com/henna.safura" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-stone-500 hover:text-[#8A3A3A] transition-colors">
          <Facebook className="w-4 h-4 stroke-[1.5]" />
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest">fb.com/henna.safura</span>
        </a>
      </div>
      <div className="w-full text-center mt-2">
        <span className="text-[8px] md:text-[9px] font-sans text-stone-400 uppercase tracking-[0.2em]">Hoover, AL &nbsp;|&nbsp; (205) 616-2945</span>
      </div>
    </footer>
  </div>
);

// 3. The Standard Catalog Pages
const CatalogPage = ({ title, subtitle, children }: { title: string, subtitle: string, children: React.ReactNode }) => (
  <div className="w-full max-w-[816px] bg-white shadow-2xl mx-auto mb-12 md:mb-16 relative flex flex-col min-h-[85vh] md:min-h-[1056px] print:shadow-none print:m-0 print:w-full print:max-w-none print:h-screen print:min-h-screen print:break-after-page print:break-inside-avoid print:overflow-hidden">

    <header className="bg-white pt-10 md:pt-12 pb-6 md:pb-8 px-6 md:px-10 text-center flex flex-col items-center">
      <h1 className="text-2xl md:text-4xl font-serif text-stone-900 mb-4 md:mb-6 tracking-widest uppercase">
        Henna Art <br className="block md:hidden" /> <span className="text-[#8A3A3A] italic font-light lowercase tracking-wider pr-1 md:pr-2">by</span> Safura
      </h1>

      <div className="w-12 md:w-16 h-[1px] bg-[#8A3A3A] mb-4 md:mb-6"></div>

      <h2 className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-stone-800 mb-2">{title}</h2>
      <p className="text-stone-500 font-serif italic text-sm md:text-[13px]">{subtitle}</p>
    </header>

    <main className="px-4 md:px-10 pb-6 flex-grow">
      {children}
    </main>

    <footer className="mt-auto border-t border-stone-100 pt-6 pb-6 px-4 md:px-10 bg-white flex flex-col items-center relative">
      <div className="flex flex-wrap justify-center gap-4 md:gap-10 mb-4">
        <a href="https://www.instagram.com/henna_art_by_safura?igsh=Nm8zOTNsb3NpanR0&utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-stone-500 hover:text-[#8A3A3A] transition-colors">
          <Instagram className="w-4 h-4 stroke-[1.5]" />
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest">@henna_art_by_safura</span>
        </a>
        <a href="https://www.facebook.com/henna.safura" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-stone-500 hover:text-[#8A3A3A] transition-colors">
          <Facebook className="w-4 h-4 stroke-[1.5]" />
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest">fb.com/henna.safura</span>
        </a>
      </div>

      <div className="w-full text-center mt-2">
        <span className="text-[8px] md:text-[9px] font-sans text-stone-400 uppercase tracking-[0.2em]">Hoover, AL &nbsp;|&nbsp; (205) 616-2945</span>
      </div>
    </footer>
  </div>
);

// --- High-End Lookbook Photo Grid ---
const PhotoGrid = ({ images, altBase }: { images?: string[], altBase: string }) => {
  const slots = [0, 1, 2, 3];

  return (
    <div className="grid grid-cols-2 gap-2 md:gap-4 h-full">
      {slots.map((i) => (
        <div key={i} className="aspect-[4/5] bg-[#FAF9F6] border border-stone-100 flex flex-col items-center justify-center text-stone-300 relative p-2 md:p-3 overflow-hidden">

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="text-[80px] md:text-[140px] font-serif text-stone-200/60 font-bold">0{i + 1}</span>
          </div>

          {images && images[i] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={images[i]}
              alt={`${altBase} Design ${i + 1}`}
              className="w-full h-full object-contain relative z-10"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center">
              <ImageIcon className="w-6 h-6 md:w-8 md:h-8 mb-2 opacity-40 text-stone-400" />
              <span className="text-[8px] md:text-[9px] uppercase tracking-[0.2em] text-stone-500">Design 0{i + 1}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};


export default function HennaCatalogPages() {
  return (
    <div className="min-h-screen bg-[#EFECE6] py-6 md:py-10 font-sans text-stone-900 selection:bg-[#8A3A3A] selection:text-white print:bg-white print:py-0 relative pb-28">

      {/* --- CSS INJECTION TO HIDE GLOBAL LAYOUT & FORMAT PRINT --- */}
      <style dangerouslySetInnerHTML={{
        __html: `
        html { scroll-behavior: smooth; }
        body > header, body > footer, body > nav, #main-header, #site-footer { display: none !important; }
        @media print {
          html, body { 
            background-color: white !important; 
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            margin: 0 !important;
            padding: 0 !important;
          }
          @page { 
            margin: 0; 
            size: letter portrait; 
          }
        }
      `}} />

      {/* --- SPLIT FLOATING ACTION BUTTONS --- */}
      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none print:hidden">
        <div className="pointer-events-auto flex w-full max-w-md bg-white p-1.5 rounded-full shadow-[0_10px_40px_-10px_rgba(138,58,58,0.3)] border border-stone-200">

          {/* Option 1: Live Event Waitlist */}
          <Link
            href="/safuras/waitlist"
            className="flex-1 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 bg-[#8A3A3A] text-white py-3 md:py-4 rounded-full hover:bg-stone-900 transition-all duration-300 font-sans text-[8px] md:text-[10px] uppercase tracking-[0.1em] md:tracking-[0.15em] font-bold text-center"
          >
            <Sparkles className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span>Join Waitlist</span>
          </Link>

          {/* Option 2: Future Event Booking */}
          <Link
            href="/safuras/booking"
            className="flex-1 flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 bg-transparent text-stone-700 py-3 md:py-4 rounded-full hover:bg-stone-50 transition-all duration-300 font-sans text-[8px] md:text-[10px] uppercase tracking-[0.1em] md:tracking-[0.15em] font-bold text-center"
          >
            <CalendarHeart className="w-3.5 h-3.5 md:w-4 md:h-4 text-stone-400" />
            <span>Book Event</span>
          </Link>

        </div>
      </div>

      {/* --- BACK BUTTON --- */}
      <div className="fixed top-4 left-4 md:top-8 md:left-8 z-50 print:hidden">
        <Link href="/" className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-md border border-stone-200 text-stone-800 hover:bg-white transition-all duration-300 shadow-md">
          <ArrowLeft size={20} className="md:w-6 md:h-6" />
        </Link>
      </div>

      <CoverPage />
      <WelcomePage />

      <CatalogPage
        title="$5 Collection (Kids Only)"
        subtitle="Petite, delicate motifs reserved exclusively for children."
      >
        <PhotoGrid images={PAGE_5_PART1_IMAGES} altBase="$5 Henna" />
      </CatalogPage>

      <CatalogPage
        title="$5 Collection (Kids Only)"
        subtitle="Petite, delicate motifs reserved exclusively for children."
      >
        <PhotoGrid images={PAGE_5_PART2_IMAGES} altBase="$5 Henna" />
      </CatalogPage>

      <CatalogPage
        title="$10 Collection"
        subtitle="Perfect for a quick, eye-catching everyday look."
      >
        <PhotoGrid images={PAGE_10_PART1_IMAGES} altBase="$10 Henna" />
      </CatalogPage>

      <CatalogPage
        title="$10 Collection"
        subtitle="Perfect for a quick, eye-catching everyday look."
      >
        <PhotoGrid images={PAGE_10_PART2_IMAGES} altBase="$10 Henna" />
      </CatalogPage>

      <CatalogPage
        title="$15 Collection"
        subtitle="Intricate details with wider elegant coverage."
      >
        <PhotoGrid images={PAGE_15_PART1_IMAGES} altBase="$15 Henna" />
      </CatalogPage>

      <CatalogPage
        title="$15 Collection"
        subtitle="Intricate details with wider elegant coverage."
      >
        <PhotoGrid images={PAGE_15_PART2_IMAGES} altBase="$15 Henna" />
      </CatalogPage>

    </div>
  );
}