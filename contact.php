<?php
/**
 * ATMOS SPA – Manejador de formulario de contacto
 * Envía leads al correo configurado
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

// Solo aceptar POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido.']);
    exit;
}

// Honeypot anti-spam
if (!empty($_POST['website'])) {
    echo json_encode(['success' => true]); // silencioso
    exit;
}

/* ── Sanitización ── */
function clean(string $val): string {
    return htmlspecialchars(strip_tags(trim($val)), ENT_QUOTES, 'UTF-8');
}

$nombre     = clean($_POST['nombre']     ?? '');
$empresa    = clean($_POST['empresa']    ?? '');
$email      = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$telefono   = clean($_POST['telefono']   ?? '');
$sucursales = clean($_POST['sucursales'] ?? '');
$empleados  = clean($_POST['empleados']  ?? '');

/* ── Validación ── */
$errors = [];

if (strlen($nombre) < 2)   $errors[] = 'Por favor ingresa tu nombre.';
if (strlen($empresa) < 2)  $errors[] = 'Por favor ingresa el nombre de tu empresa.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'El email ingresado no es válido.';
if (empty($sucursales))    $errors[] = 'Selecciona el número de sucursales.';
if (empty($empleados))     $errors[] = 'Selecciona el número de empleados.';

if (!empty($errors)) {
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

/* ── Configuración de correo ── */
$to      = 'cristianhidalgo@atmospa.cl';
$subject = '=?UTF-8?B?' . base64_encode('Nuevo lead Huella de Carbono - ATMOS SPA') . '?=';

$fecha = date('d/m/Y H:i', time());

$body  = "NUEVA SOLICITUD – ATMOS SPA\n";
$body .= str_repeat('─', 50) . "\n\n";
$body .= "Nombre:              {$nombre}\n";
$body .= "Empresa:             {$empresa}\n";
$body .= "Email:               {$email}\n";
$body .= "Teléfono:            {$telefono}\n";
$body .= "N° de sucursales:    {$sucursales}\n";
$body .= "N° de empleados:     {$empleados}\n\n";
$body .= str_repeat('─', 50) . "\n";
$body .= "Fecha de envío:    {$fecha}\n";
$body .= "IP de origen:      " . ($_SERVER['REMOTE_ADDR'] ?? '—') . "\n";
$body .= "\nMensaje generado automáticamente por atmosSPA.cl\n";

$headers  = "From: ATMOS SPA Web <no-reply@atmosspa.cl>\r\n";
$headers .= "Reply-To: {$email}\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

/* ── Envío ── */
$sent = @mail($to, $subject, $body, $headers);

if ($sent) {
    echo json_encode([
        'success' => true,
        'message' => '¡Solicitud enviada! Te contactaremos pronto.'
    ]);
} else {
    // Log de respaldo (solo si se puede escribir)
    $logFile = __DIR__ . '/logs/leads.log';
    if (is_writable(dirname($logFile))) {
        file_put_contents($logFile, "[{$fecha}] ERROR ENVÍO | {$nombre} | {$empresa} | {$email}\n", FILE_APPEND | LOCK_EX);
    }
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'No se pudo enviar el correo. Contáctanos directamente por WhatsApp o email.'
    ]);
}
