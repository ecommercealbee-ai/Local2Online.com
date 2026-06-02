/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ExitIntentPopup from './components/ExitIntentPopup';
import WhatsAppWidget from './components/WhatsAppWidget';

import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import FreeAudit from './pages/FreeAudit';
import AdminDashboard from './pages/AdminDashboard';
import Blog from './pages/Blog';

import { Lead, AuditRequest, BlogPost, Testimonial, CaseStudy } from './types';
import { INITIAL_TESTIMONIALS, INITIAL_CASE_STUIdES, INITIAL_BLOGS } from './data';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  // Unified persistent global state mimicking database tables
  const [leads, setLeads] = useState<Lead[]>([]);
  const [audits, setAudits] = useState<AuditRequest[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);

  // Page tracking scroll-reset
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Loading initial state schemas if empty
  useEffect(() => {
    const loadedLeads = localStorage.getItem('apexecom_leads');
    if (loadedLeads) {
      setLeads(JSON.parse(loadedLeads));
    } else {
      const defaultLeads: Lead[] = [
        {
          id: 'l-1',
          name: 'Sameer Shinde',
          businessName: 'Shinde Organics India',
          email: 'sameer@shindeorganics.in',
          phone: '+91 98200 12345',
          message: 'We seek to transition over 150 SKUs of organic herbal products onto Amazon.in and need dynamic SEO optimizations.',
          status: 'New',
          createdAt: '2026-06-01 10:20 IST'
        },
        {
          id: 'l-2',
          name: 'Priya Sharma',
          businessName: 'Amara Apparel Mumbai',
          email: 'priya@amara.in',
          phone: '+91 91234 56789',
          message: 'Our Shopify store has extremely low conversion rates (under 1.1%). Need CRO audit and Indian UPI / BNPL integrations.',
          status: 'In Progress',
          createdAt: '2026-05-30 14:15 IST'
        }
      ];
      localStorage.setItem('apexecom_leads', JSON.stringify(defaultLeads));
      setLeads(defaultLeads);
    }

    const loadedAudits = localStorage.getItem('apexecom_audits');
    if (loadedAudits) {
      setAudits(JSON.parse(loadedAudits));
    } else {
      const defaultAudits: AuditRequest[] = [
        {
          id: 'a-1',
          businessName: 'AyurBloom Wellness',
          websiteUrl: 'https://ayurbloom.in',
          salesChannels: ['Shopify Store', 'Amazon India'],
          marketplacePresence: ['India'],
          monthlyRevenue: '₹1 Lakh - 5 Lakh',
          contactName: 'Karan Mehra',
          email: 'karan@ayurbloom.in',
          phone: '+91 98765 43210',
          status: 'Pending',
          createdAt: '2026-06-02 08:30 IST'
        }
      ];
      localStorage.setItem('apexecom_audits', JSON.stringify(defaultAudits));
      setAudits(defaultAudits);
    }

    const loadedBlogs = localStorage.getItem('apexecom_blogs');
    if (loadedBlogs) {
      setBlogs(JSON.parse(loadedBlogs));
    } else {
      localStorage.setItem('apexecom_blogs', JSON.stringify(INITIAL_BLOGS));
      setBlogs(INITIAL_BLOGS);
    }

    const loadedTestimonials = localStorage.getItem('apexecom_testimonials');
    if (loadedTestimonials) {
      setTestimonials(JSON.parse(loadedTestimonials));
    } else {
      localStorage.setItem('apexecom_testimonials', JSON.stringify(INITIAL_TESTIMONIALS));
      setTestimonials(INITIAL_TESTIMONIALS);
    }

    const loadedCaseStudies = localStorage.getItem('apexecom_case_studies');
    if (loadedCaseStudies) {
      setCaseStudies(JSON.parse(loadedCaseStudies));
    } else {
      localStorage.setItem('apexecom_case_studies', JSON.stringify(INITIAL_CASE_STUIdES));
      setCaseStudies(INITIAL_CASE_STUIdES);
    }
  }, []);

  // Sync helpers
  const saveLeadsToStorage = (updated: Lead[]) => {
    setLeads(updated);
    localStorage.setItem('apexecom_leads', JSON.stringify(updated));
  };

  const saveAuditsToStorage = (updated: AuditRequest[]) => {
    setAudits(updated);
    localStorage.setItem('apexecom_audits', JSON.stringify(updated));
  };

  const saveBlogsToStorage = (updated: BlogPost[]) => {
    setBlogs(updated);
    localStorage.setItem('apexecom_blogs', JSON.stringify(updated));
  };

  const saveTestimonialsToStorage = (updated: Testimonial[]) => {
    setTestimonials(updated);
    localStorage.setItem('apexecom_testimonials', JSON.stringify(updated));
  };

  const saveCaseStudiesToStorage = (updated: CaseStudy[]) => {
    setCaseStudies(updated);
    localStorage.setItem('apexecom_case_studies', JSON.stringify(updated));
  };

  // State Action loops
  const handleUpdateLeadStatus = (id: string, status: any) => {
    const updated = leads.map(l => l.id === id ? { ...l, status } : l);
    saveLeadsToStorage(updated);
  };

  const handleDeleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    saveLeadsToStorage(updated);
  };

  const handleUpdateAuditStatus = (id: string, status: any) => {
    const updated = audits.map(a => a.id === id ? { ...a, status } : a);
    saveAuditsToStorage(updated);
  };

  const handleDeleteAudit = (id: string) => {
    const updated = audits.filter(a => a.id !== id);
    saveAuditsToStorage(updated);
  };

  const handleAddBlog = (blog: BlogPost) => {
    const updated = [blog, ...blogs];
    saveBlogsToStorage(updated);
  };

  const handleDeleteBlog = (id: string) => {
    const updated = blogs.filter(b => b.id !== id);
    saveBlogsToStorage(updated);
  };

  const handleAddTestimonial = (t: Testimonial) => {
    const updated = [t, ...testimonials];
    saveTestimonialsToStorage(updated);
  };

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter(t => t.id !== id);
    saveTestimonialsToStorage(updated);
  };

  const handleAddCaseStudy = (cs: CaseStudy) => {
    const updated = [cs, ...caseStudies];
    saveCaseStudiesToStorage(updated);
  };

  const handleDeleteCaseStudy = (id: string) => {
    const updated = caseStudies.filter(cs => cs.id !== id);
    saveCaseStudiesToStorage(updated);
  };

  const handleContactSubmit = (data: { name: string; email: string; phone: string; businessName: string; message: string }) => {
    const newLead: Lead = {
      id: 'l-' + Date.now(),
      name: data.name,
      businessName: data.businessName,
      email: data.email,
      phone: data.phone,
      message: data.message,
      status: 'New',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST'
    };
    saveLeadsToStorage([newLead, ...leads]);
  };

  const handleAuditSubmit = (data: {
    businessName: string;
    websiteUrl: string;
    salesChannels: string[];
    marketplacePresence: string[];
    monthlyRevenue: string;
    contactName: string;
    email: string;
    phone: string;
  }) => {
    const newAudit: AuditRequest = {
      id: 'a-' + Date.now(),
      businessName: data.businessName,
      websiteUrl: data.websiteUrl,
      salesChannels: data.salesChannels,
      marketplacePresence: data.marketplacePresence,
      monthlyRevenue: data.monthlyRevenue,
      contactName: data.contactName,
      email: data.email,
      phone: data.phone,
      status: 'Pending',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' IST'
    };
    saveAuditsToStorage([newAudit, ...audits]);
  };

  // Switch display layout mapping currentPage value
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            testimonials={testimonials.slice(0, 3)}
            caseStudies={caseStudies}
            onPageChange={setCurrentPage}
            onSubmitContact={handleContactSubmit}
          />
        );
      case 'services':
        return <Services />;
      case 'pricing':
        return <Pricing />;
      case 'portfolio':
        return <Portfolio caseStudies={caseStudies} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact onSubmitContact={handleContactSubmit} />;
      case 'audit':
        return <FreeAudit onSubmitAudit={handleAuditSubmit} />;
      case 'blog':
        return <Blog blogs={blogs} />;
      case 'admin':
        return (
          <AdminDashboard
            leads={leads}
            onUpdateLeadStatus={handleUpdateLeadStatus}
            onDeleteLead={handleDeleteLead}
            audits={audits}
            onUpdateAuditStatus={handleUpdateAuditStatus}
            onDeleteAudit={handleDeleteAudit}
            blogs={blogs}
            onAddBlog={handleAddBlog}
            onDeleteBlog={handleDeleteBlog}
            testimonials={testimonials}
            onAddTestimonial={handleAddTestimonial}
            onDeleteTestimonial={handleDeleteTestimonial}
            caseStudies={caseStudies}
            onAddCaseStudy={handleAddCaseStudy}
            onDeleteCaseStudy={handleDeleteCaseStudy}
          />
        );
      default:
        return (
          <Home
            testimonials={testimonials.slice(0, 3)}
            caseStudies={caseStudies}
            onPageChange={setCurrentPage}
            onSubmitContact={handleContactSubmit}
          />
        );
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 selection:bg-amber-400 selection:text-slate-950">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      {/* Dynamic Render Section */}
      <div className="flex-grow">
        {renderPage()}
      </div>

      <Footer onPageChange={setCurrentPage} />

      {/* Floaters overlays */}
      <ExitIntentPopup onSubmitAudit={handleAuditSubmit} />
      <WhatsAppWidget />
    </div>
  );
}
