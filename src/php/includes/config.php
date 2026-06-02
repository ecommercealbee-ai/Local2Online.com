<?php
/**
 * DB Configuration and Security Controls for ApexEcom AI
 * Saved as /php/includes/config.php
 * Conforming to InfinityFree MySQL environments.
 */

define('DB_HOST', 'sql101.infinityfree.com'); // Your actual InfinityFree MySQL Host Name
define('DB_USER', 'if0_42018048');          // Your actual InfinityFree MySQL User Name
define('DB_PASS', 'yiiZOPW5kWVG');  // Replace with your actual vPanel password
define('DB_NAME', 'if0_42018048_local2online'); // Your actual clean InfinityFree Database Name for Local2Online

// Establish sessions with secure cookie flags
if (session_status() == PHP_SESSION_NONE) {
    session_start([
        'cookie_httponly' => true,
        'cookie_secure' => false, // Set to true after securing SSL certificate
        'cookie_samesite' => 'Lax'
    ]);
}

// Establish PDO connection
try {
    $pdo = new PDO("mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4", DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false
    ]);
} catch (PDOException $e) {
    // Graceful secure fallback block (hides raw credentials on connection failure)
    die("Secure connection anomaly: Administrative database is undergoing routine optimization. Please stand by.");
}

/**
 * XSS prevention helper. Escape HTML strings cleanly.
 */
function escape($html) {
    return htmlspecialchars($html ?? '', ENT_QUOTES, 'UTF-8');
}

/**
 * CSRF token generation. Secures state-altering POST requests.
 */
function generate_csrf_token() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function check_csrf_token($token) {
    return !empty($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}
?>
