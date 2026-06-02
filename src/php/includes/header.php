<?php
/**
 * Global Header Component for ApexEcom AI
 * Saved as /php/includes/header.php
 */
require_once __DIR__ . '/config.php';
$current_page = basename($_SERVER['PHP_SELF'], '.php');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Local2Online.com — Premium Ecommerce Management Agency & Auditing Platform</title>
    
    <!-- Meta SEO Details -->
    <meta name="description" content="AI-powered e-commerce account management, cataloging, listings audits, and PPC ads scaling on Amazon.in, Shopify, Meesho, and Flipkart.">
    <meta property="og:title" content="Local2Online.com — Premium Ecommerce Management Agency">
    <meta property="og:description" content="We launch and scale e-commerce brands passively.">
    <meta property="og:type" content="website">
    
    <!-- Fonts & Tailwinds -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;650;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        slate: {
                            950: '#050C1F',
                            900: '#08122c',
                            850: '#0d1b3e',
                            800: '#132654',
                            750: '#1a316b',
                            700: '#213a7c',
                            400: '#94a3b8',
                            350: '#cbd5e1',
                            300: '#e2e8f0',
                        },
                        amber: {
                            500: '#eab308', // maps to yellow-500
                            600: '#ca8a04', // maps to yellow-600
                            400: '#facc15', // maps to yellow-400
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Space Grotesk', 'sans-serif']
                    }
                }
            }
        }
    </script>
    
    <!-- Lucide icons cdn -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-[#050C1F] font-sans text-slate-100 antialiased">
    <nav class="sticky top-0 z-40 bg-[#050C1F]/80 backdrop-blur-md border-b border-slate-800/50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <!-- Brand logo link -->
                <a href="index.php" class="flex items-center gap-2">
                    <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center font-bold text-slate-900 shadow-md">
                        <i data-lucide="cpu" class="text-slate-900 font-bold w-5 h-5"></i>
                    </div>
                    <div>
                        <span class="text-xl font-bold font-display tracking-tight text-white flex items-center">
                            Local2Online<span class="text-yellow-500 underline underline-offset-4 decoration-2">.com</span>
                        </span>
                        <span class="block text-[8px] uppercase tracking-widest text-slate-400 font-semibold font-sans">
                            Ecommerce Intelligence
                        </span>
                    </div>
                </a>

                <!-- Nav options -->
                <div class="hidden lg:flex items-center gap-6">
                    <a href="index.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'index' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">Home</a>
                    <a href="services.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'services' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">Services</a>
                    <a href="pricing.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'pricing' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">Pricing</a>
                    <a href="portfolio.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'portfolio' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">Portfolio</a>
                    <a href="about.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'about' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">About Us</a>
                    <a href="contact.php" class="text-sm font-medium transition-colors <?php echo $current_page == 'contact' ? 'text-yellow-500 font-semibold' : 'text-slate-400 hover:text-yellow-500'; ?>">Contact</a>
                </div>

                <!-- CTAs -->
                <div class="hidden lg:flex items-center gap-4">
                    <a href="admin/login.php" class="flex items-center gap-1 px-3 py-1.5 border border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-yellow-500 hover:border-slate-700 rounded-lg">
                        <i data-lucide="shield-check" class="w-3.5 h-3.5"></i> Admin Access
                    </a>
                    <a href="free-audit.php" class="flex items-center gap-2 px-5 py-2.5 bg-yellow-500 text-[#050C1F] rounded-full font-bold text-sm tracking-wide hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20">
                        Book Free Audit
                        <i data-lucide="arrow-right" class="w-4 h-4 text-[#050C1F]"></i>
                    </a>
                </div>

                <!-- Hamburgers (mobile) -->
                <div class="flex items-center gap-3 lg:hidden">
                    <a href="admin/login.php" class="p-2 border border-slate-800 text-slate-400 rounded-lg" aria-label="Admin Link">
                        <i data-lucide="shield-check" class="w-4 h-4"></i>
                    </a>
                    <button id="mobile-menu-toggle" class="p-2 border border-slate-800 text-slate-400 rounded-lg" aria-label="Toggle menu">
                        <i data-lucide="menu" class="w-5 h-5"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Drawer links container -->
        <div id="mobile-drawer" class="hidden lg:hidden bg-[#050C1F] border-b border-slate-800/50 px-4 py-4 space-y-3">
            <a href="index.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">Home</a>
            <a href="services.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">Services</a>
            <a href="pricing.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">Pricing</a>
            <a href="portfolio.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">Portfolio</a>
            <a href="about.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">About Us</a>
            <a href="contact.php" class="block py-2.5 px-4 font-semibold text-slate-300 hover:bg-slate-800/50 rounded-lg">Contact</a>
            <div class="pt-2 border-t border-slate-800/50">
                <a href="free-audit.php" class="w-full text-center block py-3 bg-yellow-500 text-[#050C1F] font-bold rounded-full text-sm">
                    Book Free Audit
                </a>
            </div>
        </div>
    </nav>
