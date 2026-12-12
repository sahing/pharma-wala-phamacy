<?php
/**
 * Pharmawala Pharmacy — AJAX Form Submission Endpoint (MySQL)
 *
 * Accepts AJAX POST requests (JSON or form-encoded) from website forms,
 * validates input fields, stores the record into MySQL `form_submissions`,
 * and returns a structured JSON status payload.
 */

declare(strict_types=1);

require_once __DIR__ . '/config.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, X-Requested-With');

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function jsonResponse(int $statusCode, array $payload): void
{
    http_response_code($statusCode);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function normalizeMobile(string $raw): string
{
    $digits = preg_replace('/\D+/', '', $raw) ?? '';
    if (strlen($digits) === 12 && str_starts_with($digits, '91')) {
        $digits = substr($digits, 2);
    } elseif (strlen($digits) === 11 && str_starts_with($digits, '0')) {
        $digits = substr($digits, 1);
    }
    return substr($digits, 0, 10);
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    jsonResponse(405, [
        'ok' => false,
        'error' => 'Method not allowed. Use POST.',
    ]);
}

$rawBody = file_get_contents('php://input');
$input = [];
if (is_string($rawBody) && trim($rawBody) !== '') {
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $input = $decoded;
    }
}
if ($input === [] && $_POST !== []) {
    $input = $_POST;
}

$formType = substr(trim((string) ($input['form_type'] ?? 'website_form')), 0, 60);
$name = substr(trim((string) ($input['name'] ?? '')), 0, 120);
$mobile = normalizeMobile((string) ($input['mobile'] ?? $input['phone'] ?? ''));
$service = substr(trim((string) ($input['service'] ?? '')), 0, 150);
$message = trim((string) ($input['message'] ?? ''));
$attachmentName = substr(trim((string) ($input['attachment_name'] ?? '')), 0, 255);
$whatsappUrl = trim((string) ($input['whatsapp_url'] ?? ''));
$pageUrl = substr(trim((string) ($input['page_url'] ?? '')), 0, 255);
$ipAddress = substr(trim((string) ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 45);

$errors = [];
if (mb_strlen($name) < 2) {
    $errors['name'] = 'Please enter a valid name (at least 2 characters).';
}
if (strlen($mobile) !== 10) {
    $errors['mobile'] = 'Please enter a valid 10-digit mobile number.';
}
if ($formType === 'home_popup' && $service === '') {
    $errors['service'] = 'Please select a service.';
}

if ($errors !== []) {
    jsonResponse(422, [
        'ok' => false,
        'error' => 'Validation failed.',
        'fields' => $errors,
    ]);
}

if ($whatsappUrl === '') {
    $lines = [
        'Hello Pharmawala Pharmacy, I would like to submit an enquiry:',
        "Name: {$name}",
        "Mobile Number: +91 {$mobile}",
    ];
    if ($service !== '') {
        $lines[] = "Service: {$service}";
    }
    if ($message !== '') {
        $lines[] = "Details: {$message}";
    }
    $whatsappUrl = 'https://wa.me/918282082425?text=' . rawurlencode(implode("\n", $lines));
}

try {
    $pdo = getMysqlConnection();
    $stmt = $pdo->prepare(
        'INSERT INTO `form_submissions`
            (`form_type`, `name`, `mobile`, `service`, `message`, `attachment_name`, `whatsapp_url`, `page_url`, `ip_address`)
         VALUES
            (:form_type, :name, :mobile, :service, :message, :attachment_name, :whatsapp_url, :page_url, :ip_address)'
    );

    $stmt->execute([
        ':form_type' => $formType !== '' ? $formType : 'website_form',
        ':name' => $name,
        ':mobile' => $mobile,
        ':service' => $service,
        ':message' => $message,
        ':attachment_name' => $attachmentName,
        ':whatsapp_url' => $whatsappUrl,
        ':page_url' => $pageUrl,
        ':ip_address' => $ipAddress,
    ]);

    $insertId = (int) $pdo->lastInsertId();

    jsonResponse(201, [
        'ok' => true,
        'id' => $insertId,
        'driver' => 'mysql',
        'whatsapp_url' => $whatsappUrl,
        'message' => 'Saved to MySQL database.',
        'data' => [
            'form_type' => $formType,
            'name' => $name,
            'mobile' => $mobile,
            'service' => $service,
        ],
    ]);
} catch (Throwable $e) {
    jsonResponse(500, [
        'ok' => false,
        'error' => 'Database connection failed. Ensure MySQL server is running.',
        'details' => $e->getMessage(),
    ]);
}
