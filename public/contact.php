<?php
header('Content-Type: application/json; charset=utf-8');

// From/envelope MUST be the CBA domain (the sending host) so SPF passes.
// To is a placeholder for now — switch to the real CBA destination at go-live.
const MAIL_TO   = 'contact@ascendexp-solutions.com';   // PLACEHOLDER destination
const MAIL_FROM = 'contact@cba-construct.com';         // same domain as host (SPF)

function out($c, $p) { http_response_code($c); echo json_encode($p); exit; }
function ok() { out(200, ['ok' => true]); }
function fail($c, $m) { out($c, ['ok' => false, 'error' => $m]); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'Method not allowed');

$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) $d = $_POST;
$name    = trim($d['name'] ?? '');
$phone   = trim($d['phone'] ?? '');
$email   = trim($d['email'] ?? '');       // optional
$message = trim($d['message'] ?? '');
$company = trim($d['company'] ?? '');

if ($company !== '') ok();                 // honeypot → fake success, bots learn nothing
if ($name === '' || $phone === '' || $message === '') fail(422, 'Toate câmpurile sunt obligatorii.');
if (mb_strlen($name) > 120 || mb_strlen($phone) > 40 || mb_strlen($email) > 200 || mb_strlen($message) > 5000) fail(422, 'Conținut prea lung.');
// E-mail is optional, but if provided it must be valid.
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'Adresă de e-mail invalidă.');

$name  = str_replace(["\r", "\n"], '', $name);    // header-injection guard
$email = str_replace(["\r", "\n"], '', $email);
$phone = str_replace(["\r", "\n"], '', $phone);

$subject = '=?UTF-8?B?' . base64_encode('Solicitare nouă de pe site — ' . $name) . '?=';
$body  = "Nume: $name\n";
$body .= "Telefon: $phone\n";
$body .= "E-mail: " . ($email !== '' ? $email : '—') . "\n\n";
$body .= "Mesaj:\n$message\n";

$headers  = 'From: CBA Construct TM <' . MAIL_FROM . ">\r\n";
// Reply-To prefers a real e-mail when given; otherwise reply to the sending host.
$reply = $email !== '' ? $email : MAIL_FROM;
$headers .= 'Reply-To: ' . $name . ' <' . $reply . ">\r\n";
$headers .= "Content-Type: text/plain; charset=utf-8\r\n";

if (!mail(MAIL_TO, $subject, $body, $headers, '-f' . MAIL_FROM)) {
  error_log('CBA contact.php: mail() failed for ' . ($email !== '' ? $email : $phone));
  fail(502, 'Trimiterea a eșuat. Sună-ne la +40 779 276 044 sau scrie la cba.construct.tm@gmail.com.');
}
ok();
