<?php
// payment-processing.php

// Database configuration
$servername = "localhost"; // Update this to your database server
$username = "your_username"; // Update this to your database username
$password = "your_password"; // Update this to your database password
$dbname = "your_database"; // Update this to your database name

// Check if the form has been submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Retrieve form data
    $cardholderName = $_POST["Owner"];
    $cardNumber = $_POST["Number"];
    $cvv = $_POST["cvv"];
    $month = $_POST["month"];
    $year = $_POST["year"];

    // Validate form data
    $errors = [];
    if (empty($cardholderName)) {
        $errors[] = "Cardholder Name is required.";
    }
    if (empty($cardNumber) || !preg_match("/^[0-9]{13,19}$/", $cardNumber)) {
        $errors[] = "Card Number must be 13 to 19 digits.";
    }
    if (empty($cvv) || !preg_match("/^[0-9]{3,4}$/", $cvv)) {
        $errors[] = "CVV must be 3 or 4 digits.";
    }
    if (empty($month) || empty($year)) {
        $errors[] = "Expiration Date is required.";
    }

    // If there are errors, display them
    if (!empty($errors)) {
        foreach ($errors as $error) {
            echo "<p style='color: red;'>$error</p>";
        }
    } else {
        // Connect to the database
        $conn = new mysqli($servername, $username, $password, $dbname);

        // Check connection
        if ($conn->connect_error) {
            die("Connection failed: " . $conn->connect_error);
        }

        // Prepare and execute the SQL statement to insert payment data
        $sql = $conn->prepare("INSERT INTO payments (cardholder_name, card_number, cvv, expiry_month, expiry_year) VALUES (?, ?, ?, ?, ?)"); // Adjust table and column names
        $sql->bind_param("ssiii", $cardholderName, $cardNumber, $cvv, $month, $year); // Bind data accordingly

        if ($sql->execute()) {
            echo "<p>Payment successful! Thank you for your purchase.</p>";
        } else {
            echo "<p style='color: red;'>Error saving payment data.</p>";
        }

        // Close statement and connection
        $sql->close();
        $conn->close();
    }
}
?>