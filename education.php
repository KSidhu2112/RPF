<?php
// DB config
$host = "localhost";
$user = "root";
$password = "";
$database = "mydata";

// Connect
$conn = new mysqli($host, $user, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Get POST data
$bookTitle = $_POST['bookTitle'];
$bookType = $_POST['bookType'];
$bookMaterials = $_POST['bookMaterials'];
$name = $_POST['name'];
$email = $_POST['email'];
$phone = $_POST['phone'];

// Prepare SQL
$stmt = $conn->prepare("INSERT INTO education (book_title, book_type, book_materials, name, email, phone) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->bind_param("ssssss", $bookTitle, $bookType, $bookMaterials, $name, $email, $phone);

// Execute
if ($stmt->execute()) {
    echo "<div class='message success'>Thank you! Your donation has been recorded.</div>";
} else {
    echo "<div class='message error'>Error: " . $stmt->error . "</div>";
}

// Close
$stmt->close();
$conn->close();
?>
