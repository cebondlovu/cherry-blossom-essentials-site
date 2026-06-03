<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

$host = 'localhost';
$db = 'gatjnqcz_cherryblossom_prod';
$user = 'gatjnqcz_ai';
$pass = 'MICKEY32swagg19@';

$conn = new mysqli($host, $user, $pass, $db);

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed"]);
    exit();
}

$sql = "SELECT id, title, category, price, scent_notes as scentNotes, description, tag, image FROM products";
$result = $conn->query($sql);

$products = [];
if ($result) {
    while ($row = $result->fetch_assoc()) {
        // Cast price to float for proper JSON formatting
        $row['price'] = (float)$row['price'];
        $row['id'] = (int)$row['id'];
        $products[] = $row;
    }
    echo json_encode($products);
} else {
    http_response_code(500);
    echo json_encode(["error" => "Query failed: " . $conn->error]);
}

$conn->close();
?>
