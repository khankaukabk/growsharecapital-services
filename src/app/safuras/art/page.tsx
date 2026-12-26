'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, MapPin, Palette, MessageCircle, Brush, Sparkles } from 'lucide-react';

const ART_PORTFOLIO = [
  "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200",
  "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=1200",
  "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200",
  "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200",
  "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?q=80&w=1200",
  "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?q=80&w=1200"
];

export default function SafuraArtPage() {
  return (
    <div className="bg-[#FFFDFD] min-h-screen text-[#2B120A] selection:bg-[#D48F85] selection:text-white font-sans">
      
      {/* Mobile-Friendly Back Button */}
      <div className="absolute top-6 left-4 md:top-10 md:left-10 z-50">
          <Link href="/safuras" className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-md border border-[#2B120A]/10 text-[#2B120A] hover:bg-white transition-all shadow-sm">
              <ArrowLeft size={18} />
          </Link>
      </div>

      {/* HERO SECTION */}
      <section className="relative w-full pt-32 pb-16 md:pt-40 md:pb-24 flex flex-col items-center justify-center text-center px-4">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-[#D48F85]/30 bg-[#FDF5F5] rounded-full shadow-sm">
            <Palette className="w-3 h-3 text-[#D48F85]" />
            <p className="text-[#8C6A64] text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold">
                Original Canvas & Paint
            </p>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-[#2B120A] mb-6 leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            The Art Gallery
        </h1>
        
        <p className="text-sm md:text-lg text-[#8C6A64] font-light max-w-2xl mx-auto leading-relaxed mb-10">
            Original paintings and bespoke canvas commissions. Work directly with Safura to curate a piece that perfectly complements your home's unique aesthetic.
        </p>

        <div className="w-24 h-[1px] bg-[#D48F85]/50"></div>
      </section>

      {/* GALLERY GRID */}
      <section className="px-4 md:px-12 pb-24 max-w-[1600px] mx-auto">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6 space-y-4 md:space-y-6">
            {ART_PORTFOLIO.map((img, idx) => (
                <div key={idx} className="break-inside-avoid relative group overflow-hidden rounded-[4px] bg-[#EAE5DE] shadow-sm">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                        src={img} 
                        alt={`Safura Art ${idx + 1}`} 
                        className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
            ))}
        </div>
      </section>

      {/* THE COMMISSION PROCESS */}
      <section className="py-20 bg-[#FDF5F5] border-y border-[#2B120A]/5">
        <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-12">
                <h2 className="text-[11px] tracking-[0.4em] uppercase text-[#8C6A64] mb-3 font-bold">How it Works</h2>
                <h3 className="text-3xl md:text-5xl text-[#2B120A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>The Commission Process</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
                <div className="bg-white p-8 border border-[#2B120A]/5 text-center shadow-sm rounded-[4px]">
                    <div className="w-10 h-10 bg-[#D48F85]/10 rounded-full flex items-center justify-center text-[#D48F85] mx-auto mb-4 font-serif text-lg italic">1</div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-3 text-[#2B120A]">Consultation</h4>
                    <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed">We discuss your vision, color palette, dimensions, and the space where the artwork will live.</p>
                </div>
                <div className="bg-white p-8 border border-[#2B120A]/5 text-center shadow-sm rounded-[4px]">
                    <div className="w-10 h-10 bg-[#D48F85]/10 rounded-full flex items-center justify-center text-[#D48F85] mx-auto mb-4 font-serif text-lg italic">2</div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-3 text-[#2B120A]">The Creation</h4>
                    <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed">Safura brings the concept to life on premium canvas using high-quality acrylics or oils.</p>
                </div>
                <div className="bg-white p-8 border border-[#2B120A]/5 text-center shadow-sm rounded-[4px]">
                    <div className="w-10 h-10 bg-[#D48F85]/10 rounded-full flex items-center justify-center text-[#D48F85] mx-auto mb-4 font-serif text-lg italic">3</div>
                    <h4 className="font-bold text-sm uppercase tracking-wider mb-3 text-[#2B120A]">Delivery</h4>
                    <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed">Your bespoke artwork is carefully packaged and safely delivered directly to your home.</p>
                </div>
            </div>
        </div>
      </section>

      {/* FOOTER / CTA */}
      <section className="py-20 bg-[#2B120A] text-[#FDF5F5] text-center px-4">
        <div className="max-w-2xl mx-auto">
            <Brush className="w-8 h-8 text-[#D48F85] mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Commission an Original</h2>
            <p className="text-[#D48F85] text-sm md:text-base mb-10 font-light leading-relaxed">
                Ready to elevate your space? Send a message to discuss your ideas, sizing, and pricing for a custom painting.
            </p>
            <a 
                href="https://wa.me/12144736888" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full md:w-auto bg-[#D48F85] text-white px-8 py-4 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-[#C08A82] transition-colors shadow-lg hover:-translate-y-0.5 duration-300"
            >
                <MessageCircle className="w-4 h-4 md:w-5 md:h-5" /> Inquire on WhatsApp
            </a>
        </div>
      </section>

    </div>
  );
}
