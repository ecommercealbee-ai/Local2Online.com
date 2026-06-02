/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const handleSend = () => {
    const defaultText = "Hi ApexEcom AI, I'd like to schedule a free consultation for my store.";
    const queryText = encodeURIComponent(message.trim() || defaultText);
    const phoneNumber = "919820054321"; // Format country code without leading +
    window.open(`https://wa.me/${phoneNumber}?text=${queryText}`, '_blank', 'noreferrer');
    setIsOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="bottom-20 right-0 absolute w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden shadow-emerald-500/5"
          >
            {/* Widget Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
                    alt="Support Consultant"
                    className="w-10 h-10 rounded-full border-2 border-white/20 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full animate-ping" />
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div>
                  <h4 className="font-bold text-sm leading-tight">Pooja Sharma</h4>
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <span>Active Now</span> • <span>Ecom Growth Creator</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-all"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chats Body */}
            <div className="p-4 bg-slate-50 max-h-60 overflow-y-auto space-y-3">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 max-w-[85%] text-slate-700 text-[11px] leading-relaxed font-semibold shadow-2xs">
                Namaste! Hello! I help brands launch & scale on Amazon India, Flipkart, Meesho, and Shopify.
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-slate-200 max-w-[85%] text-slate-700 text-[11px] leading-relaxed font-semibold shadow-2xs">
                How can we partner with your business today? Ask me about a Free Store Audit.
              </div>
            </div>

            {/* Input Footer */}
            <div className="p-3 bg-slate-50 border-t border-slate-200 flex gap-2">
              <input
                type="text"
                placeholder="Ask us anything..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSend();
                }}
                className="flex-1 px-3 py-1.5 text-xs text-slate-900 bg-white border border-slate-200 focus:border-emerald-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-400"
              />
              <button
                onClick={handleSend}
                className="bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Send"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-600/10 font-bold hover:bg-emerald-500 float-right cursor-pointer"
      >
        <MessageSquare size={20} className="fill-white text-white" />
        <span className="hidden sm:inline text-xs uppercase tracking-wider">Chat on WhatsApp</span>
      </motion.button>
    </div>
  );
}
