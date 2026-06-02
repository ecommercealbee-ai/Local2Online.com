/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShoppingBag, ChevronRight, CheckCircle, TrendingUp, Cpu, Award, BadgeAlert, Laptop, Eye } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState<'amazon' | 'shopify' | 'marketplaces' | 'advertising' | 'automation'>('amazon');

  const tabs = [
    { id: 'amazon', label: 'Amazon Core' },
    { id: 'shopify', label: 'Shopify / Woo' },
    { id: 'marketplaces', label: 'Indian Channels' },
    { id: 'advertising', label: 'Paid PPC Ads' },
    { id: 'automation', label: 'AI Automation' }
  ];

  const servicesMap = {
    amazon: {
      title: 'Amazon FBA Account Management (India / Global)',
      subtitle: 'Scale on Amazon.in & Global Marketplaces with full-funnel FBA operation strategies.',
      benefits: [
        'A-to-Z Seller Registration, Category Gating Clearances, and Trademark Brand Registry assistance.',
        'Dynamic optimization of product titles, bullet points, backend search terms, and image placements.',
        'High-converting A+ Content (EBC) design matching localized premium design styles.',
        'Inventory reorder planning to protect organic keyword rankings and prevent out-of-stock index degradation.',
        'Policy compliance dispute resolutions, catalog hijack diagnostics, and buy-box recovery.'
      ],
      achievement: 'Average client achieves 185% organic visibility growth within local marketplace indexes.',
      icon: <Award className="text-amber-500" size={32} />
    },
    shopify: {
      title: 'Premium D2C Development: Shopify & WooCommerce',
      subtitle: 'Aesthetically supreme, custom headless or theme-based storefronts optimized for max CRO.',
      benefits: [
        'Custom modular homepage and dynamic landing page architecture pairing.',
        'Tailored Indian localization including UPI, net banking, and custom COD configs.',
        'Advanced performance optimization achieving mobile index speed benchmarks under 1.8 seconds.',
        'Interactive analytics setups (GA4, Meta Pixels, server-side CAPI integration loops).',
        'Integrated multi-market inventory hubs linking retail stock feeds with store catalogs.'
      ],
      achievement: 'Our storefront layouts score an average conversion rate of 3.8% (2.2x above industry benchmark).',
      icon: <Laptop className="text-amber-500" size={32} />
    },
    marketplaces: {
      title: 'Flipkart & Meesho Portal Optimization',
      subtitle: 'Onboard and scale high-volume catalog lines onto standard national seller panels.',
      benefits: [
        'Rapid marketplace onboarding, registration, catalog mapping, and listing audits.',
        'Strategic pricing elasticity configurations to dominate buy-box variations.',
        'Bulk metadata generation ensuring flawless search discovery indexation.',
        'Coordinated fulfillment setup (Fulfillment by Flipkart, Meesho Smart Shipments).',
        'Integrated stock-ledger syndications preventing double-booking across multi-country channels.'
      ],
      achievement: 'Successfully deployed 80+ product catalogs onto Indian seller grids within 15 days.',
      icon: <ShoppingBag className="text-amber-500" size={32} />
    },
    advertising: {
      title: 'Marketplace PPC & Unified Performance Ads',
      subtitle: 'Data-driven marketplace ads targeting highest intent purchase terms with minimal ACoS.',
      benefits: [
        'Structured lower-funnel keyword bidding, negative matches refinement, and bid automation scripts.',
        'Sponsored Brands Video creation, product targeting overlays, and cross-sell setups.',
        'Omni-channel marketing campaigns spanning Google Shopping, TikTok Commerce, and Meta dynamic product catalogs.',
        'Weekly negative keyword cleanouts to eliminate advertising budget bleed.',
        'Unified cross-channel marketing reports with clear ROAS, AOV, and CAC breakdowns.'
      ],
      achievement: 'Delivering average client ACoS of 13.5% on Amazon India while maintaining volume run rates.',
      icon: <TrendingUp className="text-amber-500" size={32} />
    },
    automation: {
      title: 'AI Automation, Cataloging & Audits',
      subtitle: 'Integrate artificial intelligence nodes to operate, audit, and price channels passively.',
      benefits: [
        'Deploy custom real-time competitor price tracking & matching automation scripts.',
         'Deploy natural language generators to draft SEO-rich bullet points and description drafts directly from images.',
        'Aggregate client reviews and feedback across all networks to output weekly sentiment analysis updates.',
        'Automated listing status notifications alerting partners immediately on inventory anomalies or de-listings.',
        'Interactive store structural audits identifying immediate margin improvements.'
      ],
      achievement: 'Decreased manual brand operational hours by 72% via custom AI workflow scripts.',
      icon: <Cpu className="text-amber-500" size={32} />
    }
  };

  const currentService = servicesMap[activeTab];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
            AGENCY SOLUTIONS
          </span>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-950">
            Our Core Strategic Capabilities
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-semibold">
            From regional launch configurations to advanced cross-marketplace automation channels, we manage your brand so you can focus on supply chain.
          </p>
        </div>
      </section>

      {/* Segmented Section */}
      <section className="py-20 bg-slate-50 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Tab buttons column */}
          <div className="lg:col-span-4 space-y-3.5">
            <p className="text-[10px] uppercase font-extrabold text-slate-800 tracking-widest px-1">
              SELECT SOLUTION PILLAR
            </p>
            <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-2 pb-3 lg:pb-0 scrollbar-none">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center justify-between px-5 py-4 rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-all shrink-0 cursor-pointer text-left focus:outline-none ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/20 w-auto lg:w-full'
                        : 'bg-white border border-slate-200 shadow-2xs hover:border-slate-300 text-slate-705 hover:text-slate-950 w-auto lg:w-full'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <ChevronRight size={16} className={`hidden lg:block transition-transform ${isActive ? 'translate-x-1 text-slate-950' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Details Content panel */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-3xl rounded-full" />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-205 flex items-center justify-center shadow-md">
                    {currentService.icon}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-950 leading-tight">
                      {currentService.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-amber-600 font-bold">
                      Featured Pillar Solution
                    </p>
                  </div>
                </div>

                <p className="text-slate-600 text-sm sm:text-base italic pl-2 border-l-2 border-amber-500 leading-relaxed font-semibold">
                  "{currentService.subtitle}"
                </p>

                <div className="space-y-4 pt-4">
                  <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-widest">
                    Operational Highlights Include:
                  </h4>
                  <ul className="space-y-3.5 pl-1">
                    {currentService.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 font-medium">
                        <CheckCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achieved metric sticker */}
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <TrendingUp size={20} className="text-amber-500 shrink-0" />
                    <span className="text-xs sm:text-sm text-slate-655 font-semibold">
                      {currentService.achievement}
                    </span>
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-widest px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 rounded-full shrink-0 font-bold">
                    Proven Standard
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Secondary List section */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Tactical Support Operations
            </h2>
            <p className="text-slate-655 text-xs sm:text-sm font-semibold mt-3">
              We cover the daily technical administration so your listings stay active, protected, and fully optimized.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { t: 'Product Listing Optimization', d: 'Perfect image ratios, localized language descriptions, keyword indexing audits, and mobile formatting verification.' },
              { t: 'Catalog Management', d: 'Parent-child listing variation grouping, item catalog mapping, pricing syndication grids, and bulk uploads.' },
              { t: 'Unified Inventory Planning', d: 'Automated warehouse tracking syncs, runrate calculators preventing stockouts, and regional FBA distribution modeling.' },
              { t: 'Strategic Store Audits', d: 'Listing quality diagnostics, PPC budget auditing, account safety score checks, and competitor market share analysis.' },
              { t: 'Account Safety & Hijacks', d: 'Brand Registry enforcement tracking, catalog hijack reporting, listing hijack alerts, and automated account health checks.' },
              { t: 'Performance Marketing', d: 'Unified omnichannel tracking, dynamic social catalogs, search engine visibility audits, and regional BNPL configurations.' }
            ].map((srv, idx) => (
              <div key={idx} className="p-6 bg-slate-50 border border-slate-200 rounded-xl relative group shadow-3xs">
                <div className="absolute top-4 right-4 text-slate-300 text-2xl font-mono font-bold select-none">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-slate-955 group-hover:text-amber-600 transition-colors">
                  {srv.t}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed font-medium">
                  {srv.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
