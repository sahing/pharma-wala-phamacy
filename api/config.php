<?php
/**
 * Pharmawala Pharmacy — MySQL Database Configuration & Connection Helper
 *
 * Reads optional overrides from environment variables or root `.env` file,
 * falling back cleanly to local XAMPP defaults (127.0.0.1:3306, user: root, empty password).
 */

declare(strict_types=1);

/**
 * Parses KEY=VALUE lines from `.env` if present without overriding existing process env vars.
 *
 * @return array<string, string>
 */
function loadProjectEnv(string $envPath): array
{
    $vars = [];
    if (!is_file($envPath) || !is_readable($envPath)) {
        return $vars;
    }

    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $vars;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#') || !str_contains($trimmed, '=')) {
            continue;
        }
        [$key, $value] = explode('=', $trimmed, 2);
        $key = trim($key);
        $value = trim($value);
        if (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        ) {
            $value = substr($value, 1, -1);
        }
        if ($key !== '') {
            $vars[$key] = $value;
        }
    }

    return $vars;
}

/**
 * Resolves database settings from environment / `.env` / XAMPP defaults.
 *
 * @return array{host: string, port: string, name: string, user: string, pass: string}
 */
function getDbConfig(): array
{
    static $cached = null;
    if (is_array($cached)) {
        return $cached;
    }

    $fileEnv = loadProjectEnv(dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env');
    $resolve = static function (string $key, string $default) use ($fileEnv): string {
        $val = getenv($key);
        if ($val !== false && $val !== '') {
            return (string) $val;
        }
        if (isset($fileEnv[$key]) && $fileEnv[$key] !== '') {
            return $fileEnv[$key];
        }
        return $default;
    };

    $cached = [
        'host' => $resolve('DB_HOST', '127.0.0.1'),
        'port' => $resolve('DB_PORT', '3306'),
        'name' => $resolve('DB_NAME', 'pharmawala_pharmacy'),
        'user' => $resolve('DB_USER', 'root'),
        'pass' => $resolve('DB_PASS', ''),
    ];

    return $cached;
}

/**
 * Returns a configured MySQL PDO instance and ensures the database + `form_submissions` table exist.
 */
function getMysqlConnection(): PDO
{
    $cfg = getDbConfig();
    $safeDbName = preg_replace('/[^a-zA-Z0-9_]/', '', $cfg['name']) ?: 'pharmawala_pharmacy';

    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
        PDO::ATTR_TIMEOUT => 5,
    ];

    $serverDsn = sprintf('mysql:host=%s;port=%s;charset=utf8mb4', $cfg['host'], $cfg['port']);
    $pdo = new PDO($serverDsn, $cfg['user'], $cfg['pass'], $options);

    $pdo->exec(
        "CREATE DATABASE IF NOT EXISTS `{$safeDbName}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    );
    $pdo->exec("USE `{$safeDbName}`");

    $pdo->exec(
        "CREATE TABLE IF NOT EXISTS `form_submissions` (
            `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
            `form_type` VARCHAR(60) NOT NULL,
            `name` VARCHAR(120) NOT NULL,
            `mobile` VARCHAR(20) NOT NULL,
            `service` VARCHAR(150) NOT NULL DEFAULT '',
            `message` TEXT NULL,
            `attachment_name` VARCHAR(255) NOT NULL DEFAULT '',
            `whatsapp_url` TEXT NOT NULL,
            `page_url` VARCHAR(255) NOT NULL DEFAULT '',
            `ip_address` VARCHAR(45) NOT NULL DEFAULT '',
            `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (`id`),
            INDEX `idx_form_submissions_type` (`form_type`),
            INDEX `idx_form_submissions_mobile` (`mobile`),
            INDEX `idx_form_submissions_created` (`created_at`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
    );

    return $pdo;
}
