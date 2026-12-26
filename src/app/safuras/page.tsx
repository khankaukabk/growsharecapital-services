import Link from "next/link";
import {
    ArrowLeft, ArrowRight, MapPin, ChefHat, Palette, PenTool,
    Sparkles, Heart, Star, ShieldCheck, MessageCircle, Handshake
} from "lucide-react";

export default function SafurasStudioLanding() {
    return (
        <div className="bg-[#FFFDFD] min-h-screen text-[#2B120A] selection:bg-[#D48F85] selection:text-white font-sans overflow-x-hidden relative">

            {/* --- CSS INJECTION TO HIDE GLOBAL LAYOUT & LOAD FONTS --- */}
            <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&family=Montserrat:wght@200;300;400;500;600&family=Pinyon+Script&display=swap" rel="stylesheet" />
            <style dangerouslySetInnerHTML={{
                __html: `
                html { scroll-behavior: smooth; }
                body > header, body > footer, body > nav, #main-header, #site-footer { display: none !important; }
            `}} />

            {/* --- BACK BUTTON (Mobile Optimized Touch Target & Safe Area) --- */}
            <div className="absolute top-8 left-4 md:top-10 md:left-10 z-50">
                <Link href="/" className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all duration-300 shadow-sm">
                    <ArrowLeft size={20} className="md:w-6 md:h-6" />
                </Link>
            </div>

            {/* 1. HERO SECTION - Height optimized for mobile so content peeks above the fold */}
            <section className="relative w-full min-h-[60vh] md:min-h-[70vh] flex flex-col items-center justify-center bg-[#2B120A] overflow-hidden py-20">
                {/* Clean, solid luxury background with a smooth gradient fade to the next section */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDFD] via-[#2B120A] to-[#1A0B06] z-10" />

                <div className="relative z-20 container mx-auto px-4 md:px-6 text-center mt-12 md:mt-10">
                    <div className="inline-flex items-center gap-2 mb-5 md:mb-6 px-4 py-2 md:px-5 md:py-2.5 border border-[#D48F85]/30 bg-[#D48F85]/10 backdrop-blur-md rounded-full shadow-sm">
                        <MapPin className="w-3 h-3 text-[#D48F85]" />
                        <p className="text-[#D48F85] text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold">
                            Based in Hoover, Alabama
                        </p>
                    </div>

                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-[#FDF5F5] mb-4 md:mb-5 leading-[1.1] md:leading-none drop-shadow-sm px-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Safura's <br className="md:hidden" /> Creative Studio
                    </h1>

                    <p className="text-base md:text-2xl text-[#D48F85] font-light max-w-2xl mx-auto leading-relaxed px-4 italic" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        Master of Multiple Mediums. Artistry in Flour, Henna, and Canvas.
                    </p>
                </div>
            </section>

            {/* 2. THE ARTIST'S PHILOSOPHY */}
            <section className="py-12 md:py-24 bg-[#FFFDFD]">
                <div className="container mx-auto px-5 md:px-6 max-w-4xl text-center">
                    <div className="inline-flex items-center justify-center bg-[#FDF5F5] p-3 md:p-4 rounded-full mb-5 md:mb-6 border border-[#D48F85]/20 shadow-sm">
                        <Heart className="w-5 h-5 md:w-6 md:h-6 text-[#D48F85]" />
                    </div>
                    <h2 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#8C6A64] mb-2 md:mb-3 font-bold">The Philosophy</h2>
                    <h3 className="text-3xl md:text-5xl text-[#2B120A] mb-6 md:mb-8 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Where Taste Meets Design</h3>

                    <p className="text-[#8C6A64] text-sm md:text-lg leading-relaxed mb-4 md:mb-6 font-light">
                        "Art is not just what I do; it is how I connect with my community. Whether I am sculpting a multi-tiered wedding cake, applying intricate bridal henna, or painting a custom canvas, my goal is to bring your vision to life with absolute elegance."
                    </p>
                    <p className="text-[#8C6A64] text-sm md:text-lg leading-relaxed font-light mb-6 md:mb-8">
                        Every celebration deserves a centerpiece that captures the eye and the heart. I pour my time, talent, and uncompromised ingredients into every single commission to ensure your special moments are unforgettable.
                    </p>

                    <div className="flex items-center justify-center gap-3 text-[#D48F85]">
                        <span className="h-[1px] w-8 md:w-12 bg-[#D48F85]/50"></span>
                        <span className="font-serif italic text-2xl md:text-3xl">Safura</span>
                        <span className="h-[1px] w-8 md:w-12 bg-[#D48F85]/50"></span>
                    </div>
                </div>
            </section>

            {/* 3. STUDIO DIRECTORY (The 3 Mediums) */}
            <section className="py-16 md:py-20 bg-[#FDF5F5] border-y border-[#2B120A]/5">
                <div className="container mx-auto px-4 md:px-6 max-w-6xl">
                    <div className="text-center mb-10 md:mb-16">
                        <div className="flex justify-center mb-3 md:mb-4">
                            <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-[#D48F85]" />
                        </div>
                        <h2 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#8C6A64] mb-2 md:mb-3 font-bold">The Portfolios</h2>
                        <h3 className="text-3xl md:text-5xl text-[#2B120A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Select an Experience</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

                        {/* CARD 1: THE BAKERY */}
                        <Link href="/safuras/bakery" className="group block bg-white border border-[#2B120A]/10 rounded-[4px] overflow-hidden hover:shadow-xl md:hover:shadow-2xl transition-all duration-500">
                            <div className="relative h-56 md:h-72 w-full bg-[#EAE5DE] overflow-hidden">
                                <img
                                    src="https://i.imgur.com/klLlEA4.jpeg"
                                    alt="The Bakery"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm text-[#2B120A] p-2.5 rounded-full shadow-sm">
                                    <ChefHat className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="p-6 md:p-8 text-center flex flex-col h-full">
                                <h3 className="text-2xl mb-2 md:mb-3 text-[#2B120A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>The Bakery</h3>
                                <p className="text-[#8C6A64] text-xs md:text-sm mb-6 md:mb-8 leading-relaxed font-light flex-grow">
                                    Luxury bespoke cakes, artisan cupcakes, and hand-crafted Belgian chocolate creations made with 100% Halal ingredients.
                                </p>
                                <div className="flex items-center justify-center w-full md:w-auto text-[10px] uppercase tracking-[0.2em] font-bold text-[#D48F85] border border-[#D48F85] px-5 py-3.5 md:py-3 rounded-full group-hover:bg-[#D48F85] group-hover:text-white transition-all">
                                    Enter the Bakery <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>

                        {/* CARD 2: HENNA ARTISTRY */}
                        <Link href="/safuras/henna" className="group block bg-white border border-[#2B120A]/10 rounded-[4px] overflow-hidden hover:shadow-xl md:hover:shadow-2xl transition-all duration-500">
                            <div className="relative h-56 md:h-72 w-full bg-[#EAE5DE] overflow-hidden">
                                <img
                                    src="https://i.imgur.com/CeRmWxo.png"
                                    alt="Henna Art"
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm text-[#2B120A] p-2.5 rounded-full shadow-sm">
                                    <PenTool className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="p-6 md:p-8 text-center flex flex-col h-full">
                                <h3 className="text-2xl mb-2 md:mb-3 text-[#2B120A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Henna Artistry</h3>
                                <p className="text-[#8C6A64] text-xs md:text-sm mb-6 md:mb-8 leading-relaxed font-light flex-grow">
                                    Intricate, bespoke Mehndi designs using pure, chemical-free organic henna for bridal events and special occasions.
                                </p>
                                <div className="flex items-center justify-center w-full md:w-auto text-[10px] uppercase tracking-[0.2em] font-bold text-[#D48F85] border border-[#D48F85] px-5 py-3.5 md:py-3 rounded-full group-hover:bg-[#D48F85] group-hover:text-white transition-all">
                                    View Lookbook <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>

                        {/* CARD 3: ORIGINAL ART */}
                        <Link href="/safuras/art" className="group block bg-white border border-[#2B120A]/10 rounded-[4px] overflow-hidden hover:shadow-xl md:hover:shadow-2xl transition-all duration-500">
                            <div className="relative h-56 md:h-72 w-full bg-[#EAE5DE] overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800"
                                    alt="Original Art"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-3 right-3 md:top-4 md:right-4 bg-white/90 backdrop-blur-sm text-[#2B120A] p-2.5 rounded-full shadow-sm">
                                    <Palette className="w-5 h-5" />
                                </div>
                            </div>
                            <div className="p-6 md:p-8 text-center flex flex-col h-full">
                                <h3 className="text-2xl mb-2 md:mb-3 text-[#2B120A]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Canvas & Paint</h3>
                                <p className="text-[#8C6A64] text-xs md:text-sm mb-6 md:mb-8 leading-relaxed font-light flex-grow">
                                    Original paintings and custom canvas commissions tailored to perfectly match your home's unique aesthetic.
                                </p>
                                <div className="flex items-center justify-center w-full md:w-auto text-[10px] uppercase tracking-[0.2em] font-bold text-[#D48F85] border border-[#D48F85] px-5 py-3.5 md:py-3 rounded-full group-hover:bg-[#D48F85] group-hover:text-white transition-all">
                                    View Gallery <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>

                    </div>
                </div>
            </section>

            {/* 4. THE STUDIO PROMISE / STANDARDS */}
            <section className="py-12 md:py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="text-center mb-8 md:mb-12">
                        <h2 className="text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-[#8C6A64] mb-2 md:mb-3 font-bold">Uncompromising Quality</h2>
                        <h3 className="text-3xl md:text-4xl text-[#2B120A] font-serif" style={{ fontFamily: "'Cormorant Garamond', serif" }}>The Studio Standard</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 text-center">
                        <div className="p-6 border border-neutral-100 rounded-sm md:border-none shadow-sm md:shadow-none bg-neutral-50 md:bg-transparent">
                            <ShieldCheck className="w-8 h-8 text-[#D48F85] mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-wider mb-2 md:mb-3 text-[#2B120A]">Pure & Halal</h4>
                            <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed font-light">Whether it's 100% Halal baking ingredients or chemical-free organic henna, purity is guaranteed.</p>
                        </div>
                        <div className="p-6 border border-neutral-100 rounded-sm md:border-y-0 md:border-x md:border-[#2B120A]/10 shadow-sm md:shadow-none bg-neutral-50 md:bg-transparent">
                            <Star className="w-8 h-8 text-[#D48F85] mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-wider mb-2 md:mb-3 text-[#2B120A]">Bespoke Creation</h4>
                            <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed font-light">Every cake, canvas, and henna design is highly customized. No two commissions are ever exactly alike.</p>
                        </div>
                        <div className="p-6 border border-neutral-100 rounded-sm md:border-none shadow-sm md:shadow-none bg-neutral-50 md:bg-transparent">
                            <Handshake className="w-8 h-8 text-[#D48F85] mx-auto mb-4" />
                            <h4 className="font-bold text-sm uppercase tracking-wider mb-2 md:mb-3 text-[#2B120A]">Community First</h4>
                            <p className="text-xs md:text-sm text-[#8C6A64] leading-relaxed font-light">A proud GrowShare Capital partner, providing luxury artistry accessible to our local friends and family.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. CALL TO ACTION / FOOTER */}
            <section className="py-16 md:py-20 bg-[#2B120A] text-[#FDF5F5] text-center px-4">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl mb-4 md:mb-6 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Let's Create Something Beautiful.</h2>
                    <p className="text-[#D48F85] text-xs sm:text-sm md:text-lg mb-8 md:mb-10 font-light max-w-xl mx-auto leading-relaxed">
                        Ready to commission a cake, book a bridal henna session, or request custom artwork? Safura accepts a limited number of bookings per month to ensure absolute perfection.
                    </p>
                    <a
                        href="https://wa.me/12055832556"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex md:inline-flex items-center justify-center gap-3 w-full md:w-auto bg-[#D48F85] text-white px-8 py-4 md:py-4 rounded-full text-[11px] md:text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#C08A82] transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-300"
                    >
                        <MessageCircle className="w-5 h-5" /> Message Safura to Book
                    </a>

                    <div className="mt-16 pt-8 border-t border-[#FDF5F5]/10 flex flex-col items-center gap-2">
                        <p className="text-[8px] md:text-[9px] uppercase tracking-[0.3em] text-[#D48F85] font-bold">
                            A GrowShare Capital Company
                        </p>
                        <p className="text-[9px] md:text-[10px] text-[#FDF5F5]/50 tracking-widest font-light">
                            © 2026 SAFURA'S CREATIVE STUDIO
                        </p>
                    </div>
                </div>
            </section>

        </div>
    );
}