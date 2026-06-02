/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Sparkles, FileSearch, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ExitIntentPopupProps {
  onSubmitAudit: (data: { businessName: string; email: string; phone: string; websiteUrl: string }) => void;
}

export default function ExitIntentPopup({ onSubmitAudit }: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Look for mouse leaving the top of the window
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    // Fallback: Show after 45 seconds of reading
    const timer = setTimeout(() => {
      if (!hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    }, 45000);

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(timer);
    };
  }, [hasShown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !email || !phone) return;
    onSubmitAudit({ businessName, email, phone, websiteUrl });
    setSubmitted(true);
    setTimeout(() => {
      setIsVisible(false);
      setSubmitted(false);
    }, 3000);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-amber-500/10"
        >
          {/* Accent Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-2 bg-gradient-to-r from-amber-500 to-yellow-400 blur-xs" />

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="p-6 md:p-8">
            {!submitted ? (
              <>
                <div className="inline-flex items-center gap-2 p-2 px-3 mb-4 rounded-full bg-amber-50 border border-amber-200">
                  <Sparkles size={16} className="text-amber-600 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Leaving So Soon? Exclusive Offer
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">
                  Claim your Free <span className="text-gradient bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">AI Performance Audit</span>
                </h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Before you leave, enter your details below. Our team will analyze your listings, identify revenue leaks, and send you a custom strategic report (Worth ₹10,000) absolutely free.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">
                      Business / Store Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Shinde Organics"
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">
                      Website URL / Store Link
                    </label>
                    <input
                      type="url"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      placeholder="e.g. https://shindeorganics.in"
                      className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">
                        Professional Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase tracking-widest mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 XXXXX"
                        className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-amber-500 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 mt-2 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 rounded-lg font-bold text-sm tracking-wide transition-all duration-300 shadow-md shadow-amber-500/10 active:scale-95 cursor-pointer"
                  >
                    <FileSearch size={18} />
                    Get My Free Audit Now
                    <ArrowRight size={16} />
                  </button>
                </form>

                <div className="mt-4 flex items-center justify-center gap-6 text-slate-500 text-xs text-center border-t border-slate-200 pt-4">
                  <span>🔒 No spam guarantee</span>
                  <span>⚡ Delivery in 24 hours</span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-amber-50 border border-amber-200 text-amber-600 mb-6 font-bold">
                  <CheckCircle2 size={36} className="animate-bounce" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Audit Requested Successfully!</h3>
                <p className="text-slate-600 text-sm max-w-sm">
                  Our Lead Analyst is reviewing your digital storefront channels. We will reach out on your provided email/WhatsApp within 24 hours with your audit.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
