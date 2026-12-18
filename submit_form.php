<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

$connection = new mysqli(
    'localhost', 
    'root', 
    '', 
    'techbestie'
);

if ($connection->connect_error) {
    die("Connection failed: " . $connection->connect_error);
}

$first_name = $_POST['first_name'];
$last_name = $_POST['last_name'];
$phone_number = $_POST['phone_number'];
$email = $_POST['email'];
$service = $_POST['service'];
$budget = $_POST['budget'];
$description = $_POST['description'];

$sql = "INSERT INTO main_table
        (first_name, last_name, phone_number, email, service, budget, description) 
        VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $connection->prepare($sql);
$stmt->bind_param(
    "sssssss",
    $first_name, 
    $last_name, 
    $phone_number, 
    $email, 
    $service, 
    $budget, 
    $description
);

if ($stmt->execute()) {
    header("Location: techbestie_main.html?success=1");
    exit();
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$connection->close();
?> 