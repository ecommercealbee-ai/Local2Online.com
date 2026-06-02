-- MySQL Database Schema for ApexEcom AI
-- Production Ready for InfinityFree Shared Hosting (MySQL 5.7+ / 8.0+)
-- Saved as /php/schema.sql

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- 1. Table structure for 'admin_users'
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL UNIQUE,
  `password_hash` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Table structure for 'leads_inquiries' (Contact submissions)
CREATE TABLE IF NOT EXISTS `leads_inquiries` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `business_name` varchar(150) NOT NULL,
  `message` text DEFAULT NULL,
  `status` enum('New','Contacted','In Progress','Converted','Lost') DEFAULT 'New',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Table structure for 'audit_submissions' (Free Audit multi-step wizard data)
CREATE TABLE IF NOT EXISTS `audit_submissions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `business_name` varchar(150) NOT NULL,
  `website_url` varchar(255) DEFAULT NULL,
  `sales_channels` text NOT NULL, -- Stored as comma-separated or JSON
  `market_presence` text NOT NULL,
  `monthly_revenue` varchar(50) NOT NULL,
  `contact_name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(30) NOT NULL,
  `status` enum('Pending','Reviewing','Completed','Contacted') DEFAULT 'Pending',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Table structure for 'testimonials' (CMS testimonials reviews)
CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `role` varchar(100) NOT NULL,
  `company` varchar(100) NOT NULL,
  `avatar_url` varchar(255) DEFAULT NULL,
  `rating` int(1) DEFAULT 5,
  `content` text NOT NULL,
  `is_featured` tinyint(1) DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Table structure for 'blog_articles' (CMS news system)
CREATE TABLE IF NOT EXISTS `blog_articles` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(255) NOT NULL,
  `slug` varchar(255) NOT NULL UNIQUE,
  `summary` varchar(255) NOT NULL,
  `content` text NOT NULL,
  `category` varchar(50) NOT NULL,
  `tags` varchar(150) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `author` varchar(100) DEFAULT 'Sameer Al-Mansoori',
  `read_time` varchar(30) DEFAULT '5 min read',
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Table structure for 'case_reports' (CMS portfolio case studies)
CREATE TABLE IF NOT EXISTS `case_reports` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `client` varchar(100) NOT NULL,
  `title` varchar(255) NOT NULL,
  `category` varchar(100) NOT NULL,
  `metrics_json` text NOT NULL, -- JSON block representing trend indicators
  `challenge` text NOT NULL,
  `solution` text NOT NULL,
  `results` text NOT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `is_featured` tinyint(1) DEFAULT 1,
  `created_at` timestamp DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Populating default administrator account
-- Default password is 'apexecomadmin' hashed using standard BCRYPT
INSERT INTO `admin_users` (`username`, `password_hash`, `email`) 
VALUES ('admin', '$2y$10$O0Fh/p/I4/nFksL4X/wXm.sE.ZIDisgZ1E8iY2R9yD7x0yH9wWdO2', 'admin@apexecom.ai')
ON DUPLICATE KEY UPDATE `username`=`username`;

-- Inserting default public testimonials matching client-side preview
INSERT INTO `testimonials` (`name`, `role`, `company`, `avatar_url`, `content`, `rating`) VALUES
('Yash Agarwal', 'Founder', 'Yash & Clothing', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', 'ApexEcom AI helped us start on Amazon from scratch. Their team is extremely supportive and the results are amazing! Our sales hit AED 45,000 in the first three months itself.', 5),
('Rohit Sharma', 'Managing Partner', 'Sharma Traders', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', 'We got our WooCommerce marketplace integration and Shopify brand store up within 7 days. Highly structured and incredibly professional agency dashboard tracking all updates.', 5),
('Sneha Patel', 'Ecommerce Lead', 'Patel Fashion Creations', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', 'Meesho setup and strategic catalog optimization was completed flawlessly. Our operations are fully automated now with AI tools and marketplace sales skyrocketed by 180%.', 5);

-- Inserting default initial blogs
INSERT INTO `blog_articles` (`title`, `slug`, `summary`, `content`, `category`, `tags`, `image_url`) VALUES
('How to Launch a Highly Profitable Brand on Amazon UAE & Saudi in 2026', 'launch-profitable-brand-amazon-uae-saudi-2026', 'Everything you need to know about setting up your storefront, managing corporate tax, securing buybox, and scaling your e-commerce business locally.', 'E-commerce in the GCC region, specifically in the UAE and Saudi Arabia, has entered an unprecedented gold rush. Backed by high disposable income, strong logistics hubs, and an expanding local population, platforms like Amazon.ae and Amazon.sa are producing phenomenal returns for smart sellers.\n\n### 1. Trademarking & Local Entity Readiness\nBefore launching, you must protect your brand registry. Registration on Amazon.ae is significantly easy once you have a trade license.', 'Amazon', 'Amazon FBA, GCC Markets, Ecommerce SEO', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80'),
('AI Automation in Modern Retail: 5 Scripts to Cut Operational Costs by 70%', 'ai-automation-scripts-cut-operational-costs-70', 'Discover how top ecommerce brands are utilizing automated AI workflows for inventory reordering, custom review analysis, and creative ad management.', 'Managing a multi-million dirham store requires hundreds of hours of manual catalog work, pricing, and campaign auditing. In 2026, manual catalog updates are a fast track to margin degradation. AI automated systems are rewriting standard operational metrics.\n\nHere are some key scripts we deploy at ApexEcom AI.', 'AI Automation', 'AI Scripts, Cost Reduction, Automations', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80');

COMMIT;
