<?php
// registration.php

// Database configuration
$servername = "localhost"; // Update this to your database server
$username = "your_username"; // Update this to your database username
$password = "your_password"; // Update this to your database password
$dbname = "your_database"; // Update this to your database name

// Check if the form has been submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $firstName = $_POST['name'];
    $lastName = $_POST['last_name'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $gender = $_POST['gender'];
    $qualification = $_POST['Highest_Qualification'];
    $skills = isset($_POST['skills']) ? implode(", ", $_POST['skills']) : ""; // Combine skills
    $address = $_POST['Description'];

    // Validate required fields
    $errors = [];
    if (empty($firstName)) { $errors[] = "First name is required."; }
    if (empty($lastName)) { $errors[] = "Last name is required."; }
    if (empty($email)) { $errors[] = "Email is required."; }
    if (empty($password)) { $errors[] = "Password is required."; }

    // If validation fails, display errors
    if (!empty($errors)) {
        foreach ($errors as $error) {
            echo "<p style='color: red;'>$error</p>";
        }
        exit;
    }

    // Hash the password for security
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    // Connect to the database
    $conn = new mysqli($servername, $username, $password, $dbname);

    // Check database connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }

    // Insert data into the database
    $sql = $conn->prepare("INSERT INTO registration_form (first_name, last_name, email, password, gender, qualification, skills, address) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    $sql->bind_param("ssssssss", $firstName, $lastName, $email, $hashedPassword, $gender, $qualification, $skills, $address);

    if ($sql->execute()) {
        echo "<p style='color: green;'>Registration successful!</p>";
    } else {
        echo "<p style='color: red;'>Error: " . $sql->error . "</p>";
    }

    // Close statement and connection
    $sql->close();
    $conn->close();
}
?>