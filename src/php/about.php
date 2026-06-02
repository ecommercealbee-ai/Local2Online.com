<?php
/**
 * Public About Us Page - ApexEcom AI
 * Saved as /php/about.php
 */
require_once __DIR__ . '/includes/config.php';
include __DIR__ . '/includes/header.php';
?>

<!-- Banner -->
<section class="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
    <div class="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none w-full"></div>
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">OUR CONSTITUTION</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">The Minds behind the Scale</h1>
    <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        Passionate e-commerce engineers executing technical optimizations, listing overhauls, and machine learning bids in Dubai Marina.
    </p>
</section>

<!-- Values Section -->
<section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
            <h2 class="text-2xl sm:text-3xl font-bold font-display text-white">We Do Not Guess. We Engineer Profit Margins.</h2>
            <p class="text-slate-400 text-sm leading-relaxed">
                Most agencies take on hundreds of brands, assign junior administrators, and spend your budget on generic keywords. At ApexEcom AI, every SKU catalog is personally managed under the leadership of Senior Advisors.
            </p>
            <div class="space-y-4 pt-2">
                <div class="flex items-start gap-3">
                    <div class="p-2 bg-amber-500/10 text-amber-500 rounded-lg shrink-0"><i data-lucide="shield" class="w-4 h-4"></i></div>
                    <div>
                        <h4 class="text-sm font-bold text-white">Full Equity Guardianship</h4>
                        <p class="text-slate-400 text-xs mt-0.5">We maintain zero-risk accounts and strictly protect client catalog assets.</p>
                    </div>
                </div>

                <div class="flex items-start gap-3">
                    <div class="p-2 bg-amber-500/10 text-amber-500 rounded-lg shrink-0"><i data-lucide="activity" class="w-4 h-4"></i></div>
                    <div>
                        <h4 class="text-sm font-bold text-white">Margin-First Directives</h4>
                        <p class="text-slate-400 text-xs mt-0.5">We optimize total store profitability instead of focusing on inflated vanity clicks.</p>
                    </div>
                </div>
            </div>
        </div>
        <!-- Illustrative layout -->
        <div class="bg-slate-900 border border-slate-850 p-8 sm:p-12 rounded-3xl relative overflow-hidden">
            <div class="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full"></div>
            <div class="relative z-10 space-y-4">
                <span class="text-[9px] uppercase font-mono tracking-widest text-amber-500 font-extrabold">APEXECOM VALUES</span>
                <p class="text-xl font-bold font-display text-white italic">"There is no luck in modern SEO ranking. It is a strict system based of index ratio weightings, review speeds, and click-through optimizations."</p>
                <div class="border-t border-slate-850 pt-4">
                    <p class="text-xs font-bold text-white uppercase font-sans">Mohammed Sameer</p>
                    <p class="text-[10px] text-slate-500 uppercase font-mono">Founding Principal Advisor</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Team Bios -->
<section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900">
    <div class="text-center space-y-3 mb-16">
        <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">ELITE ADVISORS</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-display text-white">Meet Your Strategic Operators</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Advisor 1 -->
        <div class="p-6 bg-slate-900 border border-slate-850 rounded-2xl space-y-4">
            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80" alt="Mohammed Sameer" class="w-full h-48 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-300">
            <div>
                <h4 class="text-base font-bold text-white">Mohammed Sameer</h4>
                <p class="text-[10px] uppercase font-mono text-amber-500">Founder & Principal Advisor</p>
                <p class="text-slate-400 text-xs leading-relaxed mt-2.5">Former Lead Catalog Specialist with 10+ years scaling brand setups on GCC and world marketplaces.</p>
            </div>
        </div>

        <!-- Advisor 2 -->
        <div class="p-6 bg-slate-900 border border-slate-850 rounded-2xl space-y-4">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80" alt="Sarah Jenkins" class="w-full h-48 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-300">
            <div>
                <h4 class="text-base font-bold text-white">Sarah Jenkins</h4>
                <p class="text-[10px] uppercase font-mono text-amber-500">Senior Listing Optimizer</p>
                <p class="text-slate-400 text-xs leading-relaxed mt-2.5">PPC audit strategist focusing on semantic indexing, title structure variations, and listing conversions.</p>
            </div>
        </div>

        <!-- Advisor 3 -->
        <div class="p-6 bg-slate-900 border border-slate-850 rounded-2xl space-y-4">
            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80" alt="Alistair Ross" class="w-full h-48 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-300">
            <div>
                <h4 class="text-base font-bold text-white">Alistair Ross</h4>
                <p class="text-[10px] uppercase font-mono text-amber-500">Storefront Architect & CRO</p>
                <p class="text-slate-400 text-xs leading-relaxed mt-2.5">Headless Shopify Plus developer designing pixel-perfect, high-converting desktop/mobile custom layouts.</p>
            </div>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>
