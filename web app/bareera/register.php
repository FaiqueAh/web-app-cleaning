
<?php include 'db_connect.php'; ?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cleaner Registration</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div class="phone-container">
        <header>
            <div class="top-bar">
                <div class="logo">
                    <h1 onclick="window.location.href='index.html'" style="cursor: pointer;">
                        <i class="fas fa-arrow-left"></i> Join Bareera
                    </h1>
                </div>
            </div>
        </header>

        <main id="app-content">
            <div class="promo-banner" style="background: linear-gradient(45deg, #2c3e50, #4ca1af);">
                <div class="promo-text">
                    <h2>Earn Money</h2>
                    <p>Register as a Professional</p>
                </div>
                <div class="promo-icon"><i class="fas fa-briefcase"></i></div>
            </div>

            <div class="form-container" style="background: white; padding: 20px; border-radius: 20px; margin-top: 20px;">
                
                <?php
                if ($_SERVER["REQUEST_METHOD"] == "POST") {
                    $name = $_POST['name'];
                    $cnic = $_POST['cnic'];
                    $phone = $_POST['phone'];
                    $cat = $_POST['category'];

                    $sql = "INSERT INTO cleaner_applications (full_name, cnic, phone, category)
                            VALUES ('$name', '$cnic', '$phone', '$cat')";

                    if ($conn->query($sql) === TRUE) {
                        echo "<div style='color: green; text-align: center; margin-bottom: 10px;'><b>Success! Application Sent.</b></div>";
                    } else {
                        echo "Error: " . $sql . "<br>" . $conn->error;
                    }
                }
                ?>

                <form method="POST" action="register.php">
                    <h3>Personal Details</h3>
                    
                    <div class="input-group">
                        <label>Full Name</label>
                        <input type="text" name="name" placeholder="John Doe" required>
                    </div>
                    <div class="input-group">
                        <label>CNIC Number</label>
                        <input type="text" name="cnic" placeholder="00000-0000000-0" required>
                    </div>
                    <div class="input-group">
                        <label>Mobile Number</label>
                        <input type="text" name="phone" placeholder="+92 300 1234567" required>
                    </div>

                    <h3>Service Skills</h3>
                    <div class="input-group">
                        <label>Select Category</label>
                        <select name="category" style="width: 100%; padding: 12px; border: 1px solid #eee; border-radius: 10px; background: white;">
                            <option value="Home Cleaning">Home Cleaning</option>
                            <option value="Office Cleaning">Office Cleaning</option>
                            <option value="Deep Cleaning">Deep Cleaning</option>
                            <option value="Laundry Service">Laundry Service</option>
                        </select>
                    </div>

                    <button type="submit" class="main-btn">Submit Application</button>
                </form>
            </div>
        </main>
    </div>
</body>
</html>