/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BlogPost, Testimonial, CaseStudy } from './types';

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Yash Agarwal',
    role: 'Founder',
    company: 'Yash & Clothing',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'ApexEcom AI helped us start on Amazon from scratch. Their team is extremely supportive and the results are amazing! Our sales hit ₹4,50,000 in the first three months itself.',
    featured: true
  },
  {
    id: 't-2',
    name: 'Rohit Sharma',
    role: 'Managing Partner',
    company: 'Sharma Traders',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'We got our WooCommerce marketplace integration and Shopify brand store up within 7 days. Highly structured and incredibly professional agency dashboard tracking all updates.',
    featured: true
  },
  {
    id: 't-3',
    name: 'Sneha Patel',
    role: 'Ecommerce Lead',
    company: 'Patel Fashion Creations',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Meesho setup and strategic catalog optimization was completed flawlessly. Our operations are fully automated now with AI tools and marketplace sales skyrocketed by 180%.',
    featured: true
  },
  {
    id: 't-4',
    name: 'Ananya Sen',
    role: 'CEO',
    company: 'Saffron & Luxe Retail',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 5,
    content: 'Our engagement with ApexEcom AI changed our entire direct-to-consumer strategy in Mumbai. Their Amazon PPC audit immediately reduced our ACoS from 48% to 19% while tripling sales volume.',
    featured: true
  }
];

export const INITIAL_CASE_STUIdES: CaseStudy[] = [
  {
    id: 'cs-1',
    title: 'Scaling Activewear Brand from ₹0 to ₹12 Lakh+ Monthly on Amazon India',
    client: 'Veloce Activewear',
    category: 'Amazon Management',
    metrics: [
      { label: 'Monthly GMV', value: '₹12.8 Lakh', trend: 'up' },
      { label: 'ACoS Reduction', value: '-62%', trend: 'up' },
      { label: 'Organic Conversion', value: '18.4%', trend: 'up' }
    ],
    challenge: 'Veloce wanted to launch their premium athletic apparel brand in the Indian market via Amazon.in but struggled with highly competitive categories, lack of search visibility, and high PPC costs.',
    solution: 'Designed an aggressive SEO catalog optimization strategy using high-intent local search terms, optimized premium A+ content, and structured low-funnel PPC campaigns backed by automatic inventory management scripts.',
    results: 'Reached ₹12,80,000 monthly run-rate within 90 days. Top-ranked keyword share increased by 400%, and brand authority established in Mumbai & Bangalore.',
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
    featured: true,
    createdAt: '2026-03-12'
  },
  {
    id: 'cs-2',
    title: 'Rebuilding Shopify Store with Custom AI Automation & Lead Conversions',
    client: 'Glow Essentials',
    category: 'Shopify Development',
    metrics: [
      { label: 'Conversion Rate', value: '4.2%', trend: 'up' },
      { label: 'Average Order Value', value: '+35%', trend: 'up' },
      { label: 'Page Speed Score', value: '96/100', trend: 'up' }
    ],
    challenge: 'Glow Essentials had a slow Shopify site converting at 0.9% with massive cart abandonment. They had manually configured product recommendation systems that were highly inaccurate.',
    solution: 'Migrated to a high-speed custom Shopify layout with clean modular blocks. Developed client-side upsell engines, optimized checkout pages, and launched specialized marketing workflows with AI-personalized product recommendations.',
    results: 'Our conversion optimization efforts boosted sales by 4.2x. Automated email flows generated an additional ₹4,80,000 in passive sales within the first month.',
    imageUrl: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=600&auto=format&fit=crop&q=80',
    featured: true,
    createdAt: '2026-04-18'
  },
  {
    id: 'cs-3',
    title: 'Multi-Marketplace Expansion Strategy (Flipkart & Meesho Execution)',
    client: 'Heritage Loom Weavers',
    category: 'Flipkart & Meesho Management',
    metrics: [
      { label: 'Order Volume', value: '8,400+/mo', trend: 'up' },
      { label: 'Catalog Size', value: '250 SKUs', trend: 'up' },
      { label: 'Margin Recovery', value: '+14%', trend: 'up' }
    ],
    challenge: 'A traditional apparel manufacturer was completely limited to dry offline selling and minor retail channels. They wanted to tap into high-volume national marketplaces like Flipkart and Meesho but had no technical infrastructure.',
    solution: 'End-to-end seller onboarding, automated image-generation for high-intent listings, price-elasticity optimization to win the buy-box, and optimized listing templates for regional search relevance.',
    results: 'Scaled to 8,400+ orders monthly within 60 days of launching. Successfully diversified income base making online order channels their primary source of stable monthly revenue.',
    imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80',
    featured: false,
    createdAt: '2026-05-02'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'b-1',
    title: 'How to Launch a Highly Profitable Brand on Amazon India in 2026',
    slug: 'launch-profitable-brand-amazon-india-2026',
    summary: 'Everything you need to know about setting up your storefront, managing GST compliance, securing buybox, and scaling your e-commerce business locally.',
    content: `E-commerce in India has entered an unprecedented gold rush. Backed by expanding internet penetration, strong logistics hubs, and a massive consumer base, platforms like Amazon.in and Flipkart are producing phenomenal returns for smart sellers. 

However, many international and local vendors fail within the first year. Why? Because they treat the Indian marketplace like a simple drop-shipping ground rather than a full brand entity. 

### 1. Trademarking & Brand Registry Readiness
Before launching, you must protect your brand registry. Registration on Amazon.in is significantly easier once you have an Indian GST registration or a registered brand trademark recognized by the Indian Trademark Registry. This prevents catalog hijacking and unlocks detailed A+ content.

### 2. Sourcing and Logistics Optimization
If you are manufacturing or importing, leverage India's dedicated logistics corridors and Special Economic Zones (SEZs) to optimize initial overheads. Utilize Amazon's FBA (Fulfillment by Amazon) for prime shipping badges, but split risk by storing backup volumes in localized third-party logistics (3PL) warehouses across tier-1 hubs like Gurgaon and Bangalore.

### 3. Regional Localization is the Secret
Over 60% of high-converting searches in Indian ecommerce are increasingly regional or include Hinglish keywords. If your bullet points, product titles, and back-end keywords are simply translated via a basic automated translator, they will omit highly searched local search patterns. Invest in localized listing specialists who understand the Indian consumer's requirement.`,
    category: 'Amazon',
    tags: ['Amazon FBA', 'Indian Markets', 'Ecommerce SEO'],
    imageUrl: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80',
    author: 'Sameer Shinde',
    readTime: '6 min read',
    createdAt: '2026-05-20'
  },
  {
    id: 'b-2',
    title: 'AI Automation in Modern Retail: 5 Scripts to Cut Operational Costs by 70%',
    slug: 'ai-automation-scripts-cut-operational-costs-70',
    summary: 'Discover how top ecommerce brands are utilizing automated AI workflows for inventory reordering, custom review analysis, and creative ad management.',
    content: `Managing a multi-crore Rupee store requires hundreds of hours of manual catalog work, pricing, and campaign auditing. In 2026, manual catalog updates are a fast track to margin degradation. AI automated systems are rewriting standard operational metrics.

Here are 5 key AI tools and script concepts we deploy at ApexEcom AI to help our premium clients eliminate human errors:

### 1. Automated Dynamic Pricing Engine
Our script constantly reads competitor buy-box prices, calculates shipping costs, incorporates active platform commissions, and updates the price. This guarantees the highest margin buy-box position without dropping below target unit thresholds.

### 2. Conversational Review Miner
An AI module that automatically pulls new 1, 2, and 3-star reviews across your Amazon and Shopify channels, aggregates the main complaints, and alerts the supply chain team. If multiple customers describe a 'flimsy clasp', the system instantly identifies the batch number.

### 3. Creative Optimization Loop
Automatically tests different product background variations using automated image generation tools, measures CTR, and pushes high-performing visual variations to your active PPC campaigns.`,
    category: 'AI Automation',
    tags: ['AI Scripts', 'Cost Reduction', 'Automations'],
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80',
    author: 'Sarah Jenkins',
    readTime: '8 min read',
    createdAt: '2026-05-28'
  },
  {
    id: 'b-3',
    title: 'Mastering Shopify Conversion Rates: The ₹5 Lakh Checkout Blueprint',
    slug: 'mastering-shopify-conversion-rates-checkout-blueprint',
    summary: 'A definitive guide to eliminating friction, setting up regional payment gateways like UPI/Paytm, and designing custom high-converting product pages.',
    content: `Driving paid traffic to your Shopify store is expensive. If your store has a conversion rate below 2.5%, you are actively losing capital. At ApexEcom AI, we look at conversion rate optimization (CRO) as the highest leverage scaling tool.

### 1. Elevating the Mobile Buying Experience
More than 88% of local e-commerce transactions in India occur on handheld devices, typically paid via UPI. A desktop-first designed store with heavy media scripts and slow responsive scaling will bleed money.
- Ensure the 'Add to Cart' button is sticky and sits above the fold of a standard device screen.
- Maximize performance so time-to-interactive dashboard renders under 1.8 seconds.

### 2. Fast UPI and BNPL Integrations
In India, offering smooth UPI (via GPay, PhonePe, Paytm) and instant checkouts is no longer an option—it is the default. Integrating alternative checkouts showing easy EMI plans or 1-click buy buttons instantly boosts Average Order Value (AOV) by up to 35% and overall checkout completion rates by 22%.`,
    category: 'Shopify',
    tags: ['Shopify CRO', 'UPI', 'Simpl', 'Indian Ecommerce'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    author: 'Alistair Ross',
    readTime: '5 min read',
    createdAt: '2026-06-01'
  }
];
