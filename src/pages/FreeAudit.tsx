/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FileSearch, ArrowRight, ArrowLeft, CheckCircle, Sparkles, Building, Briefcase, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FreeAuditProps {
  onSubmitAudit: (data: {
    businessName: string;
    websiteUrl: string;
    salesChannels: string[];
    marketplacePresence: string[];
    monthlyRevenue: string;
    contactName: string;
    email: string;
    phone: string;
  }) => void;
}

export default function FreeAudit({ onSubmitAudit }: FreeAuditProps) {
  // Wizard Steps: 1, 2, 3
  const [step, setStep] = useState(1);

  // Form Fields
  const [businessName, setBusinessName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [monthlyRevenue, setMonthlyRevenue] = useState('₹1 Lakh - ₹5 Lakhs');
  
  const [salesChannels, setSalesChannels] = useState<string[]>([]);
  const [marketplacePresence, setMarketplacePresence] = useState<string[]>([]);

  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [submitted, setSubmitted] = useState(false);

  const channelsList = ['Amazon FBA', 'Shopify Store', 'Flipkart Portal', 'Meesho Portal', 'WooCommerce Store', 'Retail Branch / Offline Only'];
  const presenceList = ['UAE / Saudi Arabia', 'India', 'North America (US/CA)', 'Europe', 'None / Just Launching'];

  const handleChannelToggle = (ch: string) => {
    if (salesChannels.includes(ch)) {
      setSalesChannels(salesChannels.filter((c) => c !== ch));
    } else {
      setSalesChannels([...salesChannels, ch]);
    }
  };

  const handlePresenceToggle = (pr: string) => {
    if (marketplacePresence.includes(pr)) {
      setMarketplacePresence(marketplacePresence.filter((p) => p !== pr));
    } else {
      setMarketplacePresence([...marketplacePresence, pr]);
    }
  };

  const handleNext = () => {
    if (step === 1 && !businessName) return;
    if (step === 2 && salesChannels.length === 0) return;
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !email || !phone) return;
    
    onSubmitAudit({
      businessName,
      websiteUrl,
      salesChannels,
      marketplacePresence,
      monthlyRevenue,
      contactName,
      email,
      phone
    });

    setSubmitted(true);
    // Reset Form
    setStep(1);
    setBusinessName('');
    setWebsiteUrl('');
    setMonthlyRevenue('₹1 Lakh - ₹5 Lakhs');
    setSalesChannels([]);
    setMarketplacePresence([]);
    setContactName('');
    setEmail('');
    setPhone('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-205 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
          DATA-DRIVEN DIAGNOSIS
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-955">
          Request Market Diagnostic Audit
        </h1>
        <p className="text-slate-655 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-semibold">
          Submit your retail footprints. Our Senior Listing and PPC Analysts will compile a 48-point gap analysis identifying immediate margin recoveries.
        </p>
      </section>

      {/* Audit Wizard container */}
      <section className="py-20 max-w-3xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full" />
          
          <div className="relative z-10">
            {!submitted ? (
              <>
                {/* Step Progress Labels */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-8 text-sans">
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs ${
                      step >= 1 ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-550'
                    }`}>
                      1
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider hidden sm:inline ${
                      step === 1 ? 'text-slate-950 font-black' : 'text-slate-400'
                    }`}>
                      Store Setup
                    </span>
                  </div>
                  <div className="h-0.5 w-12 bg-slate-100" />
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs ${
                      step >= 2 ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-550'
                    }`}>
                      2
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider hidden sm:inline ${
                      step === 2 ? 'text-slate-950 font-black' : 'text-slate-400'
                    }`}>
                      Channels
                    </span>
                  </div>
                  <div className="h-0.5 w-12 bg-slate-100" />
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs ${
                      step >= 3 ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-100 text-slate-550'
                    }`}>
                      3
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider hidden sm:inline ${
                      step === 3 ? 'text-slate-950 font-black' : 'text-slate-400'
                    }`}>
                      Contact
                    </span>
                  </div>
                </div>

                {/* Wizard Panel Slides */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                          Business / Store Legal Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={businessName}
                          onChange={(e) => setBusinessName(e.target.value)}
                          placeholder="e.g. Amber Handicrafts Private Limited"
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-400 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                          Current Website / Seller storefront URL (If active)
                        </label>
                        <input
                          type="url"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                          placeholder="e.g. https://amberhandicrafts.in"
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-400 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-2">
                          Estimated Monthly Storefront Volume (INR value in Lakhs)
                        </label>
                        <select
                          value={monthlyRevenue}
                          onChange={(e) => setMonthlyRevenue(e.target.value)}
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none font-bold"
                        >
                          <option value="None / Just Launching">None / Just Launching</option>
                          <option value="Under ₹1 Lakh">Under ₹1 Lakh</option>
                          <option value="₹1 Lakh - ₹5 Lakhs">₹1 Lakh - ₹5 Lakhs</option>
                          <option value="₹5 Lakhs - ₹15 Lakhs">₹5 Lakhs - ₹15 Lakhs</option>
                          <option value="₹15 Lakhs - ₹50 Lakhs">₹15 Lakhs - ₹50 Lakhs</option>
                          <option value="Over ₹50 Lakhs">Over ₹50 Lakhs</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <p className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-3">
                          Select Current active Channels (Pick least 1)
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          {channelsList.map((ch, idx) => {
                            const isChecked = salesChannels.includes(ch);
                            return (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => handleChannelToggle(ch)}
                                className={`p-3 rounded-xl border text-left text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                                  isChecked
                                    ? 'bg-amber-500/10 border-amber-500 text-amber-700'
                                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-655'
                                }`}
                              >
                                {ch}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-3">
                          Main Regional Selling Markets
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          {presenceList.map((pr, idx) => {
                            const isChecked = marketplacePresence.includes(pr);
                            return (
                              <button
                                type="button"
                                key={idx}
                                onClick={() => handlePresenceToggle(pr)}
                                className={`p-3 rounded-xl border text-left text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                                  isChecked
                                    ? 'bg-amber-500/10 border-amber-500 text-amber-700'
                                    : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-655'
                                }`}
                              >
                                {pr}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                          Senior Contact / Partners Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Aditya Sen"
                          className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-400 font-bold"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                            Professional Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="aditya@amberhandicrafts.in"
                            className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-400 font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                            Primary WhatsApp Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-400 font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Wizard control buttons navigation */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-6">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800 text-xs font-bold transition-all cursor-pointer focus:outline-none"
                      >
                        <ArrowLeft size={14} /> Back
                      </button>
                    ) : (
                      <div className="w-2" />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={step === 1 ? !businessName : salesChannels.length === 0}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider transition-all cursor-pointer focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Continue <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-amber-500/20 active:scale-95"
                      >
                        <FileSearch size={14} /> Claim Strategic Audit
                      </button>
                    )}
                  </div>
                </form>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center animate-pulse">
                <div className="w-16 h-16 rounded-full bg-amber-550/10 text-amber-500 flex items-center justify-center border border-amber-500/20 mb-6 animate-bounce">
                  <CheckCircle size={36} />
                </div>
                <h4 className="text-2xl font-black text-slate-955 mb-2">Audit Pipeline Created!</h4>
                <p className="text-slate-600 text-sm max-w-sm leading-relaxed font-semibold">
                  We have mapped your storefront parameters. Review and monitor your requests in real time via the CMS Admin Dashboard above. Delivery within 24 hours.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
