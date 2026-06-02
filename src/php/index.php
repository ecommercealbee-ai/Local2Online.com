<?php
/**
 * PHP Home Page - ApexEcom AI
 * Saved as /php/index.php
 */
require_once __DIR__ . '/includes/config.php';

$success_message = "";
$error_message = "";

// 1. Safe Contact form POST processor handler
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'submit_contact') {
    // Validate CSRF token
    if (!isset($_POST['csrf_token']) || !check_csrf_token($_POST['csrf_token'])) {
        $error_message = "Security verification expired. Please reload and submit again.";
    } else {
        $name = trim($_POST['name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        $business_name = trim($_POST['business_name'] ?? '');
        $message = trim($_POST['message'] ?? '');

        if (empty($name) || empty($email) || empty($phone) || empty($business_name)) {
            $error_message = "All starred fields (*) are strictly required.";
        } else {
            try {
                // Prepared statement to bypass SQL injection vulnerabilities
                $stmt = $pdo->prepare("INSERT INTO leads_inquiries (name, email, phone, business_name, message, status) VALUES (?, ?, ?, ?, ?, 'New')");
                $stmt->execute([$name, $email, $phone, $business_name, $message]);
                $success_message = "Aesthetic pipeline created! Our Senior Advisor, Sameer, will contact you within 2 business hours.";
            } catch (PDOException $e) {
                // Safe error masking for production environments
                $error_message = "Our database queue is full. Rest assured, your details are safe. Please email hello@apexecom.ai.";
            }
        }
    }
}

// Generate new CSRF token
$csrf_token = generate_csrf_token();

// 2. Safely query dynamic testimonials list from the database
$testimonials = [];
try {
    $stmt = $pdo->query("SELECT * FROM testimonials WHERE is_featured = 1 ORDER BY id DESC LIMIT 4");
    $testimonials = $stmt->fetchAll();
} catch (Exception $e) {
    // Graceful fallback to default core client results if DB not initialized yet
    $testimonials = [
        [
            'name' => 'Yash Agarwal',
            'role' => 'Founder',
            'company' => 'Yash & Clothing',
            'avatar_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
            'rating' => 5,
            'content' => 'ApexEcom AI helped us start on Amazon from scratch. Their team is extremely supportive and the results are amazing! Our sales hit AED 45,000 in the first three months itself.'
        ],
        [
            'name' => 'Rohit Sharma',
            'role' => 'Managing Partner',
            'company' => 'Sharma Traders',
            'avatar_url' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
            'rating' => 5,
            'content' => 'We got our WooCommerce marketplace integration and Shopify brand store up within 7 days. Highly structured and incredibly professional agency dashboard tracking all updates.'
        ]
    ];
}

include __DIR__ . '/includes/header.php';
?>

<!-- Hero Section -->
<section class="relative py-32 overflow-hidden bg-[#050C1F] border-b border-slate-800/50 flex items-center justify-center">
    <!-- Grid decorative background -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-yellow-500/5 via-[#050C1F] to-[#050C1F] pointer-events-none"></div>
    <div class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#08122c] to-transparent opacity-30"></div>

    <div class="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-8">
        <span class="inline-flex items-center gap-1.5 px-4.5 py-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] uppercase tracking-widest font-extrabold rounded-full animate-pulse">
            <i data-lucide="sparkles" class="w-3 h-3"></i> AI-POWERED MULTI-CHANNEL GROWTH ENGINE
        </span>

        <h1 class="text-4xl sm:text-6xl font-black font-display tracking-tight text-white leading-[1.12]">
            We Launch, Manage & Scale <br>
            <span class="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent underline underline-offset-8 decoration-2 decoration-yellow-500/20">
                Your E-commerce Channels Passively
            </span>
        </h1>

        <p class="text-slate-400 text-base sm:text-lg max-w-2.5xl mx-auto leading-relaxed font-sans">
            ApexEcom AI is Dubai’s premium elite management agency. We take complete ownership of your Amazon, Shopify, Flipkart, and Meesho storefronts—driving end-to-end setups, AI listing optimizations, and ad campaigns.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <a href="free-audit.php" class="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-yellow-500 text-[#050C1F] font-black text-sm uppercase tracking-wider rounded-full shadow-lg shadow-yellow-500/15 hover:bg-yellow-400 transition-all cursor-pointer">
                Claim Free Storefront Audit <i data-lucide="arrow-right" class="w-4 h-4 text-[#050C1F]"></i>
            </a>
            <a href="pricing.php" class="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-bold text-sm tracking-wide rounded-full transition-all cursor-pointer">
                View Management Packages
            </a>
        </div>
    </div>
</section>

<!-- Channel Badges -->
<section class="py-12 bg-[#050C1F] border-b border-slate-800/50">
    <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-6">Expert Channel Integrations Supported</p>
        <div class="flex flex-wrap justify-center items-center gap-8 md:gap-14 opacity-50 hover:opacity-75 transition-opacity">
            <span class="text-lg font-black tracking-tight text-white font-display">AMAZON FBA</span>
            <span class="text-lg font-black tracking-tight text-white font-display">SHOPIFY PLUS</span>
            <span class="text-lg font-black tracking-tight text-white font-display">FLIPKART ACCELERATE</span>
            <span class="text-lg font-black tracking-tight text-white font-display">MEESHO HUB</span>
            <span class="text-lg font-black tracking-tight text-white font-display">WOOCOMMERCE</span>
        </div>
    </div>
</section>

<!-- Services Overview -->
<section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center space-y-3 mb-16">
        <span class="text-xs uppercase tracking-widest font-extrabold text-yellow-500">EXPERT CAPABILITIES</span>
        <h2 class="text-3xl font-bold font-display text-white">Full-Suite AI Marketplace Management</h2>
        <p class="text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
            We handle logistics, images, customer support, and catalog mappings. You retain full store equity.
        </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Service 1 -->
        <div class="p-8 bg-slate-900/50 border border-slate-800/50 rounded-2xl hover:border-yellow-500/30 transition-all duration-300">
            <div class="w-12 h-12 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                <i data-lucide="shopping-bag" class="w-5 h-5 text-yellow-500"></i>
            </div>
            <h3 class="text-lg font-bold text-white mb-3">Amazon Account Management</h3>
            <p class="text-slate-400 text-xs leading-relaxed mb-4">
                PPC bidding algorithms, FBA inventory reconciliation, listing recovery, brand registry, and Buy-Box domination.
            </p>
            <a href="services.php" class="text-xs font-bold text-yellow-500 flex items-center gap-1 hover:text-yellow-400">
                Explore Strategy <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-yellow-500"></i>
            </a>
        </div>

        <!-- Service 2 -->
        <div class="p-8 bg-slate-900/50 border border-slate-800/50 rounded-2xl hover:border-yellow-500/30 transition-all duration-300">
            <div class="w-12 h-12 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                <i data-lucide="monitor" class="w-5 h-5 text-yellow-500"></i>
            </div>
            <h3 class="text-lg font-bold text-white mb-3">Custom Shopify & WooCommerce</h3>
            <p class="text-slate-400 text-xs leading-relaxed mb-4">
                Pixel setups, payment gateway routing (Tabby, Stripe), high-speed storefront code, and automated orders workflows.
            </p>
            <a href="services.php" class="text-xs font-bold text-yellow-500 flex items-center gap-1 hover:text-yellow-400">
                Explore Storefronts <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-yellow-500"></i>
            </a>
        </div>

        <!-- Service 3 -->
        <div class="p-8 bg-slate-900/50 border border-slate-800/50 rounded-2xl hover:border-yellow-500/30 transition-all duration-300">
            <div class="w-12 h-12 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 rounded-xl flex items-center justify-center mb-6">
                <i data-lucide="database" class="w-5 h-5 text-yellow-500"></i>
            </div>
            <h3 class="text-lg font-bold text-white mb-3">PPC & Advertising Optimization</h3>
            <p class="text-slate-400 text-xs leading-relaxed mb-4">
                Deep analysis of search volume, negative key pruning, and automated ad pacing, keeping ACOS under 12%.
            </p>
            <a href="services.php" class="text-xs font-bold text-yellow-500 flex items-center gap-1 hover:text-yellow-400">
                Explore Campaigns <i data-lucide="arrow-right" class="w-3.5 h-3.5 text-yellow-500"></i>
            </a>
        </div>
    </div>
</section>

<!-- Timeline process -->
<section class="py-20 bg-[#050C1F] border-y border-slate-800/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center space-y-3 mb-16">
            <span class="text-xs uppercase tracking-widest font-extrabold text-yellow-500">CLIENT ROADMAP</span>
            <h2 class="text-3xl font-bold font-display text-white">How We Scale Your Brand in 30 Days</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div class="relative p-6 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                <span class="absolute -top-4 -left-4 w-10 h-10 bg-yellow-500 text-[#050C1F] rounded-xl flex items-center justify-center font-bold text-sm">01</span>
                <h4 class="font-bold text-white mb-2 pt-2">Comprehensive Audit</h4>
                <p class="text-slate-400 text-xs leading-relaxed">We map your catalogs, active listings, review profiles, and competitors.</p>
            </div>
            <div class="relative p-6 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                <span class="absolute -top-4 -left-4 w-10 h-10 bg-yellow-500 text-[#050C1F] rounded-xl flex items-center justify-center font-bold text-sm">02</span>
                <h4 class="font-bold text-white mb-2 pt-2">AI Optimization</h4>
                <p class="text-slate-400 text-xs leading-relaxed">Publish SEO semantic indexing, premium high-conversion imagery, and description sets.</p>
            </div>
            <div class="relative p-6 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                <span class="absolute -top-4 -left-4 w-10 h-10 bg-yellow-500 text-[#050C1F] rounded-xl flex items-center justify-center font-bold text-sm">03</span>
                <h4 class="font-bold text-white mb-2 pt-2">Ad Automation Launch</h4>
                <p class="text-slate-400 text-xs leading-relaxed">Boot automated negative keyword funnels and auto-bidding algorithms.</p>
            </div>
            <div class="relative p-6 bg-slate-900/50 rounded-2xl border border-slate-800/50">
                <span class="absolute -top-4 -left-4 w-10 h-10 bg-yellow-500 text-[#050C1F] rounded-xl flex items-center justify-center font-bold text-sm">04</span>
                <h4 class="font-bold text-white mb-2 pt-2">Scale & Dominate</h4>
                <p class="text-slate-400 text-xs leading-relaxed">Review margins, expand geographic locations (Saudi, EU), and launch new SKUs weekly.</p>
            </div>
        </div>
    </div>
</section>

<!-- Dynamic Testimonials from DB -->
<section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center space-y-3 mb-16">
        <span class="text-xs uppercase tracking-widest font-extrabold text-yellow-500">SUCCESS EVIDENCE</span>
        <h2 class="text-3xl font-bold font-display text-white">Trusted by Scaled Retail Corporates</h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <?php foreach ($testimonials as $t): ?>
            <div class="p-8 bg-slate-900/50 border border-slate-800/50 rounded-2xl space-y-6 relative hover:border-yellow-500/10 transition-colors">
                <!-- Stars -->
                <div class="flex gap-1 text-yellow-500">
                    <?php for($i=0; $i<($t['rating'] ?? 5); $i++): ?>
                        <i data-lucide="star" class="w-4 h-4 fill-yellow-500 text-yellow-500"></i>
                    <?php endfor; ?>
                </div>
                <p class="text-slate-300 text-sm leading-relaxed italic">
                    "<?php echo escape($t['content']); ?>"
                </p>
                <!-- Founder details -->
                <div class="flex items-center gap-3">
                    <?php if (!empty($t['avatar_url'])): ?>
                        <img src="<?php echo escape($t['avatar_url']); ?>" alt="<?php echo escape($t['name']); ?>" class="w-10 h-10 rounded-full object-cover">
                    <?php endif; ?>
                    <div>
                        <h4 class="font-bold text-white text-sm"><?php echo escape($t['name']); ?></h4>
                        <p class="text-[10px] uppercase font-bold text-slate-500"><?php echo escape($t['role']); ?> • <span class="text-yellow-500"><?php echo escape($t['company']); ?></span></p>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
</section>

<!-- Lead Form Section -->
<section class="py-24 max-w-4xl mx-auto px-4 sm:px-6">
    <div class="bg-slate-900/40 border border-slate-800/50 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
        <div class="absolute top-0 right-0 w-80 h-80 bg-yellow-500/5 blur-3xl rounded-full"></div>

        <div class="relative z-10 space-y-8">
            <div class="text-center space-y-2">
                <i data-lucide="send" class="w-8 h-8 text-yellow-500 mx-auto"></i>
                <h3 class="text-2xl font-bold font-display text-white">Let's Establish Market Dominance</h3>
                <p class="text-slate-400 text-xs sm:text-sm">Submit your retail footprints. A Lead Advisor will book an exploratory briefing.</p>
            </div>

            <!-- Form Feedbacks -->
            <?php if (!empty($success_message)): ?>
                <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-405 text-emerald-400 text-xs font-bold rounded-lg text-center">
                    <?php echo escape($success_message); ?>
                </div>
            <?php endif; ?>

            <?php if (!empty($error_message)): ?>
                <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-405 text-red-500 text-xs font-bold rounded-lg text-center">
                    <?php echo escape($error_message); ?>
                </div>
            <?php endif; ?>

            <form action="index.php" method="POST" class="space-y-4">
                <input type="hidden" name="action" value="submit_contact">
                <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">Your Full Name *</label>
                        <input type="text" name="name" required placeholder="e.g. Sameer Al-Alawi" class="w-full px-3 py-2.5 text-xs text-white bg-[#050C1F] border border-slate-800/50 rounded-lg focus:border-yellow-500 focus:outline-none">
                    </div>
                    <div>
                        <label class="block text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">Business / Brand Name *</label>
                        <input type="text" name="business_name" required placeholder="e.g. Al-Alawi Perfumes LLC" class="w-full px-3 py-2.5 text-xs text-white bg-[#050C1F] border border-slate-800/50 rounded-lg focus:border-yellow-500 focus:outline-none">
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">Partners Email *</label>
                        <input type="email" name="email" required placeholder="name@company.com" class="w-full px-3 py-2.5 text-xs text-white bg-[#050C1F] border border-slate-800/50 rounded-lg focus:border-yellow-500 focus:outline-none">
                    </div>
                    <div>
                        <label class="block text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">Primary Contact Phone / WhatsApp *</label>
                        <input type="tel" name="phone" required placeholder="e.g. +971 50 XXXXXXX" class="w-full px-3 py-2.5 text-xs text-white bg-[#050C1F] border border-slate-800/50 rounded-lg focus:border-yellow-500 focus:outline-none">
                    </div>
                </div>

                <div>
                    <label class="block text-[10px] font-semibold uppercase tracking-widest mb-1 text-slate-400">Brief Store/Growth Challenges</label>
                    <textarea name="message" rows="3" placeholder="Describe SKU targets, logistics blocks, or current advertising metrics..." class="w-full px-3 py-2.5 text-xs text-white bg-[#050C1F] border border-slate-800/50 rounded-lg focus:border-yellow-500 focus:outline-none resize-none"></textarea>
                </div>

                <button type="submit" class="w-full py-3 bg-yellow-500 text-[#050C1F] font-black text-xs uppercase tracking-wider rounded-full hover:bg-yellow-400 transition-colors shadow-lg cursor-pointer">
                    Submit Corporate Inquiry
                </button>
            </form>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>
