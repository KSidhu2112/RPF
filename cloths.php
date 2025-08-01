<?php
$host = "localhost";
$user = "root";
$password = "";
$database = "mydata";

$conn = new mysqli($host, $user, $password, $database);

if ($conn->connect_error) {
    die("<div class='message error'>Connection failed: " . $conn->connect_error . "</div>");
}

$cloths_quantity = $_POST['cloths_quantity'];
$cloths_type = $_POST['cloths_type'];
$cloths_items = $_POST['cloths_items'];
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];

$stmt = $conn->prepare("INSERT INTO cloths (cloths_quantity, cloths_type, cloths_items, name, email, phone) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $cloths_quantity, $cloths_type, $cloths_items, $name, $email, $phone);

if ($stmt->execute()) {
    echo "<div class='message success'>Thank you, $name! Your donation has been submitted successfully.</div>";
} else {
    echo "<div class='message error'>Error: " . $stmt->error . "</div>";
}

$stmt->close();
$conn->close();
?>
