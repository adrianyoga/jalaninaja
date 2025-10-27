<?php
/**
 * Script PHP untuk menangani pengiriman email dari form kontak
 * Website: PT JalaninAja Infrastructure
 */

// Set header untuk JSON response
header('Content-Type: application/json');

// Cek apakah request method adalah POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Method tidak diizinkan. Gunakan POST.'
    ]);
    exit;
}

// Fungsi untuk membersihkan input
function cleanInput($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Fungsi untuk validasi email
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Fungsi untuk validasi nomor telepon
function validatePhone($phone) {
    // Hapus spasi dan tanda hubung
    $phone = preg_replace('/[\s\-]/', '', $phone);
    // Cek apakah nomor telepon hanya berisi angka dan panjangnya 10-13 digit
    return preg_match('/^[0-9]{10,13}$/', $phone);
}

// Ambil data dari form
$name = isset($_POST['name']) ? cleanInput($_POST['name']) : '';
$email = isset($_POST['email']) ? cleanInput($_POST['email']) : '';
$phone = isset($_POST['phone']) ? cleanInput($_POST['phone']) : '';
$message = isset($_POST['message']) ? cleanInput($_POST['message']) : '';

// Array untuk menyimpan error
$errors = [];

// Validasi input
if (empty($name)) {
    $errors[] = 'Nama lengkap wajib diisi';
}

if (empty($email)) {
    $errors[] = 'Email wajib diisi';
} elseif (!validateEmail($email)) {
    $errors[] = 'Format email tidak valid';
}

if (empty($phone)) {
    $errors[] = 'Nomor telepon wajib diisi';
} elseif (!validatePhone($phone)) {
    $errors[] = 'Format nomor telepon tidak valid';
}

if (empty($message)) {
    $errors[] = 'Pesan wajib diisi';
} elseif (strlen($message) < 10) {
    $errors[] = 'Pesan minimal 10 karakter';
}

// Jika ada error, kirim response error
if (!empty($errors)) {
    echo json_encode([
        'success' => false,
        'message' => implode(', ', $errors)
    ]);
    exit;
}

// ===========================
// KONFIGURASI EMAIL
// ===========================

// Email tujuan (ganti dengan email perusahaan Anda)
$to = 'admin@jalaninaja.co.id';

// Subject email
$subject = 'Pesan Baru dari Website JalaninAja - ' . $name;

// Buat isi email dalam format HTML
$emailBody = "
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f9f9f9;
        }
        .header {
            background-color: #FBB90D;
            color: #111827;
            padding: 20px;
            text-align: center;
            border-radius: 8px 8px 0 0;
        }
        .content {
            background-color: #ffffff;
            padding: 30px;
            border-radius: 0 0 8px 8px;
        }
        .field {
            margin-bottom: 20px;
        }
        .field label {
            font-weight: bold;
            color: #111827;
            display: block;
            margin-bottom: 5px;
        }
        .field p {
            margin: 0;
            padding: 10px;
            background-color: #f3f4f6;
            border-radius: 4px;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #6B7280;
            font-size: 12px;
        }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h2>Pesan Baru dari Website JalaninAja</h2>
        </div>
        <div class='content'>
            <p>Anda menerima pesan baru dari form kontak website:</p>

            <div class='field'>
                <label>Nama Lengkap:</label>
                <p>" . $name . "</p>
            </div>

            <div class='field'>
                <label>Email:</label>
                <p>" . $email . "</p>
            </div>

            <div class='field'>
                <label>Nomor Telepon:</label>
                <p>" . $phone . "</p>
            </div>

            <div class='field'>
                <label>Pesan:</label>
                <p>" . nl2br($message) . "</p>
            </div>

            <div class='footer'>
                <p>Email ini dikirim secara otomatis dari website PT JalaninAja Infrastructure</p>
                <p>Waktu: " . date('d/m/Y H:i:s') . "</p>
            </div>
        </div>
    </div>
</body>
</html>
";

// Headers untuk email HTML
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= "From: Website JalaninAja <noreply@jalaninaja.co.id>" . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";

// ===========================
// KIRIM EMAIL
// ===========================

// Coba kirim email
$mailSent = mail($to, $subject, $emailBody, $headers);

if ($mailSent) {
    // Jika berhasil, simpan juga ke database (opsional)
    // saveToDatabase($name, $email, $phone, $message);

    // Kirim email konfirmasi ke pengirim (opsional)
    sendConfirmationEmail($email, $name);

    echo json_encode([
        'success' => true,
        'message' => 'Terima kasih! Pesan Anda telah berhasil dikirim. Tim kami akan segera menghubungi Anda.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi atau hubungi kami langsung.'
    ]);
}

// ===========================
// FUNGSI TAMBAHAN
// ===========================

/**
 * Fungsi untuk mengirim email konfirmasi ke pengirim
 */
function sendConfirmationEmail($recipientEmail, $recipientName) {
    $subject = 'Terima Kasih - PT JalaninAja Infrastructure';

    $body = "
    <!DOCTYPE html>
    <html>
    <head>
        <style>
            body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
            }
            .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
            }
            .header {
                background-color: #FBB90D;
                color: #111827;
                padding: 30px;
                text-align: center;
                border-radius: 8px 8px 0 0;
            }
            .content {
                background-color: #ffffff;
                padding: 30px;
                border: 1px solid #e5e7eb;
                border-top: none;
                border-radius: 0 0 8px 8px;
            }
            .button {
                display: inline-block;
                background-color: #FBB90D;
                color: #111827;
                padding: 12px 30px;
                text-decoration: none;
                border-radius: 6px;
                margin: 20px 0;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class='container'>
            <div class='header'>
                <h1>JalaninAja Infrastructure</h1>
            </div>
            <div class='content'>
                <h2>Halo, " . $recipientName . "!</h2>
                <p>Terima kasih telah menghubungi PT JalaninAja Infrastructure.</p>
                <p>Kami telah menerima pesan Anda dan tim kami akan segera menghubungi Anda dalam 1x24 jam.</p>
                <p>Jika Anda memiliki pertanyaan mendesak, silakan hubungi kami langsung:</p>
                <ul>
                    <li>Telepon: +62 812-3456-7890</li>
                    <li>Email: admin@jalaninaja.co.id</li>
                </ul>
                <p><strong>Percayakan Infrastruktur Jalan kepada Ahlinya — JalaninAja!</strong></p>
                <p>Salam hangat,<br>Tim JalaninAja Infrastructure</p>
            </div>
        </div>
    </body>
    </html>
    ";

    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
    $headers .= "From: PT JalaninAja Infrastructure <noreply@jalaninaja.co.id>" . "\r\n";

    mail($recipientEmail, $subject, $body, $headers);
}

/**
 * Fungsi untuk menyimpan ke database (opsional)
 * Aktifkan jika Anda ingin menyimpan pesan ke database
 */
function saveToDatabase($name, $email, $phone, $message) {
    // Contoh koneksi database
    // $conn = new mysqli('localhost', 'username', 'password', 'database');

    // if ($conn->connect_error) {
    //     return false;
    // }

    // $stmt = $conn->prepare("INSERT INTO contact_messages (name, email, phone, message, created_at) VALUES (?, ?, ?, ?, NOW())");
    // $stmt->bind_param("ssss", $name, $email, $phone, $message);
    // $result = $stmt->execute();

    // $stmt->close();
    // $conn->close();

    // return $result;

    return true;
}

/**
 * Fungsi untuk log pesan ke file (opsional)
 * Berguna untuk debugging atau backup
 */
function logMessage($name, $email, $phone, $message) {
    $logFile = 'contact_logs.txt';
    $logEntry = "[" . date('Y-m-d H:i:s') . "] ";
    $logEntry .= "Name: $name | Email: $email | Phone: $phone | Message: $message\n";

    file_put_contents($logFile, $logEntry, FILE_APPEND);
}

// Uncomment untuk mengaktifkan logging
// logMessage($name, $email, $phone, $message);
?>
