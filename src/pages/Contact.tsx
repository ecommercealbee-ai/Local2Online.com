/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, Clock, Calendar, HelpCircle } from 'lucide-react';

interface ContactProps {
  onSubmitContact: (data: { name: string; email: string; phone: string; businessName: string; message: string }) => void;
}

export default function Contact({ onSubmitContact }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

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
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-205 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-600">
          SECURE CHANNEL CAPACITIES
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-955">
          Initiate Core Consultation
        </h1>
        <p className="text-slate-655 text-sm sm:text-base max-w-2xl mx-auto font-semibold">
          Contact our Bengaluru headquarters in UB City or submit your brand registry request below to book an instant callback.
        </p>
      </section>

      {/* Grid columns */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details Left */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-xl sm:text-2xl font-black text-slate-950">Direct Communication Desk</h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
              We coordinate storefront deployments and audits internationally. Reach senior advisory desks directly.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4 p-5 bg-white border border-slate-200 shadow-3xs rounded-2xl">
                <MapPin size={24} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-slate-950 mb-1">Bengaluru Headquarters</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-semibold">
                    Level 15, UB City, Vittal Mallya Road, Bengaluru, Karnataka 560001, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-white border border-slate-200 shadow-3xs rounded-2xl">
                <Phone size={24} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-slate-955 mb-1">PPC & Audit Hotline (India)</h4>
                  <a href="tel:+919876543210" className="text-amber-650 hover:text-amber-700 text-xs sm:text-sm font-black block">
                    +91 98765 43210
                  </a>
                  <p className="text-slate-500 text-[10px] uppercase font-bold mt-1">Mondays to Saturdays, 10:00 AM — 7:00 PM IST</p>
                </div>
              </div>

              <div className="flex gap-4 p-5 bg-white border border-slate-200 shadow-3xs rounded-2xl">
                <Mail size={24} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-slate-950 mb-1">Administrative & SLA Inquiries</h4>
                  <a href="mailto:hello@local2online.com" className="text-amber-650 hover:text-amber-700 text-xs sm:text-sm font-black block break-all">
                    hello@local2online.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form details right */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full" />
            <div className="relative z-10 space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-xl font-black tracking-tight text-slate-950 mb-1">Submit Inquiry</h3>
                <p className="text-slate-500 text-xs font-semibold">Your details are bound to our secure storage client ledger.</p>
              </div>

              {!submitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4 font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                        Seller / Contact Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="rahul@mybrand.in"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                        Direct Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                        Company / Brand Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Apex E-Retail Solutions Private Limited"
                        className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-550 uppercase tracking-widest mb-1">
                      Brief description of your product catalog / brand objectives
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. We seek an end-to-end launch on Amazon India & Flipkart portal optimization..."
                      className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400 resize-none font-bold"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 rounded-xl font-extrabold text-xs uppercase tracking-wider transition-all duration-300 hover:opacity-95 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer"
                  >
                    Submit Secure Strategy Inquiry
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center animate-pulse">
                  <div className="w-16 h-16 rounded-full bg-amber-550/10 text-amber-500 flex items-center justify-center border border-amber-500/20 mb-4 animate-bounce">
                    <CheckCircle size={32} />
                  </div>
                  <h4 className="text-xl font-black text-slate-950 mb-2">Message Dispatched!</h4>
                  <p className="text-slate-605 text-xs max-w-sm leading-relaxed font-semibold">
                    We have successfully logged your inquiry inside the Local2Online lead dashboard. A certified operations advisor will reach out shortly.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
