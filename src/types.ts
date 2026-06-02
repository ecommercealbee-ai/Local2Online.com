/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  businessName: string;
  message: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Converted' | 'Lost';
  createdAt: string;
}

export interface AuditRequest {
  id: string;
  businessName: string;
  websiteUrl: string;
  salesChannels: string[];
  marketplacePresence: string[];
  monthlyRevenue: string;
  contactName: string;
  email: string;
  phone: string;
  status: 'Pending' | 'Reviewing' | 'Completed' | 'Contacted';
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  category: 'Amazon' | 'Shopify' | 'Marketplace Ads' | 'Ecom Growth' | 'AI Automation';
  tags: string[];
  imageUrl: string;
  author: string;
  readTime: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number;
  content: string;
  featured: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  metrics: {
    label: string;
    value: string;
    trend: 'up' | 'down';
  }[];
  challenge: string;
  solution: string;
  results: string;
  imageUrl: string;
  featured: boolean;
  createdAt: string;
}
