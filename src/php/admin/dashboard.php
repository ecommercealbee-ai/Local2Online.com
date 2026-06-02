<?php
/**
 * administrative Dashboard CMS Panel - ApexEcom AI
 * Saved as /php/admin/dashboard.php
 */
require_once __DIR__ . '/../includes/config.php';

// Route guards to enforce security authentication levels
if (empty($_SESSION['admin_logged_in'])) {
    header("Location: login.php");
    exit();
}

$success = "";
$error = "";

// 1. Process deletions or state updates
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!isset($_POST['csrf_token']) || !check_csrf_token($_POST['csrf_token'])) {
        $error = "CSRF protection trigger failed. Request blocked.";
    } else {
        // Handle Lead Status Edit
        if (isset($_POST['action']) && $_POST['action'] === 'update_lead_status') {
            $id = intval($_POST['id']);
            $status = trim($_POST['status'] ?? 'New');
            try {
                $stmt = $pdo->prepare("UPDATE leads_inquiries SET status = ? WHERE id = ?");
                $stmt->execute([$status, $id]);
                $success = "Lead status updated safely.";
            } catch (Exception $e) {
                $error = "Unable to process status update.";
            }
        }

        // Handle Audit Status Edit
        if (isset($_POST['action']) && $_POST['action'] === 'update_audit_status') {
            $id = intval($_POST['id']);
            $status = trim($_POST['status'] ?? 'Pending');
            try {
                $stmt = $pdo->prepare("UPDATE audit_submissions SET status = ? WHERE id = ?");
                $stmt->execute([$status, $id]);
                $success = "Audit status updated safely.";
            } catch (Exception $e) {
                $error = "Unable to process status update.";
            }
        }

        // Handle Delete requests
        if (isset($_POST['action']) && $_POST['action'] === 'delete_lead') {
            $id = intval($_POST['id']);
            try {
                $stmt = $pdo->prepare("DELETE FROM leads_inquiries WHERE id = ?");
                $stmt->execute([$id]);
                $success = "Lead deleted safely from ledger.";
            } catch (Exception $e) {
                $error = "Delete query exception.";
            }
        }

        if (isset($_POST['action']) && $_POST['action'] === 'delete_audit') {
            $id = intval($_POST['id']);
            try {
                $stmt = $pdo->prepare("DELETE FROM audit_submissions WHERE id = ?");
                $stmt->execute([$id]);
                $success = "Audit submission deleted from queue.";
            } catch (Exception $e) {
                $error = "Delete query exception.";
            }
        }
    }
}

// 2. Query master database records
$leads = [];
$audits = [];
try {
    $leads = $pdo->query("SELECT * FROM leads_inquiries ORDER BY id DESC")->fetchAll();
    $audits = $pdo->query("SELECT * FROM audit_submissions ORDER BY id DESC")->fetchAll();
} catch (Exception $e) {
    // Graceful placeholder structures if tables are not fully created yet
}

$csrf_token = generate_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enterprise Backoffice Portal — ApexEcom.AI</title>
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
    <header class="bg-slate-900 border-b border-slate-850 py-5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div class="flex items-center gap-3">
                <span class="p-2 border border-amber-500/20 bg-amber-500/10 text-amber-500 rounded-xl">
                    <i data-lucide="shield-check" class="w-5 h-5"></i>
                </span>
                <div>
                    <h1 class="text-sm font-black uppercase tracking-widest text-white">Backoffice CRM Terminal</h1>
                    <p class="text-[9px] text-slate-500 font-mono">Logged in as: <?php echo escape($_SESSION['admin_user']); ?> • Dubai Server</p>
                </div>
            </div>

            <!-- Central Link Navigation Tabs -->
            <div class="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-855">
                <a href="dashboard.php" class="px-4 py-2 bg-amber-500 text-slate-950 rounded-xl text-xs font-bold uppercase tracking-wider">Leads & Audits</a>
                <a href="blog.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider">Blogs CMS</a>
                <a href="testimonials.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider">Testimonials CMS</a>
                <a href="../index.php" class="px-4 py-2 text-slate-400 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider" target="_blank">View Website</a>
            </div>

            <a href="logout.php" class="flex items-center gap-1.5 px-3 py-1.5 border border-slate-800 hover:border-red-500 hover:text-red-400 text-slate-400 text-xs rounded-lg transition-colors">
                <i data-lucide="log-out" class="w-3.5 h-3.5"></i> Log Out
            </a>
        </div>
    </header>

    <!-- Main administrative area grid structures -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <!-- Feedbacks -->
        <?php if (!empty($success)): ?>
            <div class="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl text-center">
                <?php echo escape($success); ?>
            </div>
        <?php endif; ?>

        <?php if (!empty($error)): ?>
            <div class="p-4 bg-red-500/10 border border-red-500/20 text-red-530 text-xs font-bold rounded-xl text-center">
                <?php echo escape($error); ?>
            </div>
        <?php endif; ?>

        <!-- Active Stats overview KPIs -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
                <p class="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Acquired Client Leads (Total)</p>
                <p class="text-2xl font-black text-white mt-1 font-mono"><?php echo count($leads); ?></p>
            </div>
            <div class="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
                <p class="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Unresolved Audit Pipelines</p>
                <p class="text-2xl font-black text-white mt-1 font-mono"><?php echo count(array_filter($audits, function($a){return $a['status']=='Pending';})); ?></p>
            </div>
            <div class="bg-slate-900 border border-slate-850 p-5 rounded-2xl">
                <p class="text-[9px] uppercase font-bold text-slate-500 tracking-wider">Connection State</p>
                <p class="text-2xl font-black text-emerald-400 mt-1 font-mono uppercase text-xs">Active PDO Connection</p>
            </div>
        </section>

        <!-- Leads inquiries table module -->
        <section class="bg-slate-900 border border-slate-850 rounded-3xl p-6 shadow-2xl space-y-6">
            <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4">Acquired Client Contact Submissions</h3>
            <div class="overflow-x-auto rounded-xl">
                <table class="w-full text-left text-xs border-collapse">
                    <thead>
                        <tr class="bg-slate-950 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-850">
                            <th class="p-4 font-bold">Client / Company Name</th>
                            <th class="p-4 font-bold">Objectives</th>
                            <th class="p-4 font-bold">Contacts coordinates</th>
                            <th class="p-4 font-bold">Inquiry Status option</th>
                            <th class="p-4 font-bold text-right">Row Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($leads as $lead): ?>
                            <tr class="border-b border-slate-850/60 hover:bg-slate-955/40">
                                <td class="p-4">
                                    <h4 class="font-bold text-white text-sm"><?php echo escape($lead['name']); ?></h4>
                                    <p class="text-[10px] uppercase font-bold text-amber-500 mt-0.5"><?php echo escape($lead['business_name']); ?></p>
                                </td>
                                <td class="p-4 text-slate-400 max-w-xs truncate leading-relaxed">
                                    <?php echo escape($lead['message']); ?>
                                </td>
                                <td class="p-4 text-slate-400 font-medium space-y-0.5">
                                    <p><?php echo escape($lead['email']); ?></p>
                                    <p class="font-mono text-[10px]"><?php echo escape($lead['phone']); ?></p>
                                </td>
                                <td class="p-4">
                                    <!-- Dynamic form status updater -->
                                    <form action="dashboard.php" method="POST" class="inline">
                                        <input type="hidden" name="action" value="update_lead_status">
                                        <input type="hidden" name="id" value="<?php echo $lead['id']; ?>">
                                        <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                        <select name="status" onchange="this.form.submit()" class="bg-slate-950 border border-slate-800 text-[10px] font-bold uppercase text-amber-500 focus:outline-none p-1.5 rounded-lg cursor-pointer">
                                            <option value="New" <?php echo $lead['status'] === 'New' ? 'selected' : ''; ?>>New</option>
                                            <option value="Contacted" <?php echo $lead['status'] === 'Contacted' ? 'selected' : ''; ?>>Contacted</option>
                                            <option value="In Progress" <?php echo $lead['status'] === 'In Progress' ? 'selected' : ''; ?>>In Progress</option>
                                            <option value="Converted" <?php echo $lead['status'] === 'Converted' ? 'selected' : ''; ?>>Converted</option>
                                            <option value="Lost" <?php echo $lead['status'] === 'Lost' ? 'selected' : ''; ?>>Lost</option>
                                        </select>
                                    </form>
                                </td>
                                <td class="p-4 text-right">
                                    <form action="dashboard.php" method="POST" onsubmit="return confirm('Confirm safe permanent lead deletion?')" class="inline">
                                        <input type="hidden" name="action" value="delete_lead">
                                        <input type="hidden" name="id" value="<?php echo $lead['id']; ?>">
                                        <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                        <button type="submit" class="p-2 border border-slate-800 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-colors" aria-label="Delete Record">
                                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                        <?php if (empty($leads)): ?>
                            <tr>
                                <td colSpan="5" class="text-center py-10 text-slate-500 italic">No inquiries received inside MySQL lead inquiries tables yet.</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Audit requests table module -->
        <section class="bg-slate-900 border border-slate-850 rounded-3xl p-6 shadow-2xl space-y-6">
            <h3 class="text-base font-bold text-white border-b border-slate-850 pb-4">Secured Storefront Audit Pipelines</h3>
            <div class="overflow-x-auto rounded-xl">
                <table class="w-full text-left text-xs border-collapse">
                    <thead>
                        <tr class="bg-slate-950 text-slate-500 uppercase tracking-wider text-[10px] border-b border-slate-850">
                            <th class="p-4 font-bold">Company / Website URL</th>
                            <th class="p-4 font-bold">Volumes / Active footprints</th>
                            <th class="p-4 font-bold">Contact Person</th>
                            <th class="p-4 font-bold">Audit Progress</th>
                            <th class="p-4 font-bold text-right">Row Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($audits as $audit): ?>
                            <tr class="border-b border-slate-850/60 hover:bg-slate-955/40">
                                <td class="p-4">
                                    <h4 class="font-bold text-white text-sm"><?php echo escape($audit['business_name']); ?></h4>
                                    <span class="text-[10px] text-slate-500 break-all"><?php echo escape($audit['website_url'] ?: 'No active URL'); ?></span>
                                </td>
                                <td class="p-4 text-slate-400 font-medium space-y-1">
                                    <p class="text-amber-500 font-bold"><?php echo escape($audit['monthly_revenue']); ?></p>
                                    <p class="text-[10px] text-slate-550">Active: <?php echo escape($audit['sales_channels']); ?></p>
                                </td>
                                <td class="p-4 text-slate-400 font-medium space-y-0.5">
                                    <p class="font-bold text-white text-xs"><?php echo escape($audit['contact_name']); ?></p>
                                    <p><?php echo escape($audit['email']); ?></p>
                                    <p class="font-mono text-[10px]"><?php echo escape($audit['phone']); ?></p>
                                </td>
                                <td class="p-4">
                                    <!-- Dynamic opt selection updates status state -->
                                    <form action="dashboard.php" method="POST" class="inline">
                                        <input type="hidden" name="action" value="update_audit_status">
                                        <input type="hidden" name="id" value="<?php echo $audit['id']; ?>">
                                        <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                        <select name="status" onchange="this.form.submit()" class="bg-slate-950 border border-slate-800 text-[10px] font-bold uppercase text-amber-500 focus:outline-none p-1.5 rounded-lg cursor-pointer">
                                            <option value="Pending" <?php echo $audit['status'] === 'Pending' ? 'selected' : ''; ?>>Pending</option>
                                            <option value="Reviewing" <?php echo $audit['status'] === 'Reviewing' ? 'selected' : ''; ?>>Reviewing</option>
                                            <option value="Completed" <?php echo $audit['status'] === 'Completed' ? 'selected' : ''; ?>>Completed</option>
                                            <option value="Contacted" <?php echo $audit['status'] === 'Contacted' ? 'selected' : ''; ?>>Contacted</option>
                                        </select>
                                    </form>
                                </td>
                                <td class="p-4 text-right">
                                    <form action="dashboard.php" method="POST" onsubmit="return confirm('Confirm safe permanent storefront audit deletion?')" class="inline">
                                        <input type="hidden" name="action" value="delete_audit">
                                        <input type="hidden" name="id" value="<?php echo $audit['id']; ?>">
                                        <input type="hidden" name="csrf_token" value="<?php echo $csrf_token; ?>">
                                        <button type="submit" class="p-2 border border-slate-800 hover:border-red-500 hover:text-red-500 rounded-lg text-slate-500 transition-colors" aria-label="Delete Record">
                                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                                        </button>
                                    </form>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                        <?php if (empty($audits)): ?>
                            <tr>
                                <td colSpan="5" class="text-center py-10 text-slate-500 italic">No Free Audits submitted inside system database queues yet.</td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>
    </main>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
