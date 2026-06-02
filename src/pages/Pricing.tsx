/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Check, X, ShieldCheck, ArrowRight, HelpCircle, Calculator, TrendingUp } from 'lucide-react';

export default function Pricing() {
  // Calculator States
  const [revenue, setRevenue] = useState(500000); // Estimated current monthly store revenue in INR (default 5 Lakhs)
  const [platformCount, setPlatformCount] = useState(['amazon']); // Checked platforms
  const [ppcInclude, setPpcInclude] = useState(true); // Toggle PPC management

  const handlePlatformToggle = (platId: string) => {
    if (platformCount.includes(platId)) {
      if (platformCount.length > 1) {
        setPlatformCount(platformCount.filter((id) => id !== platId));
      }
    } else {
      setPlatformCount([...platformCount, platId]);
    }
  };

  // Compute estimate in INR
  const basePrice = 35000;
  const platformPremium = (platformCount.length - 1) * 15000;
  const ppcPremium = ppcInclude ? 25000 : 0;
  const computedQuotation = basePrice + platformPremium + ppcPremium;
  const projectedMonthlyGrowth = Math.round(revenue * (ppcInclude ? 0.35 : 0.15) * platformCount.length);

  const packages = [
    {
      name: 'Starter Package',
      price: '₹35,000/mo',
      desc: 'Ideal for local businesses launching their first digital storefront channel in India.',
      features: {
        platforms: '1 Platform (Amazon India or Shopify)',
        catalogLimit: 'Up to 50 SKUs',
        seolisting: true,
        ppc: 'Basic PPC Ads setup',
        weeklyreports: true,
        dedicatedmanager: false,
        automations: false,
        audits: 'Standard Audit'
      },
      badge: 'Launch Tier',
      cta: 'Choose Starter'
    },
    {
      name: 'Growth & Scale Package',
      price: '₹75,000/mo',
      desc: 'Our most popular tier. Full-scale multi-channel optimization + performance incentives.',
      features: {
        platforms: 'Up to 3 Platforms (Amazon India + Shopify + Meesho)',
        catalogLimit: 'Up to 250 SKUs',
        seolisting: true,
        ppc: 'Advanced Campaign Audits & Bid Automation',
        weeklyreports: true,
        dedicatedmanager: true,
        automations: true,
        audits: 'Standard + Advanced listing diagnostics'
      },
      featured: true,
      badge: 'Recommended',
      cta: 'Secure Growth Plan'
    },
    {
      name: 'Enterprise Package',
      price: 'Contact Us',
      desc: 'Bespoke accounts management, national supply chain, and dedicated support lines.',
      features: {
        platforms: 'Uncapped Platforms',
        catalogLimit: 'Unlimited SKUs',
        seolisting: true,
        ppc: 'Custom ROAS targets & complete portfolio PPC',
        weeklyreports: true,
        dedicatedmanager: true,
        automations: true,
        audits: 'Continuous listing auditing & competitive tracking'
      },
      badge: 'Corporate Tier',
      cta: 'Request Corporate Pitch'
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
          INVESTMENT & RETAINERS
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-950">
          Transparent, ROI-Driven Structures
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-semibold">
          No hidden implementation fees or technical contracts. Choose an agency partner centered on your storefront profitability metrics.
        </p>
      </section>

      {/* SECTION: PRICING CARDS */}
      <section className="py-25 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.featured
                  ? 'bg-white border-2 border-amber-500 shadow-xl shadow-amber-500/5 lg:scale-105 z-10 text-slate-800'
                  : 'bg-white border border-slate-205 shadow-2xs hover:border-slate-300'
              }`}
            >
              {/* Featured Ribbon Badge */}
              <div className="flex justify-between items-start mb-6">
                <span className={`text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full ${
                  pkg.featured
                    ? 'bg-amber-500 text-slate-950 font-black'
                    : 'bg-slate-50 text-slate-650 border border-slate-200 font-semibold'
                }`}>
                  {pkg.badge}
                </span>
                {pkg.featured && (
                  <span className="text-xs text-amber-600 font-extrabold flex items-center gap-1">
                    <ShieldCheck size={14} /> Host Favorite
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-955 mb-2">{pkg.name}</h3>
                <p className="text-slate-600 text-xs sm:text-sm mb-6 leading-relaxed min-h-[40px] font-semibold">{pkg.desc}</p>
                
                {/* Price Display */}
                <div className="border-t border-b border-slate-100 py-4 mb-6">
                  <p className="text-3xl font-black text-slate-950">{pkg.price}</p>
                  {pkg.price !== 'Contact Us' && <p className="text-[10px] uppercase tracking-wider text-slate-450 font-bold mt-1">Starting Retainer</p>}
                </div>

                {/* Features Checklist */}
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>Channels:</strong> {pkg.features.platforms}</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>SKU Limit:</strong> {pkg.features.catalogLimit}</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>Listing Copywriter:</strong> Ready</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>PPC Strategy:</strong> {pkg.features.ppc}</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    {pkg.features.dedicatedmanager ? (
                      <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    ) : (
                      <X size={16} className="text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <span className={pkg.features.dedicatedmanager ? 'text-slate-700 font-semibold' : 'text-slate-400 line-through font-medium'}>
                      Dedicated account manager
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    {pkg.features.automations ? (
                      <Check size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    ) : (
                      <X size={16} className="text-slate-300 shrink-0 mt-0.5" />
                    )}
                    <span className={pkg.features.automations ? 'text-slate-700 font-semibold' : 'text-slate-400 line-through font-medium'}>
                      AI Dynamic competitor pricing
                    </span>
                  </li>
                </ul>
              </div>

              <button className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                pkg.featured
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-lg shadow-amber-500/20 scale-100 hover:scale-[1.02]'
                  : 'bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800'
              }`}>
                {pkg.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: STRATEGY CALCULATOR */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-205 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-xs font-bold text-amber-800">
              <Calculator size={14} /> LIVE ROI CALCULATOR
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
              Plan Your Multi-Channel Strategy
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              Toggle your storefront attributes below to calculate an instant estimated multi-platform monthly retainer and estimated target growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left config parameters panel */}
            <div className="md:col-span-7 bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm">
              {/* Est revenue slider */}
              <div>
                <div className="flex justify-between items-center text-xs uppercase font-extrabold text-slate-500 tracking-widest mb-3">
                  <span>Estimated National Revenue (INR)</span>
                  <span className="text-amber-600 font-mono text-sm leading-none font-extrabold">₹ {revenue.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="50000"
                  max="10000000"
                  step="50000"
                  value={revenue}
                  onChange={(e) => setRevenue(Number(e.target.value))}
                  className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-extrabold uppercase mt-1">
                  <span>₹ 50K</span>
                  <span>₹ 50 Lakhs</span>
                  <span>₹ 1 Crore+</span>
                </div>
              </div>

              {/* Checkboxes marketplaces */}
              <div>
                <p className="text-[10px] uppercase font-extrabold text-[#1E293B] tracking-widest mb-3">
                  Check Target Channels
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'amazon', l: 'Amazon India FBA Store' },
                    { id: 'shopify', l: 'Shopify Custom Store' },
                    { id: 'meesho', l: 'Meesho Panel Account' },
                    { id: 'flipkart', l: 'Flipkart Portal Account' }
                  ].map((plat) => {
                    const isChecked = platformCount.includes(plat.id);
                    return (
                      <button
                        key={plat.id}
                        onClick={() => handlePlatformToggle(plat.id)}
                        className={`flex items-center justify-between p-3.5 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                          isChecked
                            ? 'bg-amber-50 border-amber-400 text-amber-800 font-extrabold'
                            : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-500 font-semibold'
                        }`}
                      >
                        <span>{plat.l}</span>
                        <Check size={14} className={isChecked ? 'opacity-100' : 'opacity-0'} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Toggles Ads capability */}
              <div>
                <p className="text-[10px] uppercase font-extrabold text-[#1E293B] tracking-widest mb-3">
                  Paid Advertising Capabilities
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setPpcInclude(true)}
                    className={`flex-1 py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                      ppcInclude
                        ? 'bg-amber-50 border-amber-400 text-amber-800 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-500 font-semibold'
                    }`}
                  >
                    Yes (Include PPC Campaign Auditing)
                  </button>
                  <button
                    onClick={() => setPpcInclude(false)}
                    className={`flex-1 py-3 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer focus:outline-none ${
                      !ppcInclude
                        ? 'bg-amber-50 border-amber-400 text-amber-800 font-bold'
                        : 'bg-slate-50 border-slate-200 text-slate-500 font-semibold'
                    }`}
                  >
                    No (Catalog Onboarding Only)
                  </button>
                </div>
              </div>
            </div>

            {/* Right quote outcomes panel */}
            <div className="md:col-span-5 bg-gradient-to-br from-white to-slate-50 border border-slate-205 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 blur-3xl rounded-full" />
              <div className="relative z-10 space-y-6">
                <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#1E293B] border-b border-slate-100 pb-3">STRATEGY PROJECTION SUMMARY</h4>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-extrabold text-slate-500">PROJECTED MONTHLY GROWTH VOLUME</span>
                  <div className="flex items-center gap-1.5 text-green-600 font-mono">
                    <TrendingUp size={20} />
                    <p className="text-2xl sm:text-3xl font-black">+₹ {projectedMonthlyGrowth.toLocaleString()}</p>
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold">Calculated on multi-channel index and ACoS reductions.</p>
                </div>

                <div className="space-y-1 border-t border-slate-100 pt-4">
                  <span className="text-[10px] uppercase font-extrabold text-slate-500">ESTIMATED AGENCY RETAINER RETROFIT</span>
                  <p className="text-3xl font-black text-amber-600 font-mono">₹ {computedQuotation.toLocaleString()}<span className="text-sm font-bold text-slate-600 uppercase select-none">/mo</span></p>
                  <p className="text-[10px] text-slate-500 font-semibold">Flat retainer covering {platformCount.length} operational panels.</p>
                </div>

                <button className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-lg shadow-amber-500/10 cursor-pointer active:scale-95">
                  Secure Custom Project Pitch
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
