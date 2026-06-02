/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState } from 'react';
import { Search, ChevronRight, BookOpen, Clock, ArrowRight, CornerDownRight, X, Calendar } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogProps {
  blogs: BlogPost[];
}

export default function Blog({ blogs }: BlogProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [chosenArticle, setChosenArticle] = useState<BlogPost | null>(null);

  const categories = ['All', 'Amazon', 'Shopify Development', 'AI Automation'];

  const filteredBlogs = blogs.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase()) ||
                          post.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">
      {/* Top Banner */}
      <section className="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <span className="text-xs uppercase tracking-widest font-extrabold text-amber-500">
          MARKET INSIGHTS
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Academy & Blog System
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Learn e-commerce optimization, listing SEO audits, advertising algorithms, and regional selling tactics published weekly.
        </p>
      </section>

      {/* Main layout */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 border-b border-slate-900 pb-6">
          {/* Search bar */}
          <div className="relative w-full md:max-w-xs animate-fade-in">
            <Search size={16} className="absolute left-3 top-3 text-slate-500" />
            <input
              type="text"
              placeholder="Search articles & guides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-850 focus:border-amber-500 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-slate-600"
            />
          </div>

          {/* Categories Tab list */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto max-w-full pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer focus:outline-none ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/15'
                    : 'bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Directory cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((post) => (
            <article
              key={post.id}
              onClick={() => {
                setChosenArticle(post);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-slate-900 border border-slate-850 hover:border-slate-700 rounded-2xl overflow-hidden shadow-xl hover:-translate-y-1 transition-all duration-305 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Banner wrapper */}
                <div className="h-48 relative overflow-hidden bg-slate-950">
                  <img src={post.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={post.title} />
                  <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-[9px] uppercase font-black tracking-widest px-2.5 py-1 rounded-full border border-amber-400/20 shadow-md">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3.5">
                  <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
                    <p className="flex items-center gap-1"><Calendar size={12} /> {post.createdAt}</p>
                    <p className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</p>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-500 transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-slate-850/60 mt-4 flex items-center justify-between">
                <span className="text-[10px] text-slate-500 font-mono">By {post.author}</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 uppercase tracking-widest group-hover:text-amber-400 transition-colors">
                  Read Guide <ArrowRight size={13} className="group-hover:translate-x-1 duration-300 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Dynamic Reader Slider popup overlay */}
        {chosenArticle && (
          <div className="fixed inset-0 z-50 flex justify-end p-0 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-3xl bg-slate-900 border-l border-slate-800 h-full overflow-y-auto flex flex-col justify-between relative shadow-2xl">
              {/* Close header widget */}
              <div className="sticky top-0 bg-slate-900/90 backdrop-blur border-b border-slate-850 p-5 flex justify-between items-center z-20">
                <div className="flex items-center gap-2">
                  <span className="text-[9px] uppercase font-bold tracking-widest px-3 py-1 bg-amber-500/15 border border-amber-500/40 text-amber-500 rounded-full">
                    {chosenArticle.category}
                  </span>
                </div>
                <button
                  onClick={() => setChosenArticle(null)}
                  className="p-2 border border-slate-800 hover:border-slate-700 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Close article viewer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Editorial reading board */}
              <div className="p-6 sm:p-10 md:p-14 space-y-8 font-sans">
                {/* Title Segment */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-mono">
                    <span>Published: {chosenArticle.createdAt}</span>
                    <span>•</span>
                    <span>Read length: {chosenArticle.readTime}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-tight">
                    {chosenArticle.title}
                  </h2>
                  <p className="text-slate-400 text-sm sm:text-base italic leading-relaxed border-l-2 border-amber-500 pl-3">
                    {chosenArticle.summary}
                  </p>
                </div>

                {/* Banner image */}
                <div className="h-60 sm:h-80 w-full rounded-2xl overflow-hidden bg-slate-950 border border-slate-850">
                  <img src={chosenArticle.imageUrl} className="w-full h-full object-cover" alt="Article layout" />
                </div>

                {/* Body Content */}
                <div className="text-slate-300 text-xs sm:text-sm leading-relaxed space-y-6 whitespace-pre-line font-normal font-sans">
                  {chosenArticle.content}
                </div>
              </div>

              {/* Drawer footer advisory sign-off */}
              <div className="p-6 bg-slate-950 border-t border-slate-850 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80" alt="Author" className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-white uppercase tracking-wider">{chosenArticle.author}</p>
                    <p className="text-[9px] font-semibold text-slate-500 uppercase">Lead Ecom AI Advisor</p>
                  </div>
                </div>
                <button
                  onClick={() => setChosenArticle(null)}
                  className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase rounded-lg transition-colors cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
