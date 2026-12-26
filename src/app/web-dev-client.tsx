// File: src/app/web-dev-client.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { createWebDevSubscriptionSession, submitWebDevOnboarding } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Loader2,
  X,
  Clock,
  Wrench,
  Zap,
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-20px' }}
    transition={{ duration: 0.6, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

const formatPhoneNumber = (value: string) => {
  if (!value) return value;
  const phoneNumber = value.replace(/[^\d]/g, '');
  const phoneNumberLength = phoneNumber.length;
  if (phoneNumberLength < 4) return phoneNumber;
  if (phoneNumberLength < 7) {
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
  }
  return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
};

export default function WebDevelopmentClient() {
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: number } | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isSuccess, setIsSuccess] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [onboardingLoading, setOnboardingLoading] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [currentWebsite, setCurrentWebsite] = useState('');
  const [projectBrief, setProjectBrief] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('success') === 'true') {
        setIsSuccess(true);
        setSessionId(urlParams.get('session_id'));
      }
    }
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhoneNumber(e.target.value));
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setError(null);

    const unformattedPhone = phone.replace(/[^\d]/g, '');
    if (unformattedPhone.length < 10) {
      setError('Please enter a valid 10-digit US phone number.');
      return;
    }

    if (!agreedToTerms) {
      setError('You must agree to the Terms of Service to proceed.');
      return;
    }

    setLoading(true);

    const result = await createWebDevSubscriptionSession({
      name,
      email,
      phone,
      planName: selectedPlan.name,
      monthlyPrice: selectedPlan.price,
      returnUrl: window.location.origin,
    });

    if (result?.url) {
      window.location.href = result.url;
    } else {
      setError(result?.error || 'Failed to initialize secure checkout.');
      setLoading(false);
    }
  };

  const handleOnboardingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOnboardingLoading(true);

    const result = await submitWebDevOnboarding({
      sessionId,
      companyName,
      currentWebsite,
      projectBrief,
    });

    if (result.success) {
      setOnboardingComplete(true);
    }
    setOnboardingLoading(false);
  };

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-[#FAFAF9] min-h-screen text-[#1C1917] font-sans selection:bg-stone-300 selection:text-stone-900 overflow-x-hidden">
      <AnimatePresence>
        {selectedPlan && !isSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-2 sm:px-4 bg-[#1C1917]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#D4AF37] w-full max-w-md p-5 sm:p-6 md:p-8 relative shadow-2xl rounded-none overflow-y-auto max-h-[95vh] sm:max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                aria-label="Close checkout dialog"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-stone-400 hover:text-stone-900 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6 sm:mb-8 mt-4 sm:mt-0">
                <h3 className="text-xl sm:text-2xl font-serif text-stone-900 mb-1 sm:mb-2">
                  Start Your Project
                </h3>
                <p className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-bold">
                  {selectedPlan.name} • ${selectedPlan.price} / month
                </p>
                <p className="text-[9px] text-stone-400 font-mono tracking-widest mt-1 uppercase">
                  (+ standard processing fee applied at checkout)
                </p>
              </div>

              <form onSubmit={handleCheckout} className="space-y-4 sm:space-y-5">
                <div className="space-y-1.5 sm:space-y-2">
                  <Label
                    htmlFor="name"
                    className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500"
                  >
                    Business / Contact Name
                  </Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 sm:h-12 bg-[#FAFAF9] border-stone-300 focus:border-[#1C1917] rounded-none text-base sm:text-sm px-4 text-stone-900 placeholder:text-stone-400"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label
                    htmlFor="phone"
                    className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500"
                  >
                    US Phone Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="(555) 555-5555"
                    value={phone}
                    onChange={handlePhoneChange}
                    maxLength={14}
                    required
                    className="h-11 sm:h-12 bg-[#FAFAF9] border-stone-300 focus:border-[#1C1917] rounded-none text-base sm:text-sm px-4 text-stone-900 placeholder:text-stone-400"
                  />
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label
                    htmlFor="email"
                    className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500"
                  >
                    Primary Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 sm:h-12 bg-[#FAFAF9] border-stone-300 focus:border-[#1C1917] rounded-none text-base sm:text-sm px-4 text-stone-900 placeholder:text-stone-400"
                  />
                </div>

                <div className="flex items-start gap-2 sm:gap-3 mt-4 pt-4 border-t border-stone-100">
                  <input
                    type="checkbox"
                    id="tos"
                    required
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#1C1917] cursor-pointer shrink-0"
                  />
                  <Label
                    htmlFor="tos"
                    className="text-[10px] text-stone-500 leading-relaxed uppercase tracking-widest cursor-pointer"
                  >
                    I agree to the{' '}
                    <Link
                      href="/terms"
                      className="text-[#D4AF37] hover:underline"
                      target="_blank"
                    >
                      Terms of Service
                    </Link>{' '}
                    and Web Hosting Agreement.
                  </Label>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 text-[10px] font-mono uppercase tracking-widest text-center border border-red-200">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 sm:h-14 bg-[#1C1917] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-[#D4AF37] hover:text-[#1C1917] rounded-none transition-all duration-300 mt-2 cursor-pointer"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Proceed to Secure Checkout'}
                </Button>

                <p className="text-center text-[9px] sm:text-[10px] text-stone-400 mt-3 sm:mt-4 leading-relaxed">
                  You will be redirected to Stripe to connect your payment method. You can cancel your monthly subscription at any time.
                </p>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <header className="relative w-full h-[68vh] sm:h-[58vh] min-h-[460px] flex items-center justify-center bg-[#1C1917] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000&auto=format&fit=crop"
          alt="Custom Websites & Web Development"
          fill
          className="object-cover opacity-20 grayscale"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917] via-[#1C1917]/80 to-transparent" />

        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto">
          <FadeIn>
            <div className="inline-flex items-center gap-2 border border-[#D4AF37]/40 bg-[#1C1917]/80 px-3 py-1 sm:px-4 sm:py-1.5 mb-5 sm:mb-6 backdrop-blur-sm">
              <Zap className="w-3 h-3 text-[#D4AF37]" />
              <p className="text-[#D4AF37] text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.25em] font-bold m-0">
                Built For Small Businesses
              </p>
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif text-white font-light tracking-tight mb-5 sm:mb-6 leading-[1.18] sm:leading-[1.1]">
              Custom-Engineered
              <br />
              Business Websites.
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm md:text-base font-serif font-light leading-relaxed max-w-xl md:max-w-2xl mx-auto mb-8 sm:mb-10 opacity-90">
              You run a business. You should not have to troubleshoot plugins, broken updates, or slow templates. We build, host, and maintain fast custom Next.js websites so you can focus on your customers.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button
                onClick={scrollToPricing}
                className="w-full sm:w-auto px-8 h-12 bg-[#D4AF37] hover:bg-white text-[#1C1917] font-bold uppercase tracking-widest text-[10px] font-mono rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                View Service Plans <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </header>

      <main className="relative z-30 pt-12 sm:pt-16 md:pt-24 pb-16 sm:pb-24">
        <div className="container mx-auto px-4 md:px-6">
          {isSuccess && (
            <FadeIn>
              <div className="max-w-3xl mx-auto bg-white border border-[#D4AF37] shadow-xl p-6 sm:p-8 md:p-12 mb-16 sm:mb-24 rounded-none">
                {!onboardingComplete ? (
                  <>
                    <div className="text-center mb-6 sm:mb-8 border-b border-stone-100 pb-6 sm:pb-8">
                      <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-[#D4AF37] mx-auto mb-3 sm:mb-4" />
                      <h2 className="text-xl sm:text-2xl md:text-3xl font-serif text-stone-900 font-light mb-1 sm:mb-2">
                        Subscription Confirmed
                      </h2>
                      <p className="text-stone-500 text-xs sm:text-sm font-serif">
                        Share your project details below to kick off your build.
                      </p>
                    </div>

                    <form onSubmit={handleOnboardingSubmit} className="space-y-5 sm:space-y-6 max-w-xl mx-auto">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500">
                          Official Company Name
                        </Label>
                        <Input
                          required
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Your Company LLC"
                          className="h-11 sm:h-12 bg-[#FAFAF9] border-stone-300 rounded-none text-base sm:text-sm px-4 text-stone-900 focus:border-[#1C1917]"
                        />
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500">
                          Current Website (If applicable)
                        </Label>
                        <Input
                          value={currentWebsite}
                          onChange={(e) => setCurrentWebsite(e.target.value)}
                          placeholder="https://www.example.com"
                          className="h-11 sm:h-12 bg-[#FAFAF9] border-stone-300 rounded-none text-base sm:text-sm px-4 text-stone-900 focus:border-[#1C1917]"
                        />
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label className="text-[10px] font-mono uppercase tracking-widest font-bold text-stone-500">
                          Project Brief &amp; Main Goals
                        </Label>
                        <Textarea
                          required
                          value={projectBrief}
                          onChange={(e) => setProjectBrief(e.target.value)}
                          placeholder="Describe what you want your website to accomplish (leads, bookings, product sales, brand credibility)."
                          className="min-h-[110px] sm:min-h-[120px] bg-[#FAFAF9] border-stone-300 rounded-none text-base sm:text-sm p-4 resize-none text-stone-900 focus:border-[#1C1917]"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={onboardingLoading}
                        className="w-full h-12 sm:h-14 bg-[#1C1917] text-white text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-[#D4AF37] hover:text-[#1C1917] rounded-none transition-all duration-300 mt-3 sm:mt-4 cursor-pointer"
                      >
                        {onboardingLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Submit Project Brief'}
                      </Button>
                      <p className="text-center text-[9px] sm:text-[10px] text-stone-400 mt-3 sm:mt-4 leading-relaxed">
                        Our engineering desk will review your brief and follow up by email to collect your logo and brand assets.
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-6 sm:py-8">
                    <CheckCircle2 className="w-14 h-14 sm:w-16 sm:h-16 text-[#1C1917] mx-auto mb-5 sm:mb-6" />
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-serif mb-3 sm:mb-4 text-stone-900 font-light">
                      Project Brief Received
                    </h2>
                    <p className="text-stone-600 text-xs sm:text-sm font-serif mb-8 leading-relaxed max-w-md mx-auto">
                      Thank you. Our engineering team has your brief and will reach out shortly with next steps.
                    </p>
                    <a href="https://services.growsharecapital.org">
                      <Button className="h-12 px-8 text-[10px] font-mono uppercase tracking-[0.2em] font-bold bg-[#1C1917] text-white rounded-none hover:bg-stone-800 cursor-pointer">
                        Return to Web Studio
                      </Button>
                    </a>
                  </div>
                )}
              </div>
            </FadeIn>
          )}

          {!isSuccess && (
            <FadeIn delay={0.2}>
              <div
                id="why-custom"
                className="max-w-5xl mx-auto bg-white border border-stone-300 shadow-sm p-6 sm:p-10 md:p-16 mb-16 sm:mb-24 text-center rounded-none scroll-mt-24"
              >
                <h2 className="text-2xl sm:text-3xl font-serif mb-3 sm:mb-4 text-stone-900 font-light">
                  Stop Renting Templates.
                </h2>
                <p className="text-stone-500 font-serif text-sm sm:text-base mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
                  Why local businesses move off DIY page builders onto managed custom code.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
                  <div className="bg-[#FAFAF9] p-6 sm:p-8 border border-stone-200 rounded-none">
                    <Clock className="w-9 h-9 sm:w-10 sm:h-10 text-stone-700 mb-3 sm:mb-4" />
                    <h3 className="text-[11px] sm:text-[12px] uppercase tracking-widest font-bold text-stone-900 mb-1.5 sm:mb-2">
                      The DIY Time Sink
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                      Spending weekends adjusting blocks on Wix or Squarespace pulls hours away from running your business.
                    </p>
                  </div>
                  <div className="bg-[#FAFAF9] p-6 sm:p-8 border border-stone-200 rounded-none">
                    <Wrench className="w-9 h-9 sm:w-10 sm:h-10 text-stone-700 mb-3 sm:mb-4" />
                    <h3 className="text-[11px] sm:text-[12px] uppercase tracking-widest font-bold text-stone-900 mb-1.5 sm:mb-2">
                      Plugin Fragility
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
                      Third-party WordPress plugins create recurring update conflicts, security exposure, and slow mobile load times.
                    </p>
                  </div>
                  <div className="bg-stone-50 p-6 sm:p-8 border border-stone-200 border-t-2 border-t-[#D4AF37] rounded-none relative overflow-hidden shadow-xs">
                    <div className="absolute top-0 right-0 p-3 sm:p-4 opacity-5">
                      <ShieldCheck className="w-24 h-24 sm:w-32 sm:h-32 text-stone-900" />
                    </div>
                    <CheckCircle2 className="w-9 h-9 sm:w-10 sm:h-10 text-[#D4AF37] mb-3 sm:mb-4 relative z-10" />
                    <h3 className="text-[11px] sm:text-[12px] uppercase tracking-widest font-bold text-stone-900 mb-1.5 sm:mb-2 relative z-10">
                      Managed Engineering
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed relative z-10">
                      <strong>Handled end-to-end.</strong> A custom Next.js codebase built for your brand, deployed on Cloud Run, and maintained directly by software engineers.
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          )}

          {!isSuccess && (
            <div id="pricing-section" className="max-w-6xl mx-auto mb-16 sm:mb-24 scroll-mt-24">
              <div className="text-center mb-10 sm:mb-16 px-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-stone-900 font-light mb-3 sm:mb-4 leading-tight">
                  Simple, Flat-Rate Pricing.
                </h2>
                <p className="text-stone-500 font-serif text-sm sm:text-base max-w-xl mx-auto">
                  Predictable monthly plans with hosting, SSL, and engineering support included.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 xl:gap-8 items-start">
                <FadeIn delay={0.1}>
                  <div className="bg-white border border-stone-300 p-6 sm:p-8 h-full flex flex-col hover:border-stone-500 transition-colors rounded-none">
                    <div className="mb-6 sm:mb-8">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1.5 sm:mb-2">
                        Starter Plan
                      </h3>
                      <div className="flex items-end gap-1 mb-3 sm:mb-4">
                        <span className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-serif font-light text-stone-900">
                          $35
                        </span>
                        <span className="text-xs text-stone-500 font-mono uppercase tracking-widest mb-1">
                          / month
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-500 font-serif leading-relaxed">
                        Ideal for local businesses needing a fast, dependable online presence.
                      </p>
                    </div>

                    <ul className="space-y-3.5 sm:space-y-4 flex-grow mb-8 sm:mb-10 text-left">
                      {[
                        'Up to 5 Pages',
                        'Custom Next.js Architecture',
                        'Cloud Run Hosting (Fast & Secure)',
                        'Mobile-Optimized Design',
                        'Managed SSL Certificate',
                        'Foundational SEO Metadata',
                        'Monthly Health Checks',
                        '1 Content Update per Month',
                        'Domain Connection Support',
                      ].map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-600">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-stone-900 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => setSelectedPlan({ name: 'Starter Plan', price: 35 })}
                      variant="outline"
                      className="w-full mt-auto rounded-none h-12 text-[10px] uppercase tracking-[0.2em] font-bold border-stone-300 hover:bg-[#1C1917] hover:text-white transition-all cursor-pointer"
                    >
                      Select Starter
                    </Button>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <div className="bg-[#1C1917] border border-[#1C1917] p-6 sm:p-8 h-full flex flex-col relative shadow-2xl lg:scale-105 z-10 rounded-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#1C1917] px-3 py-1 sm:px-4 text-[8px] sm:text-[9px] uppercase font-bold tracking-[0.2em]">
                      Most Popular
                    </div>
                    <div className="mb-6 sm:mb-8 mt-4 sm:mt-5">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#D4AF37] mb-1.5 sm:mb-2">
                        Growth Plan
                      </h3>
                      <div className="flex items-end gap-1 mb-3 sm:mb-4">
                        <span className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-serif font-light text-white">
                          $55
                        </span>
                        <span className="text-xs text-stone-400 font-mono uppercase tracking-widest mb-1">
                          / month
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-300 font-serif leading-relaxed">
                        Expanded page capacity, priority updates, and analytics integration.
                      </p>
                    </div>

                    <ul className="space-y-3.5 sm:space-y-4 flex-grow mb-8 sm:mb-10 text-left">
                      {[
                        'Up to 10 Pages',
                        'Everything in Starter',
                        'Custom Mobile Layouts',
                        'Priority Support Queue',
                        '3 Content Updates per Month',
                        'Core Web Vitals Tuning',
                        'Web Analytics Integration',
                        'Managed Blog Architecture',
                        'Standard API Integrations',
                      ].map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-300">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => setSelectedPlan({ name: 'Growth Plan', price: 55 })}
                      className="w-full mt-auto rounded-none h-12 text-[10px] uppercase tracking-[0.2em] font-bold bg-[#D4AF37] text-[#1C1917] hover:bg-white transition-all cursor-pointer"
                    >
                      Select Growth
                    </Button>
                  </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                  <div className="bg-white border border-stone-300 p-6 sm:p-8 h-full flex flex-col hover:border-stone-500 transition-colors rounded-none">
                    <div className="mb-6 sm:mb-8">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-500 mb-1.5 sm:mb-2">
                        Premium Business
                      </h3>
                      <div className="flex items-end gap-1 mb-3 sm:mb-4">
                        <span className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-serif font-light text-stone-900">
                          $85
                        </span>
                        <span className="text-xs text-stone-500 font-mono uppercase tracking-widest mb-1">
                          / month
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-500 font-serif leading-relaxed">
                        For growing operations needing member portals, bookings, or custom payments.
                      </p>
                    </div>

                    <ul className="space-y-3.5 sm:space-y-4 flex-grow mb-8 sm:mb-10 text-left">
                      {[
                        'Unlimited Pages',
                        'Everything in Growth',
                        'User Authentication & Portals',
                        'Payment Gateways (Stripe, Square)',
                        'Expanded SEO & Schema Setup',
                        'Custom Workflows (Booking, Admin)',
                        'Monthly Performance Reports',
                        'Same-Day Priority Support',
                        'Database & Multi-User Architecture',
                      ].map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs sm:text-sm lg:text-xs xl:text-sm text-stone-600">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-stone-900 shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => setSelectedPlan({ name: 'Premium Business', price: 85 })}
                      variant="outline"
                      className="w-full mt-auto rounded-none h-12 text-[10px] uppercase tracking-[0.2em] font-bold border-stone-300 hover:bg-[#1C1917] hover:text-white transition-all cursor-pointer"
                    >
                      Select Premium
                    </Button>
                  </div>
                </FadeIn>
              </div>
            </div>
          )}

          {!isSuccess && (
            <FadeIn>
              <div className="max-w-5xl mx-auto mb-16 sm:mb-24">
                <div className="text-center mb-8 sm:mb-10 px-2">
                  <h2 className="text-2xl sm:text-3xl font-serif text-stone-900 font-light mb-3 sm:mb-4">
                    The Custom Advantage
                  </h2>
                  <p className="text-stone-500 font-serif text-sm max-w-2xl mx-auto leading-relaxed">
                    Typical feature comparison between our <strong className="text-stone-800">$35/mo Starter Plan</strong> and standard DIY site builders.
                  </p>
                </div>

                <div className="overflow-x-auto bg-white border border-stone-300 shadow-xs rounded-none">
                  <table className="w-full text-left border-collapse min-w-[640px] sm:min-w-[768px]">
                    <thead>
                      <tr>
                        <th className="p-4 md:p-6 border-b border-r border-stone-200 bg-[#F5F5F4] text-[10px] uppercase tracking-widest font-bold text-stone-500 w-[30%]">
                          Feature
                        </th>
                        <th className="p-4 md:p-6 border-b border-r border-stone-200 bg-[#1C1917] text-[10px] uppercase tracking-widest font-bold text-[#D4AF37] w-[35%] text-center">
                          GrowShare Custom
                        </th>
                        <th className="p-4 md:p-6 border-b border-stone-200 bg-[#F5F5F4] text-[10px] uppercase tracking-widest font-bold text-stone-500 w-[35%] text-center">
                          Wix / Squarespace
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-xs md:text-sm font-sans text-stone-700">
                      {[
                        { name: 'Monthly Cost', us: 'From $35', them: 'Typically $23 to $159' },
                        { name: 'Build Architecture', us: 'Custom Next.js & React', them: 'Fixed Templates' },
                        { name: 'Checkout Flows', us: 'Custom-Built', them: 'Standard DIY Storefronts' },
                        { name: 'Added Platform Fees', us: '0% Added Platform Markup', them: 'Up to 3% on Basic Tiers' },
                        { name: 'User Portals & Auth', us: 'Included on Premium', them: 'Limited Member Add-Ons' },
                        { name: 'Mobile Layouts', us: 'Tailored Per Screen', them: 'Template-Constrained' },
                        { name: 'Hosting Infrastructure', us: 'Google Cloud Run', them: 'Shared Builder Hosting' },
                        { name: 'Content Updates', us: 'Handled Monthly For You', them: 'Self-Managed' },
                        { name: 'Support', us: 'Direct Engineering Desk', them: 'Ticket Queue' },
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-stone-50 transition-colors">
                          <td className="p-4 md:p-6 border-b border-r border-stone-200 font-medium text-stone-900">
                            {row.name}
                          </td>
                          <td className="p-4 md:p-6 border-b border-r border-stone-200 text-center font-bold text-stone-900 bg-stone-50/50">
                            {row.us}
                          </td>
                          <td className="p-4 md:p-6 border-b border-stone-200 text-center text-stone-500 opacity-80">
                            {row.them}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="text-center mt-3 block sm:hidden text-[10px] text-stone-400 font-mono tracking-wide uppercase">
                  ← Swipe to view full comparison →
                </div>
              </div>
            </FadeIn>
          )}

          {!isSuccess && (
            <FadeIn>
              <div className="max-w-5xl mx-auto mb-12 sm:mb-20 bg-[#1C1917] text-center px-5 py-12 sm:px-6 sm:py-16 md:py-20 border border-[#D4AF37] shadow-xl rounded-none">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-white font-light mb-5 sm:mb-6 leading-tight">
                  Ready to launch your custom site?
                </h2>
                <p className="text-stone-400 font-serif mb-10 sm:mb-12 max-w-2xl mx-auto leading-relaxed text-xs sm:text-sm md:text-base opacity-90">
                  Work directly with our engineering team on a fast, custom-built website hosted and maintained for your business.
                </p>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-5 max-w-md sm:max-w-none mx-auto sm:mx-0">
                  <Button
                    onClick={scrollToPricing}
                    className="h-12 sm:h-14 px-8 w-full sm:w-auto bg-[#D4AF37] text-[#1C1917] text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:bg-white rounded-none transition-all duration-300 flex items-center justify-center cursor-pointer"
                  >
                    View Service Plans
                  </Button>
                  <a
                    href="mailto:info@growsharecapital.org?subject=Requesting%20a%20Sample%20Website"
                    className="h-12 sm:h-14 px-8 w-full sm:w-auto flex items-center justify-center border border-stone-500 text-stone-300 text-[10px] font-mono uppercase tracking-[0.2em] font-bold hover:border-white hover:text-white rounded-none transition-all duration-300 no-underline"
                  >
                    Request a Sample Design
                  </a>
                </div>

                <p className="mt-10 sm:mt-12 text-xs sm:text-sm text-stone-500 font-serif max-w-2xl mx-auto leading-relaxed opacity-80">
                  <strong className="text-stone-300 font-normal">Want to preview first?</strong> Email us for a sample mockup so you can see how your brand looks on a custom Next.js build before subscribing.
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </main>
    </div>
  );
}
