/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Award, TrendingUp, Users, Cpu, FileClock } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <Cpu className="text-amber-600" size={24} />, t: 'Ecom Intelligence', d: 'We bypass standard guesswork. Every operational adjustment, image test, and search bidding flow is guided by rigorous dashboard statistics.' },
    { icon: <Shield className="text-amber-600" size={24} />, t: 'Absolute Safety First', d: 'We secure client catalogs, enforce Amazon IP Accelerators, build compliant terms, and maintain perfect seller health parameters.' },
    { icon: <TrendingUp className="text-amber-600" size={24} />, t: 'ROI Obsessed Alignment', d: 'We only measure metrics that count—net profitability, ROAS multiples, average order values (AOV), and FBA inventory shelf-life reduction.' }
  ];

  const team = [
    {
      name: 'Mohammed Sameer',
      role: 'Founder & Principal Advisor',
      bio: 'Ex-Amazon Seller with 12+ years designing e-commerce portfolios. Led expansion audits for over 70 retail brands in UB City, Bengaluru.',
      imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Senior Listing Optimizer',
      bio: 'Copywriting and search cataloging lead. Specializes in keyword localization models for Indian & global marketplaces (Amazon India, Flipkart, Meesho, Shopify).',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'
    },
    {
      name: 'Alistair Ross',
      role: 'Storefront Architect & CRO',
      bio: 'Frontend specialist with decade-long experience programming custom high-speed Shopify stores integrated with Indian payment loops and custom COD engines.',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-205 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
          WHO WE PARTNER WITH
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-950">
          Pioneering Digital Scale
        </h1>
        <p className="text-slate-655 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-semibold">
          Founded on data-first operations, Local2Online AI has grown from a boutique Indian e-commerce consulting team into a full-scale AI-powered marketplace management agency managing Crores in annual revenues.
        </p>
      </section>

      {/* SECTION: MISSION & VISION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-205 p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-2xl rounded-full" />
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2 border border-amber-200 bg-amber-50 text-amber-700 rounded-lg"><Sparkles size={18} /></span>
              <h3 className="text-xl font-black text-slate-950">Our Ultimate Mission</h3>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              To maximize corporate footprint and store health. We dismantle complex marketplace barriers, deploy custom programmatic bid automations, and provide localized cataloging techniques so brands win permanent consumer share on Amazon, Shopify, Flipkart, and Meesho.
            </p>
          </div>

          <div className="bg-white border border-slate-205 p-8 sm:p-10 rounded-3xl relative overflow-hidden shadow-sm">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-2xl rounded-full" />
            <div className="flex items-center gap-3 mb-4">
              <span className="p-2 border border-amber-200 bg-amber-50 text-amber-700 rounded-lg"><Award size={18} /></span>
              <h3 className="text-xl font-black text-slate-955">Our Core Vision</h3>
            </div>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              To represent the most trusted and technically robust full-stack e-commerce asset manager in India and globally, serving as the default choice for sellers aiming to generate compound organic profitability on premium platform panels passively.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION: CORE VALUES */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950">How We Accomplish Targets</h2>
            <p className="text-slate-550 text-xs uppercase tracking-wider font-extrabold mt-1">Our Immutable Core Values</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-white border border-slate-201 p-6 rounded-2xl space-y-4 shadow-3xs">
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-150">
                  {v.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-950 mb-2">{v.t}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: EXEC TEAM */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-955">Our Senior Operators</h2>
          <p className="text-slate-655 text-xs sm:text-sm mt-2 font-semibold">Dedicated engineers running and auditing your sales channels around the clock.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((t, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-3xl overflow-hidden group shadow-sm">
              <div className="h-60 relative overflow-hidden bg-slate-100">
                <img
                  src={t.imageUrl}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={t.name}
                />
              </div>
              <div className="p-6 space-y-3 font-sans">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-slate-955">{t.name}</h3>
                  <p className="text-xs uppercase font-extrabold text-amber-750 text-amber-700">{t.role}</p>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">{t.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
