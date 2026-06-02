<?php
/**
 * Public Services Page - ApexEcom AI
 * Saved as /php/services.php
 */
require_once __DIR__ . '/includes/config.php';
include __DIR__ . '/includes/header.php';
?>

<!-- Banner -->
<section class="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
    <div class="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">EXPERT SOLUTIONS</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">Enterprise Multi-Channel Scaling</h1>
    <p class="text-slate-405 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-slate-400">
        We act as your dedicated growth operators, executing listing optimizations, brand protection, and ad spend automation across global marketplaces.
    </p>
</section>

<!-- Big Core Pillars Grid -->
<section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
    <!-- Pillar 1 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
            <span class="text-[10px] font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                Amazon FBA Core Pack
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold font-display text-white">Full-Suite Amazon FBA Management</h2>
            <p class="text-slate-400 text-sm leading-relaxed">
                Exhaustive day-to-day management designed to capture dominant Search Result space, secure buy boxes, and protect brand registry from grey-market hijackers.
            </p>
            <ul class="space-y-3 text-xs text-slate-300">
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Amazon Brand Registry & Trademark setups</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> A+ Content, Storefront Designs & Listing Copywritings</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Secure FBA Shipments mapping & Inventory reconciliation</li>
            </ul>
        </div>
        <!-- Right placeholder -->
        <div class="bg-slate-900 border border-slate-850 p-10 rounded-3xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-40 h-40 bg-amber-500/5 blur-3xl rounded-full"></div>
            <h3 class="text-lg font-bold mb-4 font-display text-white">PPC Bidding Milestones</h3>
            <div class="h-44 flex items-end justify-between gap-2.5">
                <div class="w-full bg-slate-950 border border-slate-850 h-10 rounded-lg"></div>
                <div class="w-full bg-slate-950 border border-slate-850 h-20 rounded-lg"></div>
                <div class="w-full bg-slate-950 border border-slate-850 h-32 rounded-lg"></div>
                <div class="w-full bg-gradient-to-t from-amber-500 to-yellow-500 h-44 rounded-lg flex items-center justify-center font-bold text-slate-950 text-xs font-mono">11% ACOS</div>
            </div>
            <p class="text-[9px] text-slate-500 font-mono text-center mt-3">Visual target mapping: Negative keyword pruning automated feedback</p>
        </div>
    </div>

    <!-- Pillar 2 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Left placeholder -->
        <div class="bg-slate-900 border border-slate-850 p-8 rounded-3xl relative overflow-hidden order-last lg:order-first">
            <div class="absolute top-0 left-0 w-40 h-40 bg-amber-500/5 blur-3xl rounded-full"></div>
            <div class="p-6 bg-slate-950 border border-slate-850 rounded-2xl relative space-y-4">
                <div class="flex items-center justify-between">
                    <span class="text-xs font-bold font-mono text-white">Tabby Checkout Active</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                </div>
                <div class="space-y-2">
                    <div class="h-3 bg-slate-900 rounded w-1/3"></div>
                    <div class="h-8 bg-slate-900 rounded"></div>
                </div>
                <button class="w-full py-2.5 bg-neutral-900 text-xs font-bold rounded-lg pointer-events-none">Complete Purchase AED 150</button>
            </div>
        </div>
        <div class="space-y-6">
            <span class="text-[10px] font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                Pixel-Perfect Storefronts
            </span>
            <h2 class="text-2xl sm:text-3xl font-bold font-display text-white">Shopify & WooCommerce Operations</h2>
            <p class="text-slate-400 text-sm leading-relaxed">
                Bespoke high-conversion storefronts operating on modern headless architectures. Integrated with regional payments pipelines and localized checkout tunnels.
            </p>
            <ul class="space-y-3 text-xs text-slate-300">
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Automated order sync from merchant warehouses</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Tabby / Tamara payment gateway integrations</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> GA4 e-commerce tracking & Meta pixel setups</li>
            </ul>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>
