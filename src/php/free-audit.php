<?php
/**
 * Public Free Audit Wizard - ApexEcom AI
 * Saved as /php/free-audit.php
 */
require_once __DIR__ . '/includes/config.php';

$success_message = "";
$error_message = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'submit_audit') {
    if (!isset($_POST['csrf_token']) || !check_csrf_token($_POST['csrf_token'])) {
        $error_message = "Audit token expired. Please reload and submit again.";
    } else {
        $business_name = trim($_POST['business_name'] ?? '');
        $website_url = trim($_POST['website_url'] ?? '');
        $monthly_revenue = trim($_POST['monthly_revenue'] ?? '');
        $contact_name = trim($_POST['contact_name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');

        // Channels array parsed as string
        $channels_arr = $_POST['channels'] ?? [];
        $sales_channels = implode(', ', array_map('escape', $channels_arr));

        $presence_arr = $_POST['presence'] ?? [];
        $market_presence = implode(', ', array_map('escape', $presence_arr));

        if (empty($business_name) || empty($contact_name) || empty($email) || empty($phone)) {
            $error_message = "All starred fields (*) are strictly required to compile audits.";
        } else {
            try {
                $stmt = $pdo->prepare("INSERT INTO audit_submissions (business_name, website_url, sales_channels, market_presence, monthly_revenue, contact_name, email, phone, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending')");
                $stmt->execute([$business_name, $website_url, $sales_channels, $market_presence, $monthly_revenue, $contact_name, $email, $phone]);
                $success_message = "Audit pipeline created! Your 48-point gap analysis is being compiled. Sameer will WhatsApp you soon.";
            } catch (Exception $e) {
                // Production safe masking
                $error_message = "Connection timeout. Back up audits can be claimed via hello@apexecom.ai.";
            }
        }
    }
}

$csrf_token = generate_csrf_token();
include __DIR__ . '/includes/header.php';
?>

<!-- Banner -->
<section class="relative py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-900 text-center space-y-4">
    <div class="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none w-full"></div>
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">DIAGNOSTIC ANALYSIS</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">Claim Marketplace Audit</h1>
    <p class="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        Let our advisors audit your Active listings, SEO ranking indexes, PPC wastage, and Buy-Box weights. Free of charge (Worth AED 1,000).
    </p>
</section>

<!-- Wizard Section -->
<section class="py-20 max-w-3xl mx-auto px-4 sm:px-6">
    <div class="bg-slate-900 border border-slate-850 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden text-xs sm:text-sm">
        <div class="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 blur-3xl rounded-full"></div>

        <div class="relative z-10">
            <!-- Feedbacks -->
            <?php if (!empty($success_message)): ?>
                <div class="flex flex-col items-center justify-center py-16 text-center text-sans">
                    <div class="w-16 h-16 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center border border-amber-500/20 mb-6">
                        <i data-lucide="check-circle" class="w-10 h-10"></i>
                    </div>
                    <h3 class="text-xl font-bold text-white mb-2">Audit Registered Safely!</h3>
                    <p class="text-slate-405 leading-relaxed max-w-sm text-slate-405 text-slate-400"><?php echo escape($success_message); ?></p>
                </div>
            <?php else: ?>
                <!-- Step circles progress labels -->
                <div class="flex items-center justify-between border-b border-slate-850 pb-5 mb-8 text-sans">
                    <div class="flex items-center gap-3">
                        <span id="step-num-1" class="w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs bg-amber-500 text-slate-950">1</span>
                        <span class="text-xs font-semibold uppercase tracking-wider text-white">Store Identity</span>
                    </div>
                    <div class="h-0.5 w-12 bg-slate-800"></div>
                    <div class="flex items-center gap-3">
                        <span id="step-num-2" class="w-8 h-8 rounded-full font-bold flex items-center justify-center text-xs bg-slate-800 text-slate-500">2</span>
                        <span class="text-xs font-semibold uppercase tracking-wider text-slate-500">Contact coordination</span>
                    </div>
                </div>

                <!-- Form Wizard -->
                <form action="free-audit.php" method="POST" id="audit-form" class="space-y-6">
                    <input type="hidden" name="action" value="submit_audit">
                    <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">

                    <!-- Step 1 Panel -->
                    <div id="wizard-step-1" class="space-y-5">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Business Storefront Legal Name *</label>
                                <input type="text" name="business_name" id="b-name" required placeholder="e.g. Al-Alawi Outlets" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-650">
                            </div>
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Current Storefront Website URL</label>
                                <input type="url" name="website_url" placeholder="https://alalawi.com" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-650">
                            </div>
                        </div>

                        <!-- Checkboxes channels -->
                        <div>
                            <p class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-3">Check Active selling Channels</p>
                            <div class="grid grid-cols-2 gap-3 font-semibold text-slate-300">
                                <label class="flex items-center gap-2 p-3 bg-slate-950 border border-slate-850 rounded-xl cursor-pointer">
                                    <input type="checkbox" name="channels[]" value="Amazon FBA" class="accent-amber-500"> Amazon FBA
                                </label>
                                <label class="flex items-center gap-2 p-3 bg-slate-950 border border-slate-850 rounded-xl cursor-pointer">
                                    <input type="checkbox" name="channels[]" value="Shopify Store" class="accent-amber-500"> Shopify Store
                                </label>
                                <label class="flex items-center gap-2 p-3 bg-slate-950 border border-slate-850 rounded-xl cursor-pointer">
                                    <input type="checkbox" name="channels[]" value="Flipkart" class="accent-amber-500"> Flipkart Portal
                                </label>
                                <label class="flex items-center gap-2 p-3 bg-slate-950 border border-slate-850 rounded-xl cursor-pointer">
                                    <input type="checkbox" name="channels[]" value="Meesho" class="accent-amber-500"> Meesho Portal
                                </label>
                            </div>
                        </div>

                        <div>
                            <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Projected Store Monthly Revenue Volume (AED equivalent)</label>
                            <select name="monthly_revenue" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none">
                                <option value="None / Launching">None / Just Launching</option>
                                <option value="Under AED 10K">Under AED 10K</option>
                                <option value="AED 10K - 50K">AED 10K - 50K</option>
                                <option value="AED 50K - 150K">AED 50K - 150K</option>
                                <option value="Over AED 150K">Over AED 150K</option>
                            </select>
                        </div>

                        <div class="text-right border-t border-slate-850 pt-5">
                            <button type="button" id="next-btn" class="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all hover:bg-amber-600">
                                Continue Setup <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Step 2 Panel -->
                    <div id="wizard-step-2" class="space-y-5 hidden">
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Principal Partners Name *</label>
                            <input type="text" name="contact_name" id="c-name" placeholder="e.g. Sameer Al-Khattat" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-650">
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Corporate Email coordinates *</label>
                                <input type="email" name="email" id="c-email" placeholder="sameer@arabesquetrading.com" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-650">
                            </div>
                            <div>
                                <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Primary WhatsApp mobile *</label>
                                <input type="tel" name="phone" id="c-phone" placeholder="e.g. +971 50 XXXXXXX" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-650">
                            </div>
                        </div>

                        <div class="flex items-center justify-between border-t border-slate-850 pt-5">
                            <button type="button" id="back-btn" class="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-800 text-slate-400 font-bold text-xs uppercase tracking-wider rounded-xl transition-all hover:border-slate-700">
                                <i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back ID
                            </button>
                            <button type="submit" class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20 cursor-pointer">
                                <i data-lucide="file-search" class="w-4 h-4"></i> Claim Diagnostic Audit
                            </button>
                        </div>
                    </div>
                </form>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- Multi step Javascript wizard loop -->
<script>
    var nextBtn = document.getElementById('next-btn');
    var backBtn = document.getElementById('back-btn');
    var step1 = document.getElementById('wizard-step-1');
    var step2 = document.getElementById('wizard-step-2');

    var circle1 = document.getElementById('step-num-1');
    var circle2 = document.getElementById('step-num-2');

    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            var bName = document.getElementById('b-name').value.trim();
            if(!bName) {
                alert("Please fill out your Business/Storefront Name.");
                return;
            }

            // Slide
            step1.classList.add('hidden');
            step2.classList.remove('hidden');

            circle2.classList.remove('bg-slate-800', 'text-slate-500');
            circle2.classList.add('bg-amber-500', 'text-slate-950');
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', function() {
            step2.classList.add('hidden');
            step1.classList.remove('hidden');

            circle2.classList.remove('bg-amber-500', 'text-slate-950');
            circle2.classList.add('bg-slate-800', 'text-slate-500');
        });
    }
</script>

<?php include __DIR__ . '/includes/footer.php'; ?>
