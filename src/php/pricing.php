<?php
/**
 * Public Pricing Page - ApexEcom AI
 * Saved as /php/pricing.php
 */
require_once __DIR__ . '/includes/config.php';
include __DIR__ . '/includes/header.php';
?>

<!-- Banner -->
<section class="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
    <div class="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">MANAGEMENT RETAINERS</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">Structured Growth Investments</h1>
    <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        Choose a milestone-aligned team allocation tier. Fully transparent pricing, absolutely no hidden agency fees.
    </p>
</section>

<!-- Pricing Packages Card grids -->
<section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Tier 1 -->
        <div class="p-8 bg-slate-900 border border-slate-850 rounded-3xl space-y-6 relative">
            <div>
                <h3 class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Launch Accelerator</h3>
                <p class="text-2xl font-bold text-white font-display">New Sellers & Launches</p>
            </div>
            <div class="border-y border-slate-850 py-4 font-mono">
                <span class="text-2xl font-black text-amber-500">AED 3,499</span>
                <span class="text-xs text-slate-500"> / Month</span>
            </div>
            <ul class="space-y-3.5 text-xs text-slate-350">
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Up to 25 SKU catalog mappings</li>
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Daily Amazon PPC target audits</li>
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Bi-weekly strategy performance syncs</li>
            </ul>
            <a href="free-audit.php" class="block text-center py-3 border border-slate-800 hover:border-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-all">
                Select Package
            </a>
        </div>

        <!-- Tier 2 (Highlighted) -->
        <div class="p-8 bg-slate-900 border-2 border-amber-500 rounded-3xl space-y-6 relative overflow-hidden">
            <span class="absolute top-4 right-4 bg-amber-500 text-slate-950 text-[8px] uppercase font-black tracking-widest px-2 py-0.5 rounded-full">MOST POPULAR</span>
            <div>
                <h3 class="text-xs font-bold text-amber-500 uppercase tracking-widest mb-1">Premium Growth Scale</h3>
                <p class="text-2xl font-bold text-white font-display">SMEs & Brands Scaling</p>
            </div>
            <div class="border-y border-slate-850 py-4 font-mono">
                <span class="text-2xl font-black text-amber-500">AED 6,999</span>
                <span class="text-xs text-slate-500"> / Month</span>
            </div>
            <ul class="space-y-3.5 text-xs text-slate-300">
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Unlimited SKUs cataloging</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Extended Multi-channel mappings (Shopify + Amazon)</li>
                <li class="flex items-center gap-2"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Dedicated Senior Advisor, Sameer Sameer Al-Alawi</li>
            </ul>
            <a href="free-audit.php" class="block text-center py-3 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors">
                Acquire Retainer
            </a>
        </div>

        <!-- Tier 3 -->
        <div class="p-8 bg-slate-900 border border-slate-850 rounded-3xl space-y-6 relative">
            <div>
                <h3 class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Enterprise AI Custom</h3>
                <p class="text-2xl font-bold text-white font-display">Manufacturers & Entities</p>
            </div>
            <div class="border-y border-slate-850 py-4 font-mono">
                <span class="text-2xl font-black text-amber-500">Custom Retainer</span>
            </div>
            <ul class="space-y-3.5 text-xs text-slate-350">
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Full API & ERP systems syncing</li>
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> Multilingual GCC global setups</li>
                <li class="flex items-center gap-2 text-slate-400"><i data-lucide="check" class="text-amber-500 w-4 h-4"></i> SLA contract assurances</li>
            </ul>
            <a href="contact.php" class="block text-center py-3 border border-slate-800 hover:border-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl transition-all">
                Corporate Briefing
            </a>
        </div>
    </div>
</section>

<!-- ROI Calculator Widget -->
<section class="py-20 bg-slate-950 border-t border-slate-900">
    <div class="max-w-3xl mx-auto px-4 sm:px-6">
        <div class="bg-slate-900 border border-slate-850 rounded-3xl p-8 shadow-2xl space-y-8 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full"></div>
            
            <div class="relative z-10 space-y-3 text-center">
                <h3 class="text-xl font-bold font-display text-white">Dynamic Store Growth Strategy Estimator</h3>
                <p class="text-slate-400 text-xs sm:text-sm">Slide your planned monthly storefront volume (AED) to project immediate cash recoveries.</p>
            </div>

            <!-- Interactive JS Slider widget -->
            <div class="relative z-10 space-y-6">
                <div>
                    <div class="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                        <span>Planned Storefront Volume (AED)</span>
                        <span id="slider-val-label" class="text-amber-500 text-sm font-mono font-black">AED 50,000</span>
                    </div>
                    <input
                        type="range"
                        id="roi-slider"
                        min="10000"
                        max="500000"
                        step="10000"
                        value="50000"
                        class="w-full accent-amber-500 bg-slate-950 h-2.5 rounded-lg cursor-pointer"
                    />
                </div>

                <!-- Display calculations -->
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="p-4 bg-slate-950 rounded-xl border border-slate-850 text-center">
                        <p class="text-[9px] uppercase font-bold text-slate-550 mb-1 text-slate-450">Estimated Extra Sales (Mo)</p>
                        <p id="est-sales" class="text-xl font-black text-amber-500 font-mono">AED 17,500</p>
                        <span class="text-[8px] text-green-400 uppercase font-mono tracking-widest">+35% GMV scale</span>
                    </div>

                    <div class="p-4 bg-slate-950 rounded-xl border border-slate-850 text-center">
                        <p class="text-[9px] uppercase font-bold text-slate-550 mb-1 text-slate-450">PPC Budget recoveries (Annum)</p>
                        <p id="est-recoveries" class="text-xl font-black text-amber-500 font-mono">AED 21,000</p>
                        <span class="text-[8px] text-green-400 uppercase font-mono tracking-widest">ACOS optimization cap</span>
                    </div>
                </div>

                <div class="text-center">
                    <a href="free-audit.php" class="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md">
                        Claim Strategic Planning Audit <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
    // Slider calculation controller
    var slider = document.getElementById('roi-slider');
    var label = document.getElementById('slider-val-label');
    var salesOutput = document.getElementById('est-sales');
    var recoveryOutput = document.getElementById('est-recoveries');

    slider.addEventListener('input', function() {
        var num = parseInt(slider.value);
        label.innerText = 'AED ' + num.toLocaleString();

        // 35% GMV uplift
        var extraSales = num * 0.35;
        salesOutput.innerText = 'AED ' + extraSales.toLocaleString();

        // 35% PPC wastage recovered over 12 months
        var wastageMo = num * 0.035 * 12;
        recoveryOutput.innerText = 'AED ' + wastageMo.toLocaleString();
    });
</script>

<?php include __DIR__ . '/includes/footer.php'; ?>
