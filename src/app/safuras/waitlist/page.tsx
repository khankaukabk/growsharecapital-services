'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { joinWaitlist } from '../actions'; // Connects to your Neon Database

export default function SafurasWaitlistPage() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        price: '10',
        customPrice: ''
    });

    // Auto-format US Phone Number as user types: (XXX) XXX-XXXX
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value.replace(/\D/g, '').substring(0, 10);

        let formatted = input;
        if (input.length > 6) {
            formatted = `(${input.slice(0, 3)}) ${input.slice(3, 6)}-${input.slice(6, 10)}`;
        } else if (input.length > 3) {
            formatted = `(${input.slice(0, 3)}) ${input.slice(3, 6)}`;
        } else if (input.length > 0) {
            formatted = `(${input}`;
        }

        setFormData({ ...formData, phone: formatted });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setIsSubmitting(true);

        // Strict frontend validation for complete US phone number (exactly 14 chars with formatting)
        if (formData.phone.length !== 14) {
            setErrorMessage('Please enter a valid 10-digit US phone number.');
            setIsSubmitting(false);
            return;
        }

        // Figure out the final price string
        const finalPrice = formData.price === 'Custom'
            ? `Custom ($${formData.customPrice})`
            : formData.price;

        // Send to Neon Database
        const result = await joinWaitlist(formData.name, formData.phone, finalPrice);

        if (result.success) {
            setIsSubmitted(true);
        } else {
            setErrorMessage(result.error || 'Failed to join the line. Please try again.');
        }

        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] py-10 px-4 font-sans text-stone-900 selection:bg-[#8A3A3A] selection:text-white flex flex-col items-center">

            {/* Font Imports to match your existing brand */}
            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
            <style dangerouslySetInnerHTML={{
                __html: `
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Poppins', sans-serif; }
        `
            }} />

            {/* Back Button */}
            <div className="w-full max-w-xl mb-6">
                <Link href="/safuras" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 transition-colors text-xs uppercase tracking-widest font-bold">
                    <ArrowLeft className="w-4 h-4" /> Back to Catalog
                </Link>
            </div>

            <div className="w-full max-w-xl bg-white shadow-2xl relative overflow-hidden border border-stone-200">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#8A3A3A]"></div>

                <div className="p-8 md:p-14">
                    {isSubmitted ? (
                        <div className="text-center py-6 animate-in fade-in zoom-in duration-500">
                            <CheckCircle2 className="w-20 h-20 text-green-700 mx-auto mb-6 opacity-90" strokeWidth={1.5} />
                            <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-4">You're in line!</h1>
                            <div className="w-12 h-[1px] bg-stone-300 mx-auto mb-6"></div>
                            <p className="text-stone-600 mb-8 leading-relaxed text-sm md:text-base">
                                Thank you, <strong>{formData.name}</strong>. Please have a seat and enjoy the event. Safura will call your name when it is your turn.
                            </p>
                            <button
                                onClick={() => {
                                    setFormData({ name: '', phone: '', price: '10', customPrice: '' });
                                    setIsSubmitted(false);
                                }}
                                className="inline-block bg-stone-900 text-white px-8 py-4 rounded-sm text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#8A3A3A] transition-colors"
                            >
                                Next Guest Check-In
                            </button>
                        </div>
                    ) : (
                        <div className="animate-in fade-in duration-500">
                            <header className="text-center mb-10">
                                <Sparkles className="w-8 h-8 text-[#8A3A3A] mx-auto mb-4 opacity-80" strokeWidth={1.5} />
                                <h1 className="text-3xl md:text-4xl font-serif text-stone-900 mb-2 tracking-wide">
                                    Join the Line
                                </h1>
                                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#8A3A3A] font-sans">Henna Art by Safura</p>
                            </header>

                            {errorMessage && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-800 text-sm text-center font-sans break-words rounded-sm">
                                    {errorMessage}
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">

                                {/* Name & Phone Row */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-2">First Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full border-b border-stone-300 bg-transparent py-2 px-0 text-stone-900 focus:outline-none focus:border-[#8A3A3A] transition-colors"
                                            placeholder="Jane"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-2">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={handlePhoneChange}
                                            className="w-full border-b border-stone-300 bg-transparent py-2 px-0 text-stone-900 focus:outline-none focus:border-[#8A3A3A] transition-colors"
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>
                                </div>

                                {/* Price Selection */}
                                <div className="pt-4">
                                    <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-4 text-center md:text-left">Select Design Tier</label>
                                    <div className="grid grid-cols-5 gap-2">
                                        {['5', '10', '15', '20', 'Custom'].map((priceOption) => (
                                            <label
                                                key={priceOption}
                                                className={`cursor-pointer border py-3 text-center transition-all rounded-sm ${formData.price === priceOption ? 'border-[#8A3A3A] bg-[#8A3A3A] text-white shadow-md' : 'border-stone-200 text-stone-500 hover:border-stone-400'}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="price"
                                                    value={priceOption}
                                                    checked={formData.price === priceOption}
                                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                                    className="hidden"
                                                />
                                                <span className="font-serif text-sm md:text-lg">{priceOption === 'Custom' ? 'Custom' : `$${priceOption}`}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Custom Price Input (Shows only if Custom is selected) */}
                                {formData.price === 'Custom' && (
                                    <div className="animate-in fade-in slide-in-from-top-2 pt-2">
                                        <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-2">Custom Price ($)</label>
                                        <input
                                            type="number"
                                            required
                                            value={formData.customPrice}
                                            onChange={(e) => setFormData({ ...formData, customPrice: e.target.value })}
                                            className="w-full border-b border-stone-300 bg-transparent py-2 px-0 text-stone-900 focus:outline-none focus:border-[#8A3A3A] transition-colors"
                                            placeholder="Enter agreed amount"
                                        />
                                    </div>
                                )}

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-[#8A3A3A] text-white hover:bg-stone-900 transition-colors duration-500 py-5 text-[11px] uppercase tracking-[0.3em] font-bold shadow-xl shadow-black/10 rounded-sm disabled:opacity-50 flex justify-center items-center gap-2"
                                    >
                                        {isSubmitting ? 'Adding to line...' : 'Get In Line'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}