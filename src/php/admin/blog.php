<?php
/**
 * PHP Blog CMS backend manager - ApexEcom AI
 * Saved as /php/admin/blog.php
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
        // Create blog article
        if (isset($_POST['action']) && $_POST['action'] === 'publish_blog') {
            $title = trim($_POST['title'] ?? '');
            $summary = trim($_POST['summary'] ?? '');
            $content = trim($_POST['content'] ?? '');
            $category = trim($_POST['category'] ?? 'Amazon');
            $tags = trim($_POST['tags'] ?? '');
            $image_url = trim($_POST['image_url'] ?? 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80');

            // Set clean URL slugs
            $slug = preg_replace('/[^a-z0-9]+/i', '-', strtolower($title));
            $slug = trim($slug, '-');

            if (empty($title) || empty($summary) || empty($content)) {
                $error = "All starred properties (*) must be populated.";
            } else {
                try {
                    $stmt = $pdo->prepare("INSERT INTO blog_articles (title, slug, summary, content, category, tags, image_url, author, read_time) VALUES (?, ?, ?, ?, ?, ?, ?, 'Sameer Al-Mansoori', '5 min read')");
                    $stmt->execute([$title, $slug, $summary, $content, $category, $tags, $image_url]);
                    $success = "Article published successfully.";
                } catch (Exception $e) {
                    $error = "Slug duplicate key check failed. Try modifying the article title.";
                }
            }
        }

        // Delete blog article
        if (isset($_POST['action']) && $_POST['action'] === 'delete_blog') {
            $id = intval($_POST['id']);
            try {
                $stmt = $pdo->prepare("DELETE FROM blog_articles WHERE id = ?");
                $stmt->execute([$id]);
                $success = "Article deleted successfully from public feed.";
            } catch (Exception $e) {
                $error = "Unable to process article deletion.";
            }
        }
    }
}

// Extract updated articles list
$blogs = [];
try {
    $blogs = $pdo->query("SELECT * FROM blog_articles ORDER BY id DESC")->fetchAll();
} catch (Exception $e) {}

$csrf_token = generate_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Database CMS — ApexEcom.AI</title>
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
                <a href="blog.php" class="px-4 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider">Blogs CMS</a>
                <a href="testimonials.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider">Testimonials CMS</a>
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
        <section class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left composer block -->
            <div class="lg:col-span-2 bg-slate-900 border border-slate-850 rounded-3xl p-6 sm:p-8 shadow-xl relative h-fit">
                <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4 mb-6">Create Brand Strategy Article</h3>
                
                <form action="blog.php" method="POST" class="space-y-4 text-xs sm:text-sm">
                    <input type="hidden" name="action" value="publish_blog">
                    <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Article Title *</label>
                          <input type="text" name="title" required placeholder="e.g. Master GCC Trade Index" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-700">
                        </div>

                        <div>
                          <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Image Unsplash Cover URL *</label>
                          <input type="url" name="image_url" value="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none">
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Category tag *</label>
                            <select name="category" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:outline-none focus:border-amber-500">
                                <option value="Amazon">Amazon</option>
                                <option value="Shopify Development">Shopify Development</option>
                                <option value="AI Automation">AI Automation</option>
                            </select>
                        </div>
                        <div class="sm:col-span-2">
                            <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Sub tags (comma separated)</label>
                            <input type="text" name="tags" placeholder="UAE Retail, Amazon SEO, Bidding" class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none">
                        </div>
                    </div>

                    <div>
                        <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">SEO Meta Summary description *</label>
                        <input type="text" name="summary" required placeholder="A brief hook description optimized for google search result snippets..." class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none">
                    </div>

                    <div>
                        <label class="block text-[10px] font-semibold text-slate-450 uppercase tracking-widest mb-1">Full Article Content (Markdown layouts accepted) *</label>
                        <textarea name="content" rows="10" required placeholder="Deeply compose strategy formulas, guides, and guidelines..." class="w-full px-3 py-2.5 text-xs text-white bg-slate-1000 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none font-mono resize-none"></textarea>
                    </div>

                    <button type="submit" class="w-full py-3 bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors shadow-lg cursor-pointer">
                        Publish Content Post
                    </button>
                </form>
            </div>

            <!-- Right list block -->
            <div class="bg-slate-900 border border-slate-850 rounded-3xl p-6 shadow-xl relative h-fit space-y-6">
                <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4">Published Feed Articles</h3>
                <div class="space-y-4">
                    <?php foreach($blogs as $b): ?>
                        <div class="p-4 bg-slate-950 border border-slate-855 rounded-xl flex items-center justify-between gap-4">
                            <div class="flex items-center gap-3 overflow-hidden">
                                <img src="<?php echo escape($b['image_url']); ?>" class="w-10 h-10 rounded-lg object-cover bg-slate-900 shrink-0" alt="Article snapshot">
                                <div class="overflow-hidden">
                                    <h4 class="font-bold text-white text-xs truncate max-w-[150px]"><?php echo escape($b['title']); ?></h4>
                                    <span class="block text-[9px] text-amber-500 uppercase tracking-wider font-extrabold mt-0.5"><?php echo escape($b['category']); ?></span>
                                </div>
                            </div>
                            
                            <form action="blog.php" method="POST" onsubmit="return confirm('Confirm safe permanent article deletion?')" class="inline shrink-0">
                                <input type="hidden" name="action" value="delete_blog">
                                <input type="hidden" name="id" value="<?php echo $b['id']; ?>">
                                <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                <button type="submit" class="p-2 border border-slate-800 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-all cursor-pointer">
                                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                                </button>
                            </form>
                        </div>
                    <?php endforeach; ?>
                    <?php if (empty($blogs)): ?>
                        <p class="text-center font-medium text-slate-550 italic text-xs py-10 font-sans text-slate-500">No guides generated yet.</p>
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
