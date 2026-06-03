<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, X-Admin-API-Key");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Authentication check
$apiKey = isset($_SERVER['HTTP_X_ADMIN_API_KEY']) ? $_SERVER['HTTP_X_ADMIN_API_KEY'] : '';
$expectedKey = 'MICKEY32swagg19@';

if ($apiKey !== $expectedKey) {
    http_response_code(401);
    echo json_encode(["error" => "Unauthorized - Invalid API Key"]);
    exit();
}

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

$action = isset($_GET['action']) ? $_GET['action'] : '';

// Helper function to extract JSON request body
function getJsonInput() {
    $raw = file_get_contents('php://input');
    return json_decode($raw, true);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if ($action === 'inquiries') {
        $sql = "SELECT id, name, email, phone, company, message, created_at as createdAt FROM inquiries ORDER BY created_at DESC";
        $result = $conn->query($sql);
        $inquiries = [];
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $row['id'] = (int)$row['id'];
                $inquiries[] = $row;
            }
            echo json_encode($inquiries);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Query failed: " . $conn->error]);
        }
    } elseif ($action === 'products') {
        $sql = "SELECT id, title, category, price, scent_notes as scentNotes, description, tag, image FROM products ORDER BY id DESC";
        $result = $conn->query($sql);
        $products = [];
        if ($result) {
            while ($row = $result->fetch_assoc()) {
                $row['price'] = (float)$row['price'];
                $row['id'] = (int)$row['id'];
                $products[] = $row;
            }
            echo json_encode($products);
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Query failed: " . $conn->error]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Invalid GET action"]);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = getJsonInput();
    if (!$data) {
        $data = $_POST;
    }

    if ($action === 'create_product') {
        $title = isset($data['title']) ? $data['title'] : '';
        $category = isset($data['category']) ? $data['category'] : '';
        $price = isset($data['price']) ? (float)$data['price'] : 0.0;
        $scent_notes = isset($data['scentNotes']) ? $data['scentNotes'] : (isset($data['scent_notes']) ? $data['scent_notes'] : '');
        $description = isset($data['description']) ? $data['description'] : '';
        $tag = isset($data['tag']) ? $data['tag'] : '';
        $image = isset($data['image']) ? $data['image'] : '';

        if (empty($title) || empty($category)) {
            http_response_code(400);
            echo json_encode(["error" => "Title and category are required"]);
            exit();
        }

        $stmt = $conn->prepare("INSERT INTO products (title, category, price, scent_notes, description, tag, image) VALUES (?, ?, ?, ?, ?, ?, ?)");
        if ($stmt) {
            $stmt->bind_param("ssdssss", $title, $category, $price, $scent_notes, $description, $tag, $image);
            if ($stmt->execute()) {
                echo json_encode(["success" => true, "id" => $stmt->insert_id]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Execute failed: " . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Prepare failed: " . $conn->error]);
        }
    } elseif ($action === 'update_product') {
        $id = isset($data['id']) ? (int)$data['id'] : 0;
        $title = isset($data['title']) ? $data['title'] : '';
        $category = isset($data['category']) ? $data['category'] : '';
        $price = isset($data['price']) ? (float)$data['price'] : 0.0;
        $scent_notes = isset($data['scentNotes']) ? $data['scentNotes'] : (isset($data['scent_notes']) ? $data['scent_notes'] : '');
        $description = isset($data['description']) ? $data['description'] : '';
        $tag = isset($data['tag']) ? $data['tag'] : '';
        $image = isset($data['image']) ? $data['image'] : '';

        if ($id <= 0 || empty($title) || empty($category)) {
            http_response_code(400);
            echo json_encode(["error" => "ID, title and category are required for update"]);
            exit();
        }

        $stmt = $conn->prepare("UPDATE products SET title = ?, category = ?, price = ?, scent_notes = ?, description = ?, tag = ?, image = ? WHERE id = ?");
        if ($stmt) {
            $stmt->bind_param("ssdssssi", $title, $category, $price, $scent_notes, $description, $tag, $image, $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Execute failed: " . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Prepare failed: " . $conn->error]);
        }
    } elseif ($action === 'delete_product') {
        $id = isset($data['id']) ? (int)$data['id'] : 0;
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(["error" => "Valid ID is required for deletion"]);
            exit();
        }

        $stmt = $conn->prepare("DELETE FROM products WHERE id = ?");
        if ($stmt) {
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Execute failed: " . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Prepare failed: " . $conn->error]);
        }
    } elseif ($action === 'delete_inquiry') {
        $id = isset($data['id']) ? (int)$data['id'] : 0;
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(["error" => "Valid ID is required for deletion"]);
            exit();
        }

        $stmt = $conn->prepare("DELETE FROM inquiries WHERE id = ?");
        if ($stmt) {
            $stmt->bind_param("i", $id);
            if ($stmt->execute()) {
                echo json_encode(["success" => true]);
            } else {
                http_response_code(500);
                echo json_encode(["error" => "Execute failed: " . $stmt->error]);
            }
            $stmt->close();
        } else {
            http_response_code(500);
            echo json_encode(["error" => "Prepare failed: " . $conn->error]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Invalid POST action"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
}

$conn->close();
?>
