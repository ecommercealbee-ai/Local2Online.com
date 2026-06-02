/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Search, Filter, TrendingUp, CheckCircle, ArrowRight, Eye, RefreshCw } from 'lucide-react';
import { CaseStudy } from '../types';

interface PortfolioProps {
  caseStudies: CaseStudy[];
}

export default function Portfolio({ caseStudies }: PortfolioProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [afterOptimized, setAfterOptimized] = useState(true); // Toggle comparison widget

  const categories = ['All', 'Amazon Management', 'Shopify Development', 'Flipkart & Meesho Management'];

  const filteredCaseStudies = caseStudies.filter((item) => {
    const matchesSearch = item.client.toLowerCase().includes(search.toLowerCase()) ||
                          item.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
          PROVEN HIGHLIGHTS
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-950">
          Our Brand Case Studies
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-semibold">
          Explore real growth sheets, optimization benchmarks, and structured case studies proving how we scale Indian and global retail channels.
        </p>
      </section>

      {/* SECTION: INTERACTIVE BEFORE/AFTER SLIDER */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left explanation */}
            <div className="lg:col-span-4 space-y-4 text-center lg:text-left">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1 rounded-full">
                Listing Comparative
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-955">Visual Catalog Optimization</h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                A weak listing structure destroys advertising ROAS. See how we optimize elements side-by-side to boost organic conversion rates by up to 240%.
              </p>
              {/* Toggle controls */}
              <button
                onClick={() => setAfterOptimized(!afterOptimized)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold transition-all cursor-pointer text-amber-700 focus:outline-none"
              >
                <RefreshCw size={14} className="animate-spin-slow text-amber-600" />
                Show {afterOptimized ? 'Original Listing' : 'Optimized Listing'}
              </button>
            </div>

            {/* Comparison card viewer */}
            <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-6 overflow-hidden">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-4">
                <span className="text-xs uppercase font-extrabold text-slate-800">Amazon India Product Page Mockup</span>
                <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full ${
                  afterOptimized
                    ? 'bg-green-50 border border-green-200 text-green-700'
                    : 'bg-red-50 border border-red-200 text-red-700'
                }`}>
                  {afterOptimized ? '✓ OPTIMIZED BY APEXECOM' : '✗ AMATEUR LISTING (BEFORE)'}
                </span>
              </div>

              {/* Dynamic Mockup Body */}
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-6">
                {/* Mockup image */}
                <div className="sm:col-span-2 relative aspect-square bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center">
                  {afterOptimized ? (
                    <img
                      src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80"
                      className="w-full h-full object-cover"
                      alt="Optimized product design showcase"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <p className="text-slate-500 text-[10px] uppercase font-bold">Blurred Image</p>
                      <p className="text-xs text-red-500 mt-1 font-bold">Missing White BG</p>
                    </div>
                  )}
                </div>

                {/* Mockup text details */}
                <div className="sm:col-span-3 space-y-3 font-sans">
                  {afterOptimized ? (
                    <>
                      <h4 className="text-sm font-black text-slate-950 tracking-tight leading-snug">
                        Local2Online Premium Solid Wood Clock — Silent Sweep Quartz (A+ Catalog Registered)
                      </h4>
                      <p className="text-amber-600 font-mono text-sm font-black">₹ 1,890.00 <span className="text-[10px] text-slate-400 line-through">₹ 2,490.00</span></p>
                      <div className="space-y-1 text-[11px] text-slate-700 font-semibold">
                        <p className="text-slate-700">✓ <strong className="text-slate-900">Title:</strong> Packed with high-intent search keywords.</p>
                        <p className="text-slate-700">✓ <strong className="text-slate-900">EBC:</strong> A+ Premium structured brand story.</p>
                        <p className="text-slate-700">✓ <strong className="text-slate-900">Fulfillment:</strong> Prime FBA badge enabled.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <h4 className="text-sm font-bold text-slate-450 leading-snug">
                        Wooden Clock
                      </h4>
                      <p className="text-red-500 text-xs font-bold">Missing Price elasticity wins.</p>
                      <div className="space-y-1 text-[11px] text-slate-500 font-medium">
                        <p className="text-slate-500">✗ <strong>Title:</strong> Too short, zero keyword indexation.</p>
                        <p className="text-slate-500">✗ <strong>Description:</strong> Basic, layout formatting flat.</p>
                        <p className="text-slate-500">✗ <strong>Fulfillment:</strong> Seller fulfillment (Slow shipping).</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CASES FILTERS & GRID */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filter bar controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-slate-205 pb-6">
          {/* Search box */}
          <div className="relative w-full md:max-w-xs">
            <Search size={16} className="absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search by client or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-white border border-slate-200 focus:border-amber-500 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 font-medium"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto max-w-full pb-2 md:pb-0 scrollbar-none font-sans">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer focus:outline-none ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 font-extrabold shadow-md shadow-amber-500/15'
                    : 'bg-white border border-slate-200 hover:border-slate-350 text-slate-655 font-bold'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic portfolio grid */}
        <div className="space-y-12">
          {filteredCaseStudies.length > 0 ? (
            filteredCaseStudies.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-201 hover:border-slate-300 rounded-3xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Photo Left */}
                  <div className="lg:col-span-5 relative min-h-[300px] bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.client}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-white" />

                    {/* Quick client badge */}
                    <div className="absolute top-4 left-4 p-3 bg-white/95 backdrop-blur-md rounded-xl border border-slate-200 text-xs shadow-md">
                      <p className="text-slate-500 text-[10px] uppercase font-extrabold tracking-widest">STORE CLIENT</p>
                      <h4 className="font-extrabold text-slate-950 text-sm">{item.client}</h4>
                    </div>
                  </div>

                  {/* Details Right */}
                  <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                        <span className="text-[10px] uppercase font-extrabold text-amber-700 tracking-widest bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                          {item.category}
                        </span>
                        <span className="text-[10px] font-mono text-slate-450 font-bold">Verified Growth Report</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug">
                        {item.title}
                      </h3>

                      {/* Stats metrics row */}
                      <div className="grid grid-cols-3 gap-3">
                        {item.metrics.map((m, idx) => (
                          <div key={idx} className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-center shadow-3xs">
                            <p className="text-[10px] sm:text-xs text-slate-500 font-extrabold mb-0.5">{m.label}</p>
                            <p className="text-sm sm:text-base font-black text-green-700 font-mono tracking-tight flex items-center justify-center gap-0.5">
                              <TrendingUp size={12} className="text-green-600" /> {m.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Detail points */}
                      <div className="space-y-4 text-xs sm:text-sm text-slate-700 font-medium">
                        <p className="leading-relaxed">
                          <strong className="text-slate-950">The Challenge:</strong> {item.challenge}
                        </p>
                        <p className="leading-relaxed">
                          <strong className="text-slate-950">The Solution:</strong> {item.solution}
                        </p>
                        <p className="leading-relaxed">
                          <strong className="text-slate-950">The Results:</strong> {item.results}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white border border-slate-200 rounded-3xl shadow-sm">
              <Eye size={36} className="mx-auto text-slate-300 animate-bounce mb-3" />
              <h4 className="text-slate-950 text-lg font-black">No Case Studies Located</h4>
              <p className="text-slate-500 text-sm mt-1 font-semibold">Try relaxing search tags or select different categories.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
