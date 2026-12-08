<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'message' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
  $data = $_POST;
}

$cleanLine = function ($val) {
  return trim(str_replace(["\r", "\n"], ' ', (string)$val));
};

$position = $cleanLine($data['position'] ?? 'General Application');
$name = $cleanLine($data['name'] ?? '');
$phone = $cleanLine($data['phone'] ?? '');
$email = $cleanLine($data['email'] ?? '');
$qualification = $cleanLine($data['qualification'] ?? '');
$experience = $cleanLine($data['experience'] ?? '');
$resumeLink = $cleanLine($data['resumeLink'] ?? '');
$message = trim((string)($data['message'] ?? ''));

if ($name === '' || $phone === '' || $email === '' || $qualification === '') {
  http_response_code(400);
  echo json_encode(['success' => false, 'message' => 'Please fill in Name, Phone Number, Email, and Qualification.']);
  exit;
}

$esc = function ($val) {
  return htmlspecialchars((string)$val, ENT_QUOTES | ENT_HTML5, 'UTF-8');
};

$rows = [
  'Position' => $position,
  'Name' => $name,
  'Phone' => $phone,
  'Email' => $email,
  'Qualification' => $qualification,
  'Experience' => $experience !== '' ? $experience : 'Not provided',
  'Resume Link' => $resumeLink !== '' ? $resumeLink : 'Not provided',
  'Message' => $message !== '' ? $message : 'No additional message provided.'
];

$rowsHtml = '';
foreach ($rows as $field => $val) {
  $safeField = $esc($field);
  $safeVal = nl2br($esc($val));
  $rowsHtml .= "
    <tr>
      <td style=\"width: 26%; padding: 14px 16px; border: 1px solid #e5e7eb; font-family: Arial, Helvetica, sans-serif; font-size: 14px; font-weight: 700; color: #111827; vertical-align: middle; background: #ffffff;\">{$safeField}</td>
      <td style=\"width: 74%; padding: 10px 14px; border: 1px solid #e5e7eb; background: #ffffff;\">
        <div style=\"background: #f3f4f6; border-radius: 6px; padding: 12px 14px; font-family: 'Courier New', Courier, monospace; font-size: 13.5px; color: #1f2937; line-height: 1.5; word-break: break-word;\">{$safeVal}</div>
      </td>
    </tr>";
}

$submittedAt = $esc(date('Y-m-d H:i:s T'));

$body = "<!DOCTYPE html>
<html>
<head><meta charset=\"UTF-8\"></head>
<body style=\"margin: 0; padding: 24px; background: #ffffff; font-family: Arial, Helvetica, sans-serif; color: #111827;\">
  <div style=\"max-width: 720px; margin: 0 auto;\">
    <p style=\"margin: 0 0 16px; font-size: 14px; color: #374151;\">New Career Application received from Hindusthan Hospital website:</p>
    <table cellpadding=\"0\" cellspacing=\"0\" style=\"width: 100%; border-collapse: collapse; border: 1px solid #e5e7eb;\">
      <thead>
        <tr>
          <th align=\"left\" style=\"padding: 14px 16px; background: #B61B1F; color: #ffffff; font-size: 14px; font-weight: 700; border: 1px solid #B61B1F;\">Field</th>
          <th align=\"left\" style=\"padding: 14px 16px; background: #B61B1F; color: #ffffff; font-size: 14px; font-weight: 700; border: 1px solid #B61B1F;\">Value</th>
        </tr>
      </thead>
      <tbody>
        {$rowsHtml}
      </tbody>
    </table>
    <p style=\"margin: 16px 0 0; font-size: 12px; color: #6b7280;\">Submitted from Hindusthan Hospital Careers Page on {$submittedAt}</p>
  </div>
</body>
</html>";

$to = 'hindusthanreception@gmail.com';
$subject = "New Career Application - {$name} ({$position})";

$headers = [
  'MIME-Version: 1.0',
  'Content-Type: text/html; charset=UTF-8',
  'From: Hindusthan Hospital <no-reply@hindusthanhospital.com>'
];

if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) {
  $headers[] = "Reply-To: {$email}";
}

$headerString = implode("\r\n", $headers);
$sent = @mail($to, $subject, $body, $headerString, '-f no-reply@hindusthanhospital.com');

if (!$sent) {
  $sent = @mail($to, $subject, $body, $headerString);
}

if ($sent) {
  echo json_encode([
    'success' => true,
    'message' => 'Application submitted successfully! Our HR team will review your profile and contact you shortly.'
  ]);
} else {
  http_response_code(500);
  echo json_encode([
    'success' => false,
    'message' => 'Mail server could not deliver right now. Please email hindusthanreception@gmail.com directly.'
  ]);
}
