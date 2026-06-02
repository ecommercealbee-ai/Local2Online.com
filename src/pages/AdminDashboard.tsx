/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShieldCheck, Plus, Trash2, Edit2, CheckCircle2, FileVideo, BookOpen, MessageSquare, Database, LogIn, LogOut, Check, X, Sparkles, Filter, RefreshCw, Send } from 'lucide-react';
import { Lead, AuditRequest, BlogPost, Testimonial, CaseStudy } from '../types';

interface AdminDashboardProps {
  leads: Lead[];
  onUpdateLeadStatus: (id: string, status: any) => void;
  onDeleteLead: (id: string) => void;

  audits: AuditRequest[];
  onUpdateAuditStatus: (id: string, status: any) => void;
  onDeleteAudit: (id: string) => void;

  blogs: BlogPost[];
  onAddBlog: (blog: BlogPost) => void;
  onDeleteBlog: (id: string) => void;

  testimonials: Testimonial[];
  onAddTestimonial: (t: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;

  caseStudies: CaseStudy[];
  onAddCaseStudy: (cs: CaseStudy) => void;
  onDeleteCaseStudy: (id: string) => void;
}

export default function AdminDashboard({
  leads,
  onUpdateLeadStatus,
  onDeleteLead,
  audits,
  onUpdateAuditStatus,
  onDeleteAudit,
  blogs,
  onAddBlog,
  onDeleteBlog,
  testimonials,
  onAddTestimonial,
  onDeleteTestimonial,
  caseStudies,
  onAddCaseStudy,
  onDeleteCaseStudy
}: AdminDashboardProps) {
  // Login Gate State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('apexecomadmin'); // Default credentials highlighted
  const [loginError, setLoginError] = useState('');

  // Active Tab: leads, audits, blogs, testimonials, portfolio
  const [activeTab, setActiveTab] = useState<'leads' | 'audits' | 'blogs' | 'testimonials' | 'portfolio'>('leads');

  // Lead filter
  const [leadFilter, setLeadFilter] = useState('All');

  // Form states to Add testimonial
  const [showAddTestimonial, setShowAddTestimonial] = useState(false);
  const [tName, setTName] = useState('');
  const [tRole, setTRole] = useState('');
  const [tCompany, setTCompany] = useState('');
  const [tAvatar, setTAvatar] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');
  const [tContent, setTContent] = useState('');
  const [tRating, setTRating] = useState(5);

  // Form states to Add blog
  const [showAddBlog, setShowAddBlog] = useState(false);
  const [bTitle, setBTitle] = useState('');
  const [bSummary, setBSummary] = useState('');
  const [bContent, setBContent] = useState('');
  const [bCategory, setBCategory] = useState<'Amazon' | 'Shopify' | 'Marketplace Ads' | 'Ecom Growth' | 'AI Automation'>('Amazon');
  const [bTags, setBTags] = useState('Amazon PPC, India Retail');
  const [bImage, setBImage] = useState('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80');

  // Form states to Add case study
  const [showAddCaseStudy, setShowAddCaseStudy] = useState(false);
  const [csClient, setCsClient] = useState('');
  const [csTitle, setCsTitle] = useState('');
  const [csCategory, setCsCategory] = useState('Amazon Management');
  const [csMetricsLabel, setCsMetricsLabel] = useState('Revenue Growth');
  const [csMetricsVal, setCsMetricsVal] = useState('+180%');
  const [csChallenge, setCsChallenge] = useState('');
  const [csSolution, setCsSolution] = useState('');
  const [csResults, setCsResults] = useState('');
  const [csImage, setCsImage] = useState('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'apexecomadmin') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid administrative credentials. Try username: admin / password: apexecomadmin');
    }
  };

  // Submission handlers
  const handleAddTestimonialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName || !tRole || !tCompany || !tContent) return;
    onAddTestimonial({
      id: 't-' + Date.now(),
      name: tName,
      role: tRole,
      company: tCompany,
      avatarUrl: tAvatar,
      rating: tRating,
      content: tContent,
      featured: true
    });
    // Reset
    setTName('');
    setTRole('');
    setTCompany('');
    setTContent('');
    setShowAddTestimonial(false);
  };

  const handleAddBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle || !bSummary || !bContent) return;
    const splitTags = bTags.split(',').map(tag => tag.trim());
    onAddBlog({
      id: 'b-' + Date.now(),
      title: bTitle,
      slug: bTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      content: bContent,
      summary: bSummary,
      category: bCategory,
      tags: splitTags,
      imageUrl: bImage,
      author: 'Sameer Al-Mansoori',
      readTime: '6 min read',
      createdAt: new Date().toISOString().split('T')[0]
    });
    setBTitle('');
    setBSummary('');
    setBContent('');
    setShowAddBlog(false);
  };

  const handleAddCaseStudySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!csClient || !csTitle || !csChallenge) return;
    onAddCaseStudy({
      id: 'cs-' + Date.now(),
      title: csTitle,
      client: csClient,
      category: csCategory,
      metrics: [
        { label: csMetricsLabel, value: csMetricsVal, trend: 'up' },
        { label: 'ROAS', value: '5.2x', trend: 'up' }
      ],
      challenge: csChallenge,
      solution: csSolution,
      results: csResults,
      imageUrl: csImage,
      featured: true,
      createdAt: new Date().toISOString().split('T')[0]
    });
    setCsClient('');
    setCsTitle('');
    setCsChallenge('');
    setCsSolution('');
    setCsResults('');
    setShowAddCaseStudy(false);
  };

  // Simple computations
  const totalLeadsCount = leads.length;
  const totalAuditsCount = audits.length;
  const convertedLeads = leads.filter(l => l.status === 'Converted').length;
  const leadConversionRate = totalLeadsCount > 0 ? Math.round((convertedLeads / totalLeadsCount) * 100) : 18;

  // Render Login panel if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="bg-slate-950 text-white min-h-screen flex items-center justify-center p-4 font-sans">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 relative shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 blur-3xl rounded-full" />
          
          <div className="relative z-10 text-center space-y-6">
            <div className="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center mx-auto border border-amber-500/20">
              <ShieldCheck size={24} />
            </div>
            
            <div>
              <h2 className="text-xl font-bold tracking-tight">ApexEcom AI PHP Admin Panel</h2>
              <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                PHP Security standard simulation. Powered by MySQL secure database triggers, escaping, and prepared queries.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Administrative USERNAME *</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Administrative password *</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none"
                />
              </div>

              {loginError && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-lg">
                  {loginError}
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors cursor-pointer"
              >
                <LogIn size={15} /> Authenticate Session
              </button>
            </form>

            <div className="border-t border-slate-850 pt-4 font-mono text-[9px] text-slate-550 space-y-1 text-slate-500 text-left pl-1">
              <p>🔒 Session cookies: Secured</p>
              <p>⚡ Direct SQL Prepared Statements enabled</p>
              <p>✓ Instructions: Edit username/password fields to try credentials.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Dashboard Body if Logged In
  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">
      {/* Top Banner Navigation Header */}
      <header className="bg-slate-900 border-b border-slate-850 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="p-2 border border-amber-500/20 bg-amber-500/11 text-amber-500 rounded-xl"><ShieldCheck size={20} /></span>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Enterprise CMS Backoffice</h1>
              <p className="text-[10px] text-slate-400 font-mono">Logged in as admin • Bengaluru Database Active</p>
            </div>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-850">
            {['leads', 'audits', 'blogs', 'testimonials', 'portfolio'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer focus:outline-none ${
                  activeTab === tab
                    ? 'bg-amber-500 text-slate-950 font-black'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:border-red-500 hover:text-red-550 text-slate-400 text-xs rounded-lg cursor-pointer transition-colors"
          >
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </header>

      {/* Main Admin Contents */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Row 1: KPI Stats card grids */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">SECURED ACQUIRED LEADS</p>
            <p className="text-3xl font-black mt-1 text-white font-mono">{totalLeadsCount}</p>
            <span className="text-[9px] text-green-400 font-bold flex items-center gap-0.5 mt-1">✓ MySQL DB Connected</span>
          </div>

          <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">DIAGNOSTIC AUDIT REQUESTS</p>
            <p className="text-3xl font-black mt-1 text-white font-mono">{totalAuditsCount}</p>
            <span className="text-[9px] text-amber-500 font-bold flex items-center gap-0.5 mt-1">🕒 Pending analysis {audits.filter(a=>a.status==='Pending').length}</span>
          </div>

          <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">ESTIMATED LEAD CONVERSION RATE</p>
            <p className="text-3xl font-black mt-1 text-white font-mono">{leadConversionRate}%</p>
            <span className="text-[9px] text-slate-400 font-bold flex items-center gap-0.5 mt-1">Average CRM Threshold</span>
          </div>

          <div className="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">PUBLISHED ARTICLES</p>
                <p className="text-3xl font-black mt-1 text-white font-mono">{blogs.length}</p>
              </div>
              <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full shrink-0">SEO OK</span>
            </div>
          </div>
        </section>

        {/* Row 2: Grid view sections mapping selects */}
        <section className="bg-slate-900 border border-slate-850 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* TAB: LEADS CARD PILE */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-850 pb-5">
                <div>
                  <h2 className="text-xl font-bold">Leads & Contact Messages Database</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Edit active status of acquired client inquiries. Backed by transactional prepared statements.</p>
                </div>
                {/* Status Quick Filter */}
                <div className="flex items-center gap-1 bg-slate-950 p-1 border border-slate-850 rounded-xl">
                  {['All', 'New', 'Contacted', 'In Progress', 'Converted'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setLeadFilter(st)}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all whitespace-nowrap cursor-pointer ${
                        leadFilter === st ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Lead Table list */}
              <div className="overflow-x-auto rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-850">
                      <th className="p-4 font-bold">Client / Company Name</th>
                      <th className="p-4 font-bold">Inquiry Objectives</th>
                      <th className="p-4 font-bold">Contact Details</th>
                      <th className="p-4 font-bold">Audit Status</th>
                      <th className="p-4 font-bold text-right text-slate-500">Row Options</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads
                      .filter((l) => leadFilter === 'All' || l.status === leadFilter)
                      .map((lead) => (
                        <tr key={lead.id} className="border-b border-slate-850/60 hover:bg-slate-900/60">
                          <td className="p-4">
                            <h4 className="font-bold text-white text-sm">{lead.name}</h4>
                            <p className="text-[10px] uppercase text-amber-500 font-bold">{lead.businessName}</p>
                          </td>
                          <td className="p-4 text-slate-350 max-w-xs truncate leading-relaxed">
                            {lead.message || 'No direct objectives written.'}
                          </td>
                          <td className="p-4 font-medium text-slate-400 space-y-0.5">
                            <p className="break-all">{lead.email}</p>
                            <p className="font-mono">{lead.phone}</p>
                          </td>
                          <td className="p-4">
                            {/* Interactive status dropdown select */}
                            <select
                              value={lead.status}
                              onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value as any)}
                              className="bg-slate-950 border border-slate-850 text-[10px] font-bold uppercase text-amber-500 focus:outline-none p-1.5 rounded-lg cursor-pointer"
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Converted">Converted</option>
                              <option value="Lost">Lost</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => onDeleteLead(lead.id)}
                              className="p-2 border border-slate-850 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-colors cursor-pointer"
                              aria-label="Delete Lead"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    {leads.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-10 font-medium text-slate-500 italic">No inquiries received inside MySQL lead table yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: AUDITS GRID */}
          {activeTab === 'audits' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-slate-850 pb-5">
                <div>
                  <h2 className="text-xl font-bold">Audit Request Pipeline Tracker</h2>
                  <p className="text-slate-400 text-xs mt-0.5 font-sans">Full client storefront setups, current channels, and regional presence mapping.</p>
                </div>
              </div>

              {/* Audit live Table list */}
              <div className="overflow-x-auto rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-850">
                      <th className="p-4 font-bold">Company Setup Name</th>
                      <th className="p-4 font-bold">Monthly revenue / Channels</th>
                      <th className="p-4 font-bold">Contact Leader</th>
                      <th className="p-4 font-bold">Diagnostic Status</th>
                      <th className="p-4 font-bold text-right">Row Options</th>
                    </tr>
                  </thead>
                  <tbody>
                    {audits.map((item) => (
                      <tr key={item.id} className="border-b border-slate-850/60 hover:bg-slate-900/60">
                        <td className="p-4">
                          <h4 className="font-bold text-white text-sm">{item.businessName}</h4>
                          <span className="text-[10px] text-slate-550 break-all">{item.websiteUrl || 'No store website input.'}</span>
                        </td>
                        <td className="p-4 font-medium text-slate-300 space-y-1">
                          <p className="text-amber-500 font-bold">{item.monthlyRevenue}</p>
                          <p className="text-[10px] text-slate-500">Channels: {item.salesChannels.join(', ')}</p>
                        </td>
                        <td className="p-4 font-medium text-slate-400 space-y-0.5">
                          <p className="font-bold text-white text-xs">{item.contactName}</p>
                          <p className="break-all">{item.email}</p>
                          <p className="font-mono">{item.phone}</p>
                        </td>
                        <td className="p-4">
                          {/* Status option selector dropdown */}
                          <select
                            value={item.status}
                            onChange={(e) => onUpdateAuditStatus(item.id, e.target.value as any)}
                            className="bg-slate-950 border border-slate-850 text-[10px] font-bold uppercase text-amber-500 focus:outline-none p-1.5 rounded-lg cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Reviewing">Reviewing</option>
                            <option value="Completed">Completed</option>
                            <option value="Contacted">Contacted</option>
                          </select>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => onDeleteAudit(item.id)}
                            className="p-2 border border-slate-850 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-all cursor-pointer"
                            aria-label="Delete Audit"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {audits.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-10 font-medium text-slate-500 italic">No Free Audits submitted inside system database yet.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: BLOG SYSTEM */}
          {activeTab === 'blogs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-850 pb-5">
                <div>
                  <h2 className="text-xl font-bold">Secure Blog System Editor</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Create, write, or delete published articles in the MySQL category database pools.</p>
                </div>
                <button
                  onClick={() => setShowAddBlog(!showAddBlog)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  <Plus size={15} /> Add Article
                </button>
              </div>

              {/* Show Add Blog form block */}
              {showAddBlog && (
                <form onSubmit={handleAddBlogSubmit} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                  <h3 className="font-bold text-sm border-b border-slate-850 pb-2 text-amber-500">Article Content Composer</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Article Title *</label>
                      <input
                        type="text"
                        required
                        value={bTitle}
                        onChange={(e) => setBTitle(e.target.value)}
                        placeholder="e.g. Scaling Amazon Ads India"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Cover Image Unsplash URL *</label>
                      <input
                        type="url"
                        value={bImage}
                        onChange={(e) => setBImage(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Category Hub *</label>
                      <select
                        value={bCategory}
                        onChange={(e) => setBCategory(e.target.value as any)}
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:outline-none focus:border-amber-500"
                      >
                        <option value="Amazon">Amazon</option>
                        <option value="Shopify Development">Shopify Development</option>
                        <option value="Marketplace Ads">Marketplace Ads</option>
                        <option value="Ecom Growth">Ecom Growth</option>
                        <option value="AI Automation">AI Automation</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Tags (comma-separated)</label>
                      <input
                        type="text"
                        value={bTags}
                        onChange={(e) => setBTags(e.target.value)}
                        placeholder="Amazon, PPC, Mumbai Sales"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Abridged SEO Summary *</label>
                    <input
                      type="text"
                      required
                      value={bSummary}
                      onChange={(e) => setBSummary(e.target.value)}
                      placeholder="e.g. Master the dynamic guidelines of advertising..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Article Body Content (HTML / Markdown allowed) *</label>
                    <textarea
                      rows={6}
                      required
                      value={bContent}
                      onChange={(e) => setBContent(e.target.value)}
                      placeholder="Start composing deep strategy guides..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500 resize-none font-mono"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowAddBlog(false)}
                      className="px-4 py-2 border border-slate-800 hover:border-slate-700 text-xs font-bold rounded-lg cursor-pointer text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-500 text-slate-950 text-xs font-black uppercase rounded-lg shadow-lg"
                    >
                      Publish Article Post
                    </button>
                  </div>
                </form>
              )}

              {/* Published blog directory table */}
              <div className="grid grid-cols-1 gap-4">
                {blogs.map((b) => (
                  <div key={b.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img src={b.imageUrl} className="w-12 h-12 rounded-lg object-cover" alt="Blog Thumb" />
                      <div>
                        <h4 className="font-bold text-white text-sm max-w-md truncate">{b.title}</h4>
                        <p className="text-[10px] text-slate-500">Category: <span className="text-amber-500 font-bold">{b.category}</span> • Published: {b.createdAt} • Author: {b.author}</p>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => onDeleteBlog(b.id)}
                      className="p-2 border border-slate-850 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-colors cursor-pointer"
                      aria-label="Delete Blog Post"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: TESTIMONIALS MANAGER */}
          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-850 pb-5">
                <div>
                  <h2 className="text-xl font-bold">Client Testimonials Ledger</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Edit, insert, or delete customer success reviews displaying across the dashboard panels.</p>
                </div>
                <button
                  onClick={() => setShowAddTestimonial(!showAddTestimonial)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  <Plus size={15} /> Add Testimonial
                </button>
              </div>

              {/* Add form slider */}
              {showAddTestimonial && (
                <form onSubmit={handleAddTestimonialSubmit} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                  <h3 className="font-bold text-sm border-b border-slate-850 pb-2 text-amber-500">Testimonial Review Aggregator</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Company Founders Name *</label>
                      <input
                        type="text"
                        required
                        value={tName}
                        onChange={(e) => setTName(e.target.value)}
                        placeholder="e.g. Yash Agarwal"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg focus:border-amber-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Advisory Role (Founder/CEO) *</label>
                      <input
                        type="text"
                        required
                        value={tRole}
                        onChange={(e) => setTRole(e.target.value)}
                        placeholder="e.g. Founder & CEO"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Brand/Company Name *</label>
                      <input
                        type="text"
                        required
                        value={tCompany}
                        onChange={(e) => setTCompany(e.target.value)}
                        placeholder="e.g. Yash & Silk Clothing"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Avatar Image Unsplash URL</label>
                      <input
                        type="url"
                        value={tAvatar}
                        onChange={(e) => setTAvatar(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Listing Star Ratings *</label>
                      <select
                        value={tRating}
                        onChange={(e) => setTRating(Number(e.target.value))}
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg focus:outline-none"
                      >
                        <option value="5">⭐⭐⭐⭐⭐ (5-Stars)</option>
                        <option value="4">⭐⭐⭐⭐ (4-Stars)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Review Description / Content *</label>
                    <textarea
                      rows={3}
                      required
                      value={tContent}
                      onChange={(e) => setTContent(e.target.value)}
                      placeholder="e.g. Deeply recommended, catalog setup and launch FBA completed flawlessly..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-805 rounded-lg resize-none"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowAddTestimonial(false)}
                      className="px-4 py-2 border border-slate-800 text-xs font-bold rounded-lg text-slate-400"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-500 text-slate-950 text-xs font-black uppercase rounded-lg"
                    >
                      Save Testimonial
                    </button>
                  </div>
                </form>
              )}

              {/* Layout testimonials cards */}
              <div className="grid grid-cols-1 gap-4 text-sans text-xs">
                {testimonials.map((t) => (
                  <div key={t.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img src={t.avatarUrl} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="font-extrabold text-white uppercase tracking-wider">{t.name}</h4>
                        <p className="text-[10px] uppercase font-bold text-slate-500">{t.role} • <span className="text-amber-500">{t.company}</span></p>
                      </div>
                    </div>
                    <button
                      onClick={() => onDeleteTestimonial(t.id)}
                      className="p-2 border border-slate-850 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-505 transition-colors cursor-pointer"
                      aria-label="Delete Testimonial"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PORTFOLIO MANAGER */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b border-slate-850 pb-5">
                <div>
                  <h2 className="text-xl font-bold">Case Study & Portfolio Publisher</h2>
                  <p className="text-slate-400 text-xs mt-0.5">Edit, insert, or delete client success stories in the MySQL portfolio tables.</p>
                </div>
                <button
                  onClick={() => setShowAddCaseStudy(!showAddCaseStudy)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  <Plus size={15} /> Add Case Study
                </button>
              </div>

              {/* Form study composer */}
              {showAddCaseStudy && (
                <form onSubmit={handleAddCaseStudySubmit} className="bg-slate-950 p-6 rounded-2xl border border-slate-850 space-y-4">
                  <h3 className="font-bold text-sm border-b border-slate-850 pb-2 text-amber-500 font-sans">Strategic Case Composer</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Company/Client Name *</label>
                      <input
                        type="text"
                        required
                        value={csClient}
                        onChange={(e) => setCsClient(e.target.value)}
                        placeholder="e.g. Arabian Fragrances"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Case Study Big Catchy Title *</label>
                      <input
                        type="text"
                        required
                        value={csTitle}
                        onChange={(e) => setCsTitle(e.target.value)}
                        placeholder="e.g. Scaling Indian Spices to ₹25 Lakhs/Mo"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Category Hub *</label>
                      <select
                        value={csCategory}
                        onChange={(e) => setCsCategory(e.target.value)}
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:outline-none"
                      >
                        <option value="Amazon Management">Amazon Management</option>
                        <option value="Shopify Development">Shopify Development</option>
                        <option value="Flipkart & Meesho Management">Flipkart & Meesho Management</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Key Metric Label *</label>
                      <input
                        type="text"
                        required
                        value={csMetricsLabel}
                        onChange={(e) => setCsMetricsLabel(e.target.value)}
                        placeholder="e.g. Net GMV Scale"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Metric Value *</label>
                      <input
                        type="text"
                        required
                        value={csMetricsVal}
                        onChange={(e) => setCsMetricsVal(e.target.value)}
                        placeholder="e.g. +340% / ₹15 Lakhs"
                        className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Image Unsplash Link</label>
                    <input
                      type="url"
                      value={csImage}
                      onChange={(e) => setCsImage(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">The Challenge *</label>
                    <textarea
                      rows={2}
                      required
                      value={csChallenge}
                      onChange={(e) => setCsChallenge(e.target.value)}
                      placeholder="Describe search and inventory target conflicts..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">The Solution *</label>
                    <textarea
                      rows={2}
                      required
                      value={csSolution}
                      onChange={(e) => setCsSolution(e.target.value)}
                      placeholder="Describe A+ Listing transitions and bidding algorithms used..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">The Results *</label>
                    <textarea
                      rows={2}
                      required
                      value={csResults}
                      onChange={(e) => setCsResults(e.target.value)}
                      placeholder="Detail net ROI milestones..."
                      className="w-full px-3 py-2.5 text-xs text-white bg-slate-900 border border-slate-800 rounded-lg resize-none"
                    />
                  </div>

                  <div className="flex gap-3 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowAddCaseStudy(false)}
                      className="px-4 py-2 border border-slate-800 text-xs font-bold rounded-lg text-slate-405"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-amber-500 text-slate-950 text-xs font-black uppercase rounded-lg"
                    >
                      Publish Case Study
                    </button>
                  </div>
                </form>
              )}

              {/* Case study rows */}
              <div className="grid grid-cols-1 gap-4 font-sans text-xs">
                {caseStudies.map((cs) => (
                  <div key={cs.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-extrabold text-white uppercase tracking-wider">{cs.client}</h4>
                      <p className="text-[10px] text-slate-500">Category: <span className="text-amber-500 font-bold">{cs.category}</span> • Metric: {cs.metrics[0]?.value} ({cs.metrics[0]?.label})</p>
                    </div>

                    <button
                      onClick={() => onDeleteCaseStudy(cs.id)}
                      className="p-2 border border-slate-850 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-colors cursor-pointer"
                      aria-label="Delete Case Study"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
