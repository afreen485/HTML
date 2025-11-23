<?php
// catalogue.php

// Database configuration
$servername = "localhost"; // Change to your database server
$username = "your_username"; // Change to your database username
$password = "your_password"; // Change to your database password
$dbname = "your_database"; // Change to your database name

// Check if the request is an AJAX request
if (!empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) == 'xmlhttprequest') {
    // Retrieve product data from the AJAX request
    $productData = json_decode(file_get_contents("php://input"), true);

    // Connect to the database
    $conn = new mysqli($servername, $username, $password, $dbname);

    // Check connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Prepare and execute the SQL statement to insert product data
    $sql = $conn->prepare("INSERT INTO products (name, price, description) VALUES (?, ?, ?)"); // Adjust table and column names
    $sql->bind_param("sds", $productData['name'], $productData['price'], $productData['description']); // Adjust column types and data accordingly

    if ($sql->execute()) {
        echo json_encode(["status" => "success", "message" => "Product data saved successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error saving product data"]);
    }

    // Close statement and connection
    $sql->close();
    $conn->close();
}
?>