'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarHeart, User, Phone, MapPin, CalendarDays, CheckCircle2 } from 'lucide-react';
import { createSafuraBooking } from './actions';

export default function SafuraBookingPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [phoneValue, setPhoneValue] = useState('');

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

        setPhoneValue(formatted);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setErrorMessage('');

        // Strict frontend validation for complete US phone number
        if (phoneValue.length !== 14) {
            setErrorMessage('Please enter a valid 10-digit US phone number.');
            setIsLoading(false);
            return;
        }

        const formData = new FormData(e.currentTarget);
        formData.set('phone', phoneValue);

        const result = await createSafuraBooking(formData);

        if (result.error) {
            setErrorMessage(result.error);
            setIsLoading(false);
        } else if (result.success) {
            setIsSuccess(true);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#FAF9F6] font-sans text-stone-900 flex flex-col selection:bg-[#8A3A3A] selection:text-white relative">

            <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
            <style dangerouslySetInnerHTML={{
                __html: `
          .font-serif { font-family: 'Playfair Display', serif; }
          .font-sans { font-family: 'Poppins', sans-serif; }
      `}} />

            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
                <Link href="/safuras" className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/80 backdrop-blur-md border border-stone-200 text-stone-800 hover:bg-white transition-all duration-300 shadow-md">
                    <ArrowLeft size={20} className="md:w-6 md:h-6" />
                </Link>
            </div>

            <div className="flex-grow flex items-center justify-center p-4 md:p-8 pt-24">
                <div className="w-full max-w-xl bg-white border border-stone-200 shadow-2xl relative overflow-hidden">

                    <div className="absolute top-0 left-0 w-full h-1 bg-[#8A3A3A]"></div>

                    <div className="p-8 md:p-14">

                        {isSuccess ? (
                            <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                                <CheckCircle2 className="w-20 h-20 text-green-700 mx-auto mb-6 opacity-90" strokeWidth={1.5} />
                                <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">Request Received</h2>
                                <div className="w-12 h-[1px] bg-stone-300 mx-auto mb-6"></div>
                                <p className="text-stone-600 font-sans text-sm md:text-base leading-relaxed mb-8">
                                    Thank you! Your appointment request has been securely submitted. Safura will review the details and reach out to you shortly to confirm the exact time and design collection.
                                </p>
                                <Link href="/safuras" className="inline-block bg-stone-900 text-white px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-bold font-sans hover:bg-[#8A3A3A] transition-colors rounded-sm">
                                    Return to Lookbook
                                </Link>
                            </div>
                        ) : (

                            <div className="animate-in fade-in duration-500">
                                <div className="text-center mb-10">
                                    <CalendarHeart className="w-10 h-10 text-[#8A3A3A] mx-auto mb-4 opacity-80" strokeWidth={1.5} />
                                    <h1 className="font-serif text-3xl md:text-4xl text-stone-900 mb-2 tracking-wide">Secure a Booking</h1>
                                    <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#8A3A3A] font-sans">Henna Art by Safura</p>
                                </div>

                                {errorMessage && (
                                    <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-800 text-sm text-center font-sans break-words">
                                        {errorMessage}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-6">

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="firstName" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">
                                                <User className="w-3 h-3" /> First Name
                                            </label>
                                            <input type="text" id="firstName" name="firstName" required className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                        </div>
                                        <div>
                                            <label htmlFor="lastName" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">
                                                <User className="w-3 h-3 opacity-0 hidden md:block" /> Last Name
                                            </label>
                                            <input type="text" id="lastName" name="lastName" required className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">
                                            <Phone className="w-3 h-3" /> US Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            value={phoneValue}
                                            onChange={handlePhoneChange}
                                            placeholder="(123) 456-7890"
                                            className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans"
                                        />
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label htmlFor="street" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">
                                                <MapPin className="w-3 h-3" /> Street Address
                                            </label>
                                            <input type="text" id="street" name="street" required placeholder="123 Main St" className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                        </div>

                                        <div className="grid grid-cols-6 gap-4">
                                            <div className="col-span-3">
                                                <label htmlFor="city" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">City</label>
                                                <input type="text" id="city" name="city" required placeholder="Hoover" className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                            </div>
                                            <div className="col-span-1">
                                                <label htmlFor="state" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">State</label>
                                                <input type="text" id="state" name="state" required maxLength={2} placeholder="AL" className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans uppercase" />
                                            </div>
                                            <div className="col-span-2">
                                                <label htmlFor="zip" className="block text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">Zip Code</label>
                                                <input type="text" id="zip" name="zip" required maxLength={5} placeholder="35244" className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="date" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-2 font-sans">
                                            <CalendarDays className="w-3 h-3" /> Requested Date
                                        </label>
                                        <input type="date" id="date" name="date" required className="w-full border-b border-stone-300 bg-transparent px-0 py-2 focus:border-[#8A3A3A] focus:ring-0 transition-colors outline-none text-stone-900 font-sans" />
                                    </div>

                                    <div className="pt-6">
                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-[#8A3A3A] text-white hover:bg-stone-900 transition-colors duration-500 py-5 text-[11px] uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-black/10 font-sans rounded-sm"
                                        >
                                            {isLoading ? 'Submitting Request...' : 'Submit Booking Request'}
                                        </button>
                                    </div>

                                    <p className="text-center text-[9px] uppercase tracking-widest text-stone-400 mt-4 font-sans">
                                        All requests are subject to confirmation & travel fees.
                                    </p>

                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}