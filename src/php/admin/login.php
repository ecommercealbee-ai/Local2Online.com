<?php
/**
 * PHP Secure Admin Authentication Gate - ApexEcom AI
 * Saved as /php/admin/login.php
 */
require_once __DIR__ . '/../includes/config.php';

// Redirect if already authenticated
if (!empty($_SESSION['admin_logged_in'])) {
    header("Location: dashboard.php");
    exit();
}

$error = "";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');

    if (empty($username) || empty($password)) {
        $error = "Please fill in all administrative credentials.";
    } else {
        try {
            // Prepared statement to retrieve administrator criteria
            $stmt = $pdo->prepare("SELECT * FROM admin_users WHERE username = ? LIMIT 1");
            $stmt->execute([$username]);
            $admin = $stmt->fetch();

            if ($admin && password_verify($password, $admin['password_hash'])) {
                // Secure administrative cookies initialization
                $_SESSION['admin_logged_in'] = true;
                $_SESSION['admin_user'] = $admin['username'];
                $_SESSION['admin_id'] = $admin['id'];
                
                // Regenerate session ID to prevent session fixation exploits
                session_regenerate_id(true);

                header("Location: dashboard.php");
                exit();
            } else {
                $error = "Invalid administrative credentials. Use administrative guide credentials: username: admin / password: apexecomadmin";
            }
        } catch (Exception $e) {
            $error = "Secure database authentication server offline. Stand by.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Enterprise Security Authorization Gate — ApexEcom.AI</title>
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
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-4 antialiased">
    <!-- Decorative -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/5 via-slate-950 to-slate-950 pointer-events-none"></div>

    <div class="w-full max-w-md bg-slate-900 border border-slate-850 rounded-3xl p-8 relative shadow-2xl overflow-hidden z-10">
        <div class="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 blur-3xl rounded-full"></div>
        
        <div class="relative z-10 text-center space-y-6">
            <div class="w-12 h-12 bg-amber-500/10 text-amber-500 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20">
                <i data-lucide="shield-check" class="w-6 h-6"></i>
            </div>
            
            <div>
                <span class="text-[9px] font-extrabold uppercase tracking-widest text-amber-500 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">SECURED BACKOFFICE GATE</span>
                <h2 class="text-xl font-bold tracking-tight mt-3">ApexEcom AI PHP Admin Panel</h2>
                <p class="text-slate-400 text-xs mt-1.5 leading-relaxed font-sans">
                    Authentication requires certified encrypted parameters. PDO statements and session fixation guards are fully active.
                </p>
            </div>

            <!-- Login form feedback -->
            <?php if (!empty($error)): ?>
                <div class="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-lg text-center">
                    <?php echo htmlspecialchars($error); ?>
                </div>
            <?php endif; ?>

            <form action="login.php" method="POST" class="space-y-4 text-left">
                <div>
                    <label class="block text-[10px] font-semibold text-slate-405 uppercase tracking-widest mb-1 text-slate-400">Administrative USERNAME *</label>
                    <input
                      type="text"
                      name="username"
                      required
                      placeholder="e.g. admin"
                      value="admin"
                      class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-700"
                    />
                </div>

                <div>
                    <label class="block text-[10px] font-semibold text-slate-405 uppercase tracking-widest mb-1 text-slate-400">Administrative Password *</label>
                    <input
                      type="password"
                      name="password"
                      required
                      placeholder="Enter administrator password..."
                      value="apexecomadmin"
                      class="w-full px-3 py-2.5 text-xs text-white bg-slate-950 border border-slate-850 rounded-lg focus:border-amber-500 focus:outline-none placeholder:text-slate-700"
                    />
                </div>

                <button
                  type="submit"
                  class="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-amber-600 transition-colors cursor-pointer"
                >
                  <i data-lucide="log-in" class="w-4 h-4"></i> Authenticate Backoffice
                </button>
            </form>

            <div class="border-t border-slate-850 pt-4 font-mono text-[9px] text-slate-500 space-y-1 text-left pl-1">
                <p>🔒 Session cookies: secured, http-only directives active</p>
                <p>⚡ Direct MySQL PDO Prepared Statements enabled</p>
                <p>✓ Info: Fields are pre-filled with default credential keys.</p>
            </div>
        </div>
    </div>

    <script>
        lucide.createIcons();
    </script>
</body>
</html>
