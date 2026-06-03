<?php
// Database Configuration
$host = 'localhost';
$db = 'gatjnqcz_cherryblossom_prod';
$user = 'gatjnqcz_ai';
$pass = 'MICKEY32swagg19@';

// Connect to Database
$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    // If DB fails, fallback gracefully to email-only by bypassing
    error_log("Database connection failed: " . $conn->connect_error);
} else {
    // Extract variables matching the form fields from index.html
    $formId = '1555218003';
    $formData = isset($_POST['form_' . $formId]) ? $_POST['form_' . $formId] : [];
    
    $company = isset($formData['ed-f-1555218006']) ? trim($formData['ed-f-1555218006']) : '';
    $name    = isset($formData['ed-f-1555218009']) ? trim($formData['ed-f-1555218009']) : '';
    $phone   = isset($formData['ed-f-1555218012']) ? trim($formData['ed-f-1555218012']) : '';
    $email   = isset($formData['ed-f-1555218015']) ? trim($formData['ed-f-1555218015']) : '';
    $message = isset($formData['ed-f-1555218018']) ? trim($formData['ed-f-1555218018']) : '';
    
    // Save to inquiries table
    if (!empty($name) && !empty($email) && !empty($message)) {
        $stmt = $conn->prepare("INSERT INTO inquiries (name, email, phone, company, message) VALUES (?, ?, ?, ?, ?)");
        if ($stmt) {
            $stmt->bind_param("sssss", $name, $email, $phone, $company, $message);
            $stmt->execute();
            $stmt->close();
        }
    }
    $conn->close();
}

// Forward POST request to the original api.php so emails still trigger
$protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? "https://" : "http://";
$hostHeader = $_SERVER['HTTP_HOST'];
$apiUrl = $protocol . $hostHeader . '/api.php/form_container/submit';

$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $apiUrl);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($_POST));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 15);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Bypass local cert checks if proxying

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// Return response from the email trigger
http_response_code($httpCode ? $httpCode : 200);
echo $response ? $response : json_encode(["success" => true]);
?>
