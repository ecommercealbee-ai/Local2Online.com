/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (pageId: string) => {
    onPageChange(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Brand Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-2 cursor-pointer group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/10 group-hover:scale-105 transition-transform duration-300">
              <Cpu size={20} className="text-white font-bold" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center animate-fade-in animate-once">
                Local2Online<span className="text-amber-600 font-extrabold font-mono font-sans underline underline-offset-4 decoration-2 decoration-amber-500/30">.com</span>
              </span>
              <span className="block text-[9px] uppercase tracking-widest text-slate-500 font-extrabold font-sans">
                Ecommerce Intelligence
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                    isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                currentPage === 'admin'
                  ? 'bg-amber-50 border-amber-500/40 text-amber-700'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50/55'
              }`}
            >
              <ShieldCheck size={14} />
              CMS Admin
            </button>

            <button
              onClick={() => handleLinkClick('audit')}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-yellow-550 hover:from-amber-600 hover:to-yellow-600 outline-none text-slate-950 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md shadow-amber-500/10 duration-300 hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              Get Free Audit
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              onClick={() => handleLinkClick('admin')}
              className="p-2 border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg text-xs"
              aria-label="Admin Link"
            >
              <ShieldCheck size={16} />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 border border-slate-200 text-slate-600 hover:text-slate-900 rounded-lg focus:outline-none cursor-pointer hover:bg-slate-50"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200/80 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-bold tracking-wide ${
                      isActive
                        ? 'bg-amber-50 text-amber-700 border-l-2 border-amber-500'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}

              <div className="pt-3 border-t border-slate-200 flex flex-col gap-3">
                <button
                  onClick={() => handleLinkClick('audit')}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 rounded-lg font-bold text-sm tracking-wide cursor-pointer"
                >
                  Get Free Audit
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
