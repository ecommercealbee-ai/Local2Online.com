<?php
/**
 * Public Contact Page - ApexEcom AI
 * Saved as /php/contact.php
 */
require_once __DIR__ . '/includes/config.php';

$success_message = "";
$error_message = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'submit_contact') {
    if (!isset($_POST['csrf_token']) || !check_csrf_token($_POST['csrf_token'])) {
        $error_message = "Security authorization failed. Please try again.";
    } else {
        $name = trim($_POST['name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $phone = trim($_POST['phone'] ?? '');
        $business_name = trim($_POST['business_name'] ?? '');
        $message = trim($_POST['message'] ?? '');

        if (empty($name) || empty($email) || empty($phone) || empty($business_name)) {
            $error_message = "All marked inputs (*) must be filled out.";
        } else {
            try {
                $stmt = $pdo->prepare("INSERT INTO leads_inquiries (name, email, phone, business_name, message, status) VALUES (?, ?, ?, ?, ?, 'New')");
                $stmt->execute([$name, $email, $phone, $business_name, $message]);
                $success_message = "Your strategic inquiry has been secured. Lead Auditor Sameer will contact you within 2 hours.";
            } catch (Exception $e) {
                $error_message = "Unable to process. Secure backup email hello@apexecom.ai is ready.";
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
    <span class="text-xs uppercase tracking-widest font-extrabold text-amber-500">DIRECT COORDINATES</span>
    <h1 class="text-3xl md:text-5xl font-black font-display tracking-tight">Initiate Optimization</h1>
    <p class="text-slate-405 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed text-slate-400">
        Submit your storefront targets. Meet our specialists in Dubai Marina or dial our customer advisory support desk directly.
    </p>
</section>

<!-- Content -->
<section class="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
    <!-- Contact Details Left -->
    <div class="space-y-8 text-sans">
        <div class="space-y-2">
            <h2 class="text-2xl font-bold font-display text-white">Let’s Transform Online Outlets Into Passive Dividends</h2>
            <p class="text-slate-400 text-sm leading-relaxed">
                We accept limited monthly partnership retainers. Securing your application earlier aligns onboarding timelines and ensures custom dedicated setup launches.
            </p>
        </div>

        <div class="space-y-6">
            <div class="flex items-start gap-3">
                <div class="p-3 bg-slate-900 border border-slate-850 rounded-xl text-amber-500"><i data-lucide="phone"></i></div>
                <div>
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Call / WhatsApp</h4>
                    <p class="text-base text-white font-bold font-mono">+971 63618 75394</p>
                </div>
            </div>

            <div class="flex items-start gap-3">
                <div class="p-3 bg-slate-900 border border-slate-850 rounded-xl text-amber-500"><i data-lucide="mail"></i></div>
                <div>
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Direct Inquiries</h4>
                    <p class="text-base text-white font-bold break-all">hello@apexecom.ai</p>
                </div>
            </div>

            <div class="flex items-start gap-3">
                <div class="p-3 bg-slate-900 border border-slate-850 rounded-xl text-amber-500"><i data-lucide="map-pin"></i></div>
                <div>
                    <h4 class="text-xs font-semibold uppercase tracking-wider text-slate-500">Advisory Headquarters</h4>
                    <p class="text-sm text-slate-350 leading-relaxed font-semibold">
                        Level 12, Marina Plaza, Dubai Marina, Dubai, UAE
                    </p>
                </div>
            </div>
        </div>
    </div>

    <!-- Form Right -->
    <div class="bg-slate-900 border border-slate-850 rounded-3xl p-8 relative overflow-hidden shadow-xl max-w-lg mx-auto w-full">
        <div class="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 blur-3xl rounded-full"></div>

        <div class="relative z-10 space-y-6 text-xs sm:text-sm">
            <h3 class="text-base sm:text-lg font-bold text-white uppercase tracking-wider text-center flex items-center justify-center gap-2 border-b border-slate-850 pb-4">
                <i data-lucide="send" class="text-amber-500"></i> Secured Database Gateway
            </h3>

            <?php if (!empty($success_message)): ?>
                <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold rounded-lg text-center">
                    <?php echo escape($success_message); ?>
                </div>
            <?php endif; ?>

            <?php if (!empty($error_message)): ?>
                <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-500 font-bold rounded-lg text-center">
                    <?php echo escape($error_message); ?>
                </div>
            <?php endif; ?>

            <form action="contact.php" method="POST" class="space-y-4">
                <input type="hidden" name="action" value="submit_contact">
                <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">

                <div>
                    <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Company/Partner Name *</label>
                    <input type="text" name="name" required placeholder="e.g. Sameer Al-Khattat" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-600">
                </div>

                <div>
                    <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Store / Business Legal Name *</label>
                    <input type="text" name="business_name" required placeholder="e.g. Arabesque Trading LLC" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-600">
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">Email Coordinates *</label>
                        <input type="email" name="email" required placeholder="sameer@arabesquetrading.com" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-600">
                    </div>

                    <div>
                        <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">WhatsApp Mobile *</label>
                        <input type="tel" name="phone" required placeholder="e.g. +971 50 XXXXXXX" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-600">
                    </div>
                </div>

                <div>
                    <label class="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-1">State your launch objectives</label>
                    <textarea name="message" rows="3" placeholder="Explain your targets..." class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none resize-none placeholder:text-slate-600"></textarea>
                </div>

                <button type="submit" class="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors shadow-lg cursor-pointer">
                    Verify & Sync Pipeline
                </button>
            </form>
        </div>
    </div>
</section>

<?php include __DIR__ . '/includes/footer.php'; ?>
