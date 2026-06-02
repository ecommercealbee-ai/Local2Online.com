<?php
/**
 * PHP Testimonials CMS backend manager - ApexEcom AI
 * Saved as /php/admin/testimonials.php
 */
require_once __DIR__ . '/../includes/config.php';

// Route protection checks
if (empty($_SESSION['admin_logged_in'])) {
    header("Location: login.php");
    exit();
}

$success = "";
$error = "";

// Process insertions or deletions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_POST['csrf_token']) || !check_csrf_token($_POST['csrf_token'])) {
        $error = "CSRF verification triggered block protection.";
    } else {
        // Create review
        if (isset($_POST['action']) && $_POST['action'] === 'save_testimonial') {
            $name = trim($_POST['name'] ?? '');
            $role = trim($_POST['role'] ?? '');
            $company = trim($_POST['company'] ?? '');
            $content = trim($_POST['content'] ?? '');
            $rating = intval($_POST['rating'] ?? 5);
            $avatar_url = trim($_POST['avatar_url'] ?? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');

            if (empty($name) || empty($role) || empty($company) || empty($content)) {
                $error = "All starred properties (*) must be populated.";
            } else {
                try {
                    $stmt = $pdo->prepare("INSERT INTO testimonials (name, role, company, content, rating, avatar_url, is_featured) VALUES (?, ?, ?, ?, ?, ?, 1)");
                    $stmt->execute([$name, $role, $company, $content, $rating, $avatar_url]);
                    $success = "Testimonial review added successfully.";
                } catch (Exception $e) {
                    $error = "Unable to process testimonial registration.";
                }
            }
        }

        // Delete review
        if (isset($_POST['action']) && $_POST['action'] === 'delete_testimonial') {
            $id = intval($_POST['id']);
            try {
                $stmt = $pdo->prepare("DELETE FROM testimonials WHERE id = ?");
                $stmt->execute([$id]);
                $success = "Testimonial review deleted successfully.";
            } catch (Exception $e) {
                $error = "Unable to process review deletion.";
            }
        }
    }
}

// Extract testimonials
$testimonials = [];
try {
    $testimonials = $pdo->query("SELECT * FROM testimonials ORDER BY id DESC")->fetchAll();
} catch (Exception $e) {}

$csrf_token = generate_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Customer Success CMS — ApexEcom.AI</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;650;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                        display: ['Space Grotesk', 'sans-serif']
                    }
                }
            }
        }
    </script>
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body class="bg-slate-950 text-white font-sans antialiased">
    <!-- Header Admin Dashboard Navigation Bar -->
    <header class="bg-slate-900 border-b border-slate-855 py-5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3">
                <span class="p-2 border border-amber-500/20 bg-amber-500/10 text-amber-500 rounded-xl">
                    <i data-lucide="shield-check" class="w-5 h-5"></i>
                </span>
                <div>
                    <h1 class="text-sm font-black uppercase tracking-widest text-white">Backoffice CRM Terminal</h1>
                    <p class="text-[9px] text-slate-500 font-mono">Logged in as: <?php echo escape($_SESSION['admin_user']); ?></p>
                </div>
            </div>

            <!-- Central Link Navigation Tabs -->
            <div class="flex flex-wrap items-center gap-1.5 bg-slate-955 p-1.5 rounded-2xl border border-slate-850">
                <a href="dashboard.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider">Leads & Audits</a>
                <a href="blog.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider">Blogs CMS</a>
                <a href="testimonials.php" class="px-4 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider">Testimonials CMS</a>
                <a href="../index.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider" target="_blank">View Website</a>
            </div>

            <a href="logout.php" class="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:border-red-500 hover:text-red-400 text-slate-400 text-xs rounded-lg transition-colors">
                <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Log Out
            </a>
        </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <!-- Feedbacks -->
        <?php if (!empty($success)): ?>
            <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl text-center">
                <?php echo escape($success); ?>
            </div>
        <?php endif; ?>

        <?php if (!empty($error)): ?>
            <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold rounded-xl text-center">
                <?php echo escape($error); ?>
            </div>
        <?php endif; ?>

        <!-- Composer Layout -->
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-8 text-xs sm:text-sm">
            <!-- Left inputs -->
            <div class="lg:col-span-2 bg-slate-900 border border-slate-855 rounded-3xl p-6 sm:p-8 shadow-xl">
                <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4 mb-6">Aggregated Review Reviewer Form</h3>
                
                <form action="testimonials.php" method="POST" class="space-y-4">
                    <input type="hidden" name="action" value="save_testimonial">
                    <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Founders Name *</label>
                            <input type="text" name="name" required placeholder="e.g. Yash Agarwal" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none">
                        </div>
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Corporate Role (Founder/CEO) *</label>
                            <input type="text" name="role" required placeholder="e.g. Managing Partner" class="w-full px-3 py-2.5 text-xs text-white bg-slate-955 border border-slate-850 rounded-lg focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Brand Industry Name *</label>
                            <input type="text" name="company" required placeholder="e.g. Yash Fashion LLC" class="w-full px-3 py-2.5 text-xs text-white bg-slate-955 border border-slate-850 rounded-lg focus:border-amber-500">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Avatar Unsplash URL Link</label>
                            <input type="url" name="avatar_url" value="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500">
                        </div>
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Rating Stars *</label>
                            <select name="rating" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:outline-none focus:border-amber-500">
                                <option value="5">⭐⭐⭐⭐⭐ (5-Stars)</option>
                                <option value="4">⭐⭐⭐⭐ (4-Stars)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label class="block text-[10px] font-semibold text-slate-455 uppercase tracking-widest mb-1">Recommendation body content *</label>
                        <textarea name="content" rows="4" required placeholder="Deeply recommended. Standard workflows and SEO rankings increased flawlessly on Amazon..." class="w-full px-3 py-2.5 text-xs text-white bg-slate-1000 border border-slate-850 rounded-lg focus:border-amber-500 resize-none"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors shadow-lg cursor-pointer animate-pulse-slow">
                        Save Testimonial Card
                    </button>
                </form>
            </div>

            <!-- Right database listings -->
            <div class="bg-slate-900 border border-slate-850 rounded-3xl p-6 shadow-xl relative h-fit space-y-6">
                <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4">Active Testimony feeds</h3>
                <div class="space-y-4">
                    <?php foreach($testimonials as $t): ?>
                        <div class="p-4 bg-slate-950 border border-slate-855 rounded-xl flex items-center justify-between gap-4">
                            <div class="flex items-center gap-3 overflow-hidden">
                                <img src="<?php echo escape($t['avatar_url']); ?>" class="w-9 h-9 rounded-full object-cover bg-slate-900 shrink-0" alt="Avatar thumb">
                                <div class="overflow-hidden">
                                    <h4 class="font-bold text-white text-xs truncate max-w-[150px]"><?php echo escape($t['name']); ?></h4>
                                    <p class="text-[9px] text-slate-500 uppercase font-bold mt-0.5"><?php echo escape($t['company']); ?></p>
                                </div>
                            </div>
                            
                            <form action="testimonials.php" method="POST" onsubmit="return confirm('Confirm safe permanent testimonial deletion?')" class="inline shrink-0">
                                <input type="hidden" name="action" value="delete_testimonial">
                                <input type="hidden" name="id" value="<?php echo $t['id']; ?>">
                                <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                <button type="submit" class="p-2 border border-slate-800 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-all cursor-pointer">
                                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                                </button>
                            </form>
                        </div>
                    <?php endforeach; ?>
                    <?php if (empty($testimonials)): ?>
                        <p class="text-center font-medium text-slate-550 italic text-xs py-10 font-sans text-slate-500">No testimonials published yet.</p>
                    <?php endif; ?>
                </div>
            </div>
        </section>
    </main>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
