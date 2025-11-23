<?php
// Start the session
session_start();

// Database connection
$host = "localhost";  // Use your host
$user = "root";       // Your DB username
$password = "";       // Your DB password
$dbname = "logbook";  // Your database name

$conn = new mysqli($host, $user, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check if form submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $pass = $_POST['password'];

    // SQL to check user
    $sql = "SELECT * FROM users WHERE username='$name' AND email='$email' AND password='$pass'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        // Login success
        $_SESSION['username'] = $name;
        echo "<script>alert('Login Successful'); window.location.href='dashboard.php';</script>";
    } else {
        // Login fail
        echo "<script>alert('Invalid credentials'); window.location.href='login.html';</script>";
    }
}

$conn->close();
?>