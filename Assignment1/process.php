<?php
// Set headers for JSON response
header('Content-Type: application/json');

// Check if form is submitted
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    
    // Sanitize and validate input data
    $fullName = htmlspecialchars(trim($_POST['fullName']));
    $email = filter_var(trim($_POST['email']), FILTER_SANITIZE_EMAIL);
    $phone = htmlspecialchars(trim($_POST['phone']));
    $dob = htmlspecialchars(trim($_POST['dob']));
    $gender = htmlspecialchars(trim($_POST['gender']));
    $course = htmlspecialchars(trim($_POST['course']));
    $address = htmlspecialchars(trim($_POST['address']));
    
    // Server-side validation
    $errors = array();
    
    // Validate name
    if (strlen($fullName) < 3) {
        $errors[] = "Name must be at least 3 characters";
    }
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Invalid email address";
    }
    
    // Validate phone
    if (!preg_match('/^[0-9]{10}$/', $phone)) {
        $errors[] = "Phone number must be 10 digits";
    }
    
    // Validate date of birth
    $dobDate = new DateTime($dob);
    $today = new DateTime();
    $age = $today->diff($dobDate)->y;
    
    if ($age < 15 || $age > 100) {
        $errors[] = "Age must be between 15 and 100 years";
    }
    
    // Validate gender
    if (!in_array($gender, ['Male', 'Female', 'Other'])) {
        $errors[] = "Invalid gender selection";
    }
    
    // Validate course
    $validCourses = ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical', 'Civil'];
    if (!in_array($course, $validCourses)) {
        $errors[] = "Invalid course selection";
    }
    
    // Validate address
    if (strlen($address) < 10) {
        $errors[] = "Address must be at least 10 characters";
    }
    
    // If there are errors, return them
    if (!empty($errors)) {
        echo json_encode(array(
            'success' => false,
            'errors' => $errors
        ));
        exit;
    }
    
    // If validation passes, prepare response data
    $responseData = array(
        'success' => true,
        'fullName' => $fullName,
        'email' => $email,
        'phone' => $phone,
        'dob' => $dob,
        'gender' => $gender,
        'course' => $course,
        'address' => $address,
        'submittedAt' => date('Y-m-d H:i:s')
    );
    
    // You can also save to database here if needed
    // Example: saveToDatabase($responseData);
    
    // Return JSON response
    echo json_encode($responseData);
    
} else {
    // If accessed directly without POST
    echo json_encode(array(
        'success' => false,
        'message' => 'Invalid request method'
    ));
}

// Optional: Function to save data to database
function saveToDatabase($data) {
    // Database connection details
    // $host = 'localhost';
    // $dbname = 'registration_db';
    // $username = 'root';
    // $password = '';
    
    // try {
    //     $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    //     $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    //     
    //     $sql = "INSERT INTO registrations (full_name, email, phone, dob, gender, course, address, created_at) 
    //             VALUES (:fullName, :email, :phone, :dob, :gender, :course, :address, :submittedAt)";
    //     
    //     $stmt = $pdo->prepare($sql);
    //     $stmt->execute($data);
    //     
    //     return true;
    // } catch(PDOException $e) {
    //     return false;
    // }
}
?>