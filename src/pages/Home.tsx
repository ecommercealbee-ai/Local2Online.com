/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowRight, Sparkles, Building, Play, PhoneCall, TrendingUp, CheckCircle, Database, HelpCircle, Star, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { Testimonial, CaseStudy } from '../types';

interface HomeProps {
  testimonials: Testimonial[];
  caseStudies: CaseStudy[];
  onPageChange: (pageId: string) => void;
  onSubmitContact: (data: { name: string; email: string; phone: string; businessName: string; message: string }) => void;
}

export default function Home({ testimonials, caseStudies, onPageChange, onSubmitContact }: HomeProps) {
  // Local state for Lead Form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // FAQ Expanded State
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !businessName) return;
    onSubmitContact({ name, email, phone, businessName, message });
    setSubmitted(true);
    // Reset form
    setName('');
    setEmail('');
    setPhone('');
    setBusinessName('');
    setMessage('');
    setTimeout(() => {
      setSubmitted(false);
    }, 4500);
  };

  // Static Platform Partners
  const platforms = [
    { name: 'Amazon', logoUrl: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=150&auto=format&fit=crop&q=80', badge: 'Preferred Integrator' },
    { name: 'Shopify', logoUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=150&auto=format&fit=crop&q=80', badge: 'Plus Developer' },
    { name: 'Flipkart', logoUrl: 'https://images.unsplash.com/photo-1563013544-824ae1d704d3?w=150&auto=format&fit=crop&q=80', badge: 'Silver Partner' },
    { name: 'Meesho', logoUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d296e?w=150&auto=format&fit=crop&q=80', badge: 'Strategic Account' },
    { name: 'WooCommerce', logoUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=150&auto=format&fit=crop&q=80', badge: 'Official Expert' }
  ];

  // Core pillars
  const coreServices = [
    { title: 'Amazon Account Management', desc: 'A-to-Z store launching, catalog SEO optimization, FBA operations, Buybox win rate strategy, and policy compliance.', linkId: 'amazon' },
    { title: 'Shopify Store Development', desc: 'Custom high-speed Shopify solutions utilizing Tabby/Tamara integrations, custom CRO layouts, and localized checkout.', linkId: 'shopify' },
    { title: 'Flipkart & Meesho Setup', desc: 'Strategic marketplace onboarding, pricing elasticity adjustments, and bulk product catalog syndication.', linkId: 'marketplaces' },
    { title: 'PPC & Marketplace Advertising', desc: 'Low-ACoS sponsored products, product targeting campaigns, brand headline video ads, and unified budgets strategy.', linkId: 'consulting' },
    { title: 'AI Automation Solutions', desc: 'Deploy automated price optimization scripts, dynamic inventory updates, and AI customer review sentiment aggregations.', linkId: 'consulting' },
    { title: 'Comprehensive Store Audits', desc: 'Detailed listing quality audits, structural backend configuration checks, and competitive traffic reports.', linkId: 'audit' }
  ];

  // Steps
  const timelineSteps = [
    { step: '01', title: 'Complete Store Audit', desc: 'We execute a 48-point diagnostic on your product listings, traffic, pricing, and campaign metrics to identify leaks.' },
    { step: '02', title: 'Strategic Roadmap', desc: 'We deliver a targeted growth pitch detailing exact timelines, inventory layouts, and promotional models.' },
    { step: '03', title: 'Onboarding & Optimization', desc: 'Our platform listing engineers rebuild your catalogs and optimize images, SEO metadata, and structural setup.' },
    { step: '04', title: 'Ad Scaling & AI Sync', desc: 'We launch low-latency PPC campaigns and deploy our automated pricing and stock synchronization script clusters.' },
    { step: '05', title: 'Uncapped Growth Management', desc: 'Ongoing operations reports, bi-weekly reviews, 24/7 emergency support, and continuous marketplace catalog scaling.' }
  ];

  // FAQs
  const faqs = [
    { q: 'How long does it take to see tangible results?', a: 'Typically, optimized SEO listings improve crawl scores within 7-10 days, resulting in increased organic impressions. Managed PPC campaigns show ROAS and ACoS improvements in the first 14-21 days of deployment.' },
    { q: 'Can we manage multiple platforms simultaneously (e.g., Amazon, Shopify, and Meesho)?', a: 'Absolutely, that is our specialty. Local2Online AI integrates your catalogs with central inventory tools to synchronize pricing, stocks, and order fulfillment lines across all local channels.' },
    { q: 'What are your management fees?', a: 'We construct tailored packages. Pricing is categorized into Flat Starter Packages (best for brand building), Growth Packages (flat fee + performance tiering), and Enterprise Packages. Consult our transparent Pricing Page for clear rates.' },
    { q: 'How does your Free E-commerce Audit work?', a: 'Our diagnostic matches your listings against our dataset of over 500 successful GCC stores. We email you an in-depth PDF highlighting traffic deficiencies, keyword gaps, buy-box leaks, and optimization blueprints.' }
  ];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans overflow-hidden">
      {/* SECTION: HERO */}
      <section className="relative pt-12 pb-20 md:py-32 border-b border-slate-200/60 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/5 via-white to-white">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,white_70%,transparent_100%)] opacity-40 shadow-inner" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left text column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Trust Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold tracking-wider text-amber-800">
                <Sparkles size={14} className="text-amber-500 animate-pulse" />
                <span>FIRST CLASS MULTI-PLATFORM ECOSYSTEMS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] text-slate-950">
                We Scale E-commerce Stores <br />
                <span className="text-gradient bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                  Faster, Smarter, & Better
                </span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg max-w-xl leading-relaxed font-semibold">
                The premier AI-driven e-commerce management agency for serious brands. We launch, manage, and scale your sales across <span className="text-slate-950 font-bold">Amazon India, Shopify, Flipkart, and Meesho</span> with automated optimization engines.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  onClick={() => onPageChange('contact')}
                  className="flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md shadow-amber-500/10 cursor-pointer hover:scale-[1.01]"
                >
                  <PhoneCall size={18} />
                  Book Free Consultation
                  <ArrowRight size={16} />
                </button>
                <button
                  onClick={() => onPageChange('audit')}
                  className="flex items-center justify-center gap-2 px-7 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-800 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer"
                >
                  Get Free Audit Dashboard
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-slate-200/60 flex flex-wrap items-center gap-6">
                <div className="flex -space-x-3">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80',
                    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
                  ].map((url, i) => (
                    <img key={i} src={url} className="w-9 h-9 rounded-full object-cover border-2 border-white" alt="Client" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-amber-500" />)}
                    <span className="text-slate-900 text-xs font-bold font-mono ml-2">4.9/5 Rating</span>
                  </div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Trusted by 120+ Corporate Sellers Worldwide</p>
                </div>
              </div>
            </div>

            {/* Right graphic column */}
            <div className="lg:col-span-5 relative mt-6 lg:mt-0">
              <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 to-transparent blur-3xl rounded-full" />
              {/* Dynamic Mockup Card System */}
              <div className="relative bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
                <div className="flex justify-between items-center mb-6 border-b border-slate-200 pb-4">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-[#1E293B]">LIVE PORTFOLIO METRICS</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-600 rounded-full animate-pulse flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> SYSTEM ACTIVE
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Metric Block */}
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-center text-xs text-slate-500 font-semibold mb-1">
                      <span>AVERAGE CLIENT GMV SCALE</span>
                      <span className="text-green-600 flex items-center gap-0.5"><TrendingUp size={12} /> +244%</span>
                    </div>
                    <p className="text-2xl font-black text-slate-950 tracking-tight">₹14.8 Crore / yr</p>
                  </div>

                  {/* Multi platform badges */}
                  <div className="grid grid-cols-2 gap-3 pb-2 text-center">
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold">
                      <p className="text-slate-500 mb-1">Amazon ACoS</p>
                      <p className="text-base text-amber-600 font-mono font-bold">14.8% Average</p>
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold">
                      <p className="text-slate-500 mb-1">Shopify CRO</p>
                      <p className="text-base text-amber-600 font-mono font-bold">4.1% Average</p>
                    </div>
                  </div>

                  {/* Operational Feed */}
                  <div className="border-t border-slate-200 pt-4 text-xs font-mono text-slate-500 space-y-1">
                    <div className="flex justify-between">
                      <span>✓ Syncing Amazon India FBA Stocks</span>
                      <span className="text-amber-600 text-[10px] font-bold">100% Ok</span>
                    </div>
                    <div className="flex justify-between">
                      <span>✓ Shopify UPI Checkouts Configured</span>
                      <span className="text-amber-600 text-[10px] font-bold">Active</span>
                    </div>
                    <div className="flex justify-between">
                      <span>✓ AI Automated Price Match Active</span>
                      <span className="text-amber-600 text-[10px] font-bold">Running</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: PLATFORMS */}
      <section className="bg-white py-14 border-b border-slate-200/80 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400 mb-6">
            ENTERPRISE PLATFORMS WE OFFICIALLY GROW YOUR BRAND ON
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-14 opacity-90">
            {platforms.map((plat, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <span className="text-base md:text-lg font-black tracking-widest text-slate-800 uppercase font-mono group-hover:text-amber-600 transition-colors">
                  {plat.name}
                </span>
                <span className="text-[9px] uppercase font-bold tracking-wide text-slate-500">
                  {plat.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: SERVICES Pillar */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-800 tracking-widest px-3 py-1.5 bg-amber-50 rounded-full border border-amber-200">
              CORE SOLUTIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 font-sans mt-2">
              Everything Your Brand Needs to Sell Online
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-semibold">
              Our specialists run every facet of your digital assets. We eliminate operations friction, deploy advanced PPC mechanics, and utilize AI automations to maximize profitability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((srv, idx) => (
              <div
                key={idx}
                className="p-6 bg-white border border-slate-200/80 rounded-2xl shadow-2xs hover:border-amber-400 hover:shadow-md hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-amber-600 font-extrabold text-lg group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors duration-300">
                    {idx + 1}
                  </div>
                  <h3 className="text-lg font-bold text-slate-950 group-hover:text-amber-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                    {srv.desc}
                  </p>
                </div>
                <div className="pt-6 mt-4 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => {
                      onPageChange('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 hover:text-amber-500 cursor-pointer"
                  >
                    View Details
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: ROADMAP TIMELINE */}
      <section className="py-20 bg-white border-b border-slate-200 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/40 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-800 tracking-widest px-3 py-1.5 bg-amber-50 rounded-full border border-amber-200">
              OUR LIFECYCLE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              Our 5-Step Formula For Market Domination
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-semibold">
              We translate complexity into clear, repeatable milestones. Here is exactly how we onboard, optimize, audit, and scale your brand to INR Crores.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-12 relative">
            {/* Background connection line */}
            <div className="hidden lg:block absolute top-[44px] left-10 right-10 h-0.5 bg-slate-100 z-0" />

            {timelineSteps.map((step, idx) => (
              <div key={idx} className="relative z-10 bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-amber-400 hover:bg-white transition-all duration-300">
                <div>
                  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white text-amber-600 border border-slate-200 text-sm font-black mb-5 mx-auto font-mono">
                    {step.step}
                  </div>
                  <h3 className="text-base font-bold text-slate-950 text-center mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm text-center leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: STATISTICS */}
      <section className="py-12 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 font-mono tracking-tight">120+</p>
              <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mt-1">Acquired Sellers</p>
            </div>
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 font-mono tracking-tight">₹24 Crore+</p>
              <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mt-1">Revenue Controlled</p>
            </div>
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 font-mono tracking-tight font-sans">2.5M+</p>
              <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mt-1">Orders Synchronized</p>
            </div>
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
              <p className="text-3xl sm:text-4xl font-black text-amber-600 font-mono tracking-tight">12.2%</p>
              <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mt-1">Average Target ACoS</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TESTIMONIALS */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-800 tracking-widest px-3 py-1.5 bg-amber-50 rounded-full border border-amber-200">
              SUCCESS STORIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              What Real Brands Say About Us
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-semibold">
              We focus on building lasting business value. Hear from verified entrepreneurs who scaled their retail shops onto major digital seller panels.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={t.id} className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between hover:border-amber-400 transition-colors">
                <div className="space-y-4">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, idx) => <Star key={idx} size={15} className="fill-amber-500 text-amber-500" />)}
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium italic">
                    "{t.content}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-200/80">
                  <img src={t.avatarUrl} alt={t.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <div>
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">{t.name}</h4>
                    <p className="text-[10px] uppercase font-bold text-slate-500">{t.role}, <span className="text-amber-600 font-extrabold">{t.company}</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: FAQS */}
      <section className="py-20 bg-slate-50 border-b border-slate-200/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs uppercase font-extrabold text-amber-800 tracking-widest px-3 py-1.5 bg-amber-50 rounded-full border border-amber-200">
              ANSWERS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 shadow-2xs"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-5 text-left text-slate-800 hover:text-amber-600 font-bold text-sm sm:text-base focus:outline-none cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <HelpCircle size={18} className={`text-amber-500 shrink-0 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-slate-100 text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: CONVERSION LEAD CAPTURE */}
      <section className="py-20 bg-white min-h-screen flex items-center justify-center relative bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-amber-500/5 via-white to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="relative bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
              {/* Text left info */}
              <div className="md:col-span-5 space-y-4">
                <span className="text-xs font-bold text-amber-800 tracking-widest uppercase">CONVERT LOCAL TO LUXURY</span>
                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-950">Let's Expand Your Footprint</h2>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                  Submit your agency blueprint requirements today. Our Partner accounts managers will evaluate your catalog gaps and arrange a callback within 60 minutes.
                </p>
                <div className="pt-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-700 font-bold">
                    <CheckCircle size={14} className="text-amber-500 shrink-0" />
                    <span>Non-disclosure agreement on catalogs</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700 font-bold">
                    <CheckCircle size={14} className="text-amber-500 shrink-0" />
                    <span>Direct access to Lead PPC Strategists</span>
                  </div>
                </div>
              </div>

              {/* Form right panel */}
              <div className="md:col-span-7">
                {!submitted ? (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sameer Shinde"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-amber-505 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Corporate Email *</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sameer@shinderetail.in"
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-amber-505 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Primary Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98200 XXXXX"
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-amber-505 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Company / Brand Name *</label>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Shinde Retail Ventures"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-amber-505 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1">Brief Project Objectives</label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="e.g. We have an existing retail branch seeking full onboarding and FBA strategy setup on Amazon India."
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-white border border-slate-200 rounded-lg focus:border-amber-505 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-300 hover:opacity-95 shadow-md shadow-amber-500/15 active:scale-98 cursor-pointer"
                    >
                      <Database size={15} />
                      Request Growth Strategy Pitch
                    </button>
                  </form>
                ) : (
                  <div className="flex flex-col items-center justify-center py-10 text-center animate-pulse">
                    <div className="w-14 h-14 rounded-full bg-amber-55/10 text-amber-655 flex items-center justify-center border border-amber-200 mb-4">
                      <Star size={24} className="fill-amber-500 animate-spin" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Request Processed!</h4>
                    <p className="text-slate-600 text-xs max-w-sm font-semibold">
                      Your details have been securely logged inside the Local2Online CMS backend. A Senior Partner Manager will establish contact shortly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
