<?php
// user-registration.php

// Database configuration
$servername = "localhost"; // Update this to your database server
$dbUsername = "your_username"; // Update this to your database username
$dbPassword = "your_password"; // Update this to your database password
$dbName = "users_db"; // Update this to your database name

// Check if the form has been submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['name'];
    $password = $_POST['password'];
    $confirmPassword = $_POST['confirm_password'];

    // Basic validation
    $errors = [];
    if (empty($username)) {
        $errors[] = "Username is required.";
    }
    if (empty($password)) {
        $errors[] = "Password is required.";
    }
    if (empty($confirmPassword)) {
        $errors[] = "Confirm Password is required.";
    }
    if ($password !== $confirmPassword) {
        $errors[] = "Passwords do not match.";
    }

    // If validation fails, display errors
    if (!empty($errors)) {
        foreach ($errors as $error) {
            echo "<p style='color: red;'>$error</p>";
        }
        exit;
    }

    // Hashing the password for security
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Connect to the database
    $conn = new mysqli($servername, $dbUsername, $dbPassword, $dbName);

    // Check database connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Insert user details into the database
    $sql = $conn->prepare("INSERT INTO users (username, password) VALUES (?, ?)");
    $sql->bind_param("ss", $username, $hashedPassword);

    if ($sql->execute()) {
        echo "<p style='color: green;'>Password successfully set!</p>";
    } else {
        echo "<p style='color: red;'>Error: " . $sql->error . "</p>";
    }

    // Close the database connection
    $sql->close();
    $conn->close();
}
?>