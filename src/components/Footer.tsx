/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Cpu, ArrowRight, CheckCircle, Linkedin, Facebook, Twitter, ShieldAlert } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: string) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8 text-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand details */}
          <div className="space-y-6">
            <button
              onClick={() => {
                onPageChange('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2 text-left focus:outline-none cursor-pointer"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center">
                <Cpu size={20} className="text-white font-bold" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-slate-950 flex items-center">
                  Local2Online<span className="text-amber-600 font-extrabold font-mono font-sans">.com</span>
                </span>
                <span className="block text-[9px] uppercase tracking-widest text-slate-500 font-extrabold">
                  Ecommerce Intelligence
                </span>
              </div>
            </button>
            <p className="text-slate-600 text-sm leading-relaxed">
              We help retail brands, manufacturers, and corporate entities launch, automate, and scale multi-channel store setups to achieve market leadership in the Indian and global marketplaces.
            </p>
            {/* Trust Badges */}
            <div className="flex flex-col gap-2 pt-2">
              <span className="text-xs uppercase font-bold text-slate-500 tracking-widest">
                Our Verification & Trust
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600">
                  <CheckCircle size={10} className="text-amber-500 animate-pulse" />
                  Amazon Ads Certified
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600">
                  <CheckCircle size={10} className="text-amber-500 animate-pulse" />
                  Shopify Partner
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-extrabold text-slate-900 tracking-widest mb-6">
              Agency Solutions
            </h4>
            <ul className="space-y-3.5">
              {[
                { id: 'services', label: 'Ecom Account Setup & Management', param: 'mgmt' },
                { id: 'services', label: 'Shopify Store Development', param: 'shopify' },
                { id: 'services', label: 'WooCommerce Store Development', param: 'woo' },
                { id: 'pricing', label: 'Management Packages & Pricing', param: '' },
                { id: 'portfolio', label: 'Case Studies & Growth Reports', param: '' },
                { id: 'audit', label: 'Book Instant Live Audit', param: '' }
              ].map((link, i) => (
                <li key={i}>
                  <button
                    onClick={() => {
                      onPageChange(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-slate-600 hover:text-slate-900 text-sm transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="text-xs uppercase font-extrabold text-slate-900 tracking-widest mb-6">
              Connect Channels
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Call / WhatsApp (India)</p>
                  <a href="tel:+919820054321" className="text-slate-900 text-sm hover:text-amber-650 transition-colors font-bold">
                    +91 98200 54321
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">Incorporate & Audit Inquiries</p>
                  <a href="mailto:hello@local2online.com" className="text-slate-900 text-sm hover:text-amber-655 transition-colors font-bold break-all">
                    hello@local2online.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">India Headquarters</p>
                  <p className="text-slate-900 text-sm font-semibold leading-relaxed">
                    14th Floor, UB City Plaza, Vittal Mallya Road, Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>
            </div>
            {/* Social media icons */}
            <div className="flex gap-4 pt-4">
              <a href="#linkedin" className="p-2 bg-slate-50 border border-slate-200 hover:border-amber-500 hover:text-amber-600 text-slate-600 rounded-lg transition-colors" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
              <a href="#facebook" className="p-2 bg-slate-50 border border-slate-200 hover:border-amber-500 hover:text-amber-600 text-slate-600 rounded-lg transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#twitter" className="p-2 bg-slate-50 border border-slate-200 hover:border-amber-500 hover:text-amber-600 text-slate-600 rounded-lg transition-colors" aria-label="Twitter">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Column 4: Newsletter Box */}
          <div>
            <h4 className="text-xs uppercase font-extrabold text-slate-900 tracking-widest mb-6">
              Marketing Intelligence
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Get bi-weekly case studies, marketplace algorithm hacks, and AI automated seller insights directly in your inbox.
            </p>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="email@corporation.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs text-slate-900 bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 p-1.5 rounded-md transition-colors cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-3.5 bg-amber-50 border border-amber-500/10 rounded-xl text-center text-xs text-amber-800 font-bold animate-pulse">
                🎉 Subscription active. Welcome to AI Intel!
              </div>
            )}
          </div>
        </div>

        {/* Bottom footer bar */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center md:text-left">
            © {currentYear} Local2Online AI (Local2Online Private Limited). All Rights Reserved. Managed by high-level certified ecommerce experts in Bengaluru, Karnataka, India.
          </p>
          <div className="flex gap-6">
            <button
              onClick={() => onPageChange('admin')}
              className="text-slate-500 hover:text-amber-600 text-xs transition-colors cursor-pointer focus:outline-none flex items-center gap-1"
            >
              <ShieldAlert size={12} />
              Admin Access
            </button>
            <a href="#privacy" className="text-slate-500 hover:text-slate-800 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="text-slate-500 hover:text-slate-800 text-xs transition-colors">
              Terms & Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
