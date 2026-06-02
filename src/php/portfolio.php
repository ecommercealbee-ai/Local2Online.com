<?php
/**
 * Public Portfolio Page - ApexEcom AI
 * Saved as /php/portfolio.php
 */
require_once __DIR__ . '/includes/config.php';

// Safe query of case reports from MySQL
$case_studies = [];
try {
    $stmt = $pdo->query("SELECT * FROM case_reports WHERE is_featured = 1 ORDER BY id DESC");
    $case_studies = $stmt->fetchAll();
} catch (Exception $e) {
    // Graceful secure fallback
    $case_studies = [
        [
            'client' => 'Yash & Silk Clothing',
            'title' => 'Bootstrapping Fashion Retailer to AED 45K GMV within 90 Days',
            'category' => 'Amazon FBA Scale',
            'challenge' => 'Struggling with organic inventory visibility, low listing index ratios, and 62% PPC waste.',
            'solution' => 'Complete catalog restructuring with SEO keyword indexing, A+ branding visuals, and ad auto-bidding schedules.',
            'results' => 'Net GMV expanded by +180% within first quarter. Direct organic buybox target hit 94%.',
            'image_url' => 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
            'metrics_json' => '[{"label":"GMV Growth","value":"+180%"},{"label":"ACOS Optimization","value":"14%"}]'
        ]
    ];
}

include __DIR__ . '/includes/header.php';
?>

<!-- Banner -->
<section class="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
    <div class="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none w-full"></div>
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">CLIENT RESULTS</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">Our Scale Chronicles</h1>
    <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        Concrete performance metrics, real store dashboards, and dynamic listing overhauls completed for high-performing GCC corporate accounts.
    </p>
</section>

<!-- Before After Comparison Section -->
<section class="py-24 max-w-4xl mx-auto px-4 sm:px-6">
    <div class="text-center space-y-3 mb-16">
        <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">TRANSFORMATION VISUAL</span>
        <h2 class="text-2xl sm:text-3xl font-bold font-display text-white">Interactive Listing Makeover Showcase</h2>
        <p class="text-slate-400 text-xs sm:text-sm">Slide the interactive control bar left & right to view the difference between raw, low-converting mobile snapshots vs our premium e-commerce design overhauls.</p>
    </div>

    <!-- Comparison container -->
    <div class="relative w-full h-[400px] overflow-hidden rounded-3xl border border-slate-850 select-none group">
        <!-- Before layer -->
        <div class="absolute inset-0 bg-slate-950">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80" class="w-full h-full object-cover grayscale opacity-40 blur-xs" alt="Raw snapshot before optimization">
            <span class="absolute bottom-6 left-6 px-4 py-2 bg-red-500/90 text-white font-mono text-[10px] uppercase font-bold tracking-widest rounded-xl">raw mobile snapped image • acos: 61%</span>
        </div>

        <!-- After layer -->
        <div id="after-layer" class="absolute inset-y-0 left-0 right-0 w-[50%] overflow-hidden bg-slate-950 border-r-2 border-amber-500 z-10 transition-all duration-75">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80" class="absolute inset-y-0 left-0 w-full h-full object-cover" alt="Optimized listing banner layout">
            <span class="absolute bottom-6 right-6 px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-sans text-[10px] uppercase font-extrabold tracking-widest rounded-xl">a+ rich visual overlays • acos: 14%</span>
        </div>

        <!-- Slider handle selector -->
        <div id="slider-bar" class="absolute inset-y-0 left-[50%] w-0 z-20 pointer-events-none">
            <div class="absolute -translate-x-1/2 top-1/2 -translate-y-1/2 w-10 h-10 bg-amber-500 text-slate-950 rounded-full flex items-center justify-center shadow-lg border-2 border-white pointer-events-auto cursor-ew-resize">
                <i data-lucide="chevrons-left-right" class="w-5 h-5 font-bold"></i>
            </div>
        </div>
    </div>
</section>

<!-- Case Studies Grid from Database -->
<section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="space-y-12">
        <?php foreach ($case_studies as $cs): ?>
            <?php 
                $metrics = [];
                if (!empty($cs['metrics_json'])) {
                    $metrics = json_decode($cs['metrics_json'], true) ?? [];
                }
            ?>
            <div class="bg-slate-900 border border-slate-850 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                <!-- Col 1 -->
                <div class="space-y-6">
                    <span class="text-[10px] uppercase font-bold text-amber-500 tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
                        <?php echo escape($cs['category']); ?>
                    </span>
                    <h3 class="text-xl sm:text-2xl font-bold font-display text-white"><?php echo escape($cs['client']); ?></h3>
                    <p class="text-slate-400 text-xs sm:text-sm leading-relaxed font-semibold">
                        <?php echo escape($cs['title']); ?>
                    </p>

                    <!-- Metrics -->
                    <div class="grid grid-cols-2 gap-4 border-t border-slate-850 pt-6">
                        <?php foreach($metrics as $m): ?>
                            <div>
                                <p class="text-[9px] uppercase font-bold text-slate-500 font-sans"><?php echo escape($m['label'] ?? ''); ?></p>
                                <p class="text-2xl font-black text-amber-500 font-mono mt-0.5"><?php echo escape($m['value'] ?? ''); ?></p>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- Col 2: Challenge/Solution/Results -->
                <div class="lg:col-span-2 space-y-6 text-xs sm:text-sm text-slate-300">
                    <div class="space-y-2">
                        <h4 class="font-bold text-white flex items-center gap-1.5"><i data-lucide="alert-circle" class="w-4 h-4 text-amber-500"></i> THE CHALLENGE</h4>
                        <p class="leading-relaxed pl-5.5 text-slate-400"><?php echo escape($cs['challenge']); ?></p>
                    </div>

                    <div class="space-y-2">
                        <h4 class="font-bold text-white flex items-center gap-1.5"><i data-lucide="cpu" class="w-4 h-4 text-amber-500"></i> THE AGENCY SOLUTION</h4>
                        <p class="leading-relaxed pl-5.5 text-slate-400"><?php echo escape($cs['solution']); ?></p>
                    </div>

                    <div class="space-y-2">
                        <h4 class="font-bold text-white flex items-center gap-1.5"><i data-lucide="award" class="w-4 h-4 text-amber-500"></i> THE VERIFIED RESULTS</h4>
                        <p class="leading-relaxed pl-5.5 text-slate-400"><?php echo escape($cs['results']); ?></p>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</section>

<!-- Comparison slide script binder -->
<script>
    var comparisonContainer = document.querySelector('.relative.w-full.h-\\[400px\\]');
    var afterLayer = document.getElementById('after-layer');
    var sliderBar = document.getElementById('slider-bar');

    function slideComparison(e) {
        var rect = comparisonContainer.getBoundingClientRect();
        var x = (e.clientX || e.touches[0].clientX) - rect.left;
        var percent = (x / rect.width) * 100;
        
        if (percent < 0) percent = 0;
        if (percent > 100) percent = 100;

        afterLayer.style.width = percent + '%';
        sliderBar.style.left = percent + '%';
    }

    var active = false;
    // Desktop events
    comparisonContainer.addEventListener('mousedown', function() { active = true; });
    window.addEventListener('mouseup', function() { active = false; });
    comparisonContainer.addEventListener('mousemove', function(e) {
        if (!active) return;
        slideComparison(e);
    });

    // Touch events
    comparisonContainer.addEventListener('touchstart', function() { active = true; });
    window.addEventListener('touchend', function() { active = false; });
    comparisonContainer.addEventListener('touchmove', function(e) {
        if (!active) return;
        slideComparison(e);
    });
</script>

<?php include __DIR__ . '/includes/footer.php'; ?>
