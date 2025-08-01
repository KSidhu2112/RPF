<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "mydata";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$food_quantity = $_POST['foodQuantity'];
$items = $_POST['items'];
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];
$food_type = isset($_POST['foodType']) ? implode(", ", $_POST['foodType']) : "";

$sql = "INSERT INTO foods (food_quantity, food_type, items, name, email, phone)
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param("ssssss", $food_quantity, $food_type, $items, $name, $email, $phone);

if ($stmt->execute()) {
    echo "Thank you for your donation, " . htmlspecialchars($name) . "!";
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
