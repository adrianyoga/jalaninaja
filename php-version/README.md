# Website Company Profile - PT JalaninAja Infrastructure

Website company profile profesional untuk perusahaan kontraktor bidang pembangunan dan perbaikan jalan.

## 📋 Deskripsi

Website ini dibuat dengan HTML, CSS, JavaScript, dan PHP murni yang mudah dipahami untuk web developer pemula. Website ini menampilkan profil perusahaan, layanan, portofolio proyek, dan form kontak.

## 🎨 Fitur

- ✅ Desain modern, bersih, dan profesional
- ✅ Tema warna: Kuning, Abu-abu, dan Hitam
- ✅ Responsive untuk semua ukuran layar (Mobile, Tablet, Desktop)
- ✅ Animasi smooth scroll dan efek hover
- ✅ Form kontak dengan validasi
- ✅ SEO-friendly
- ✅ Bahasa Indonesia formal

## 📁 Struktur File

```
php-version/
│
├── index.php                 # Halaman utama website
├── send_email.php            # Script PHP untuk mengirim email
├── README.md                 # Dokumentasi
│
├── assets/
│   ├── css/
│   │   └── style.css         # File CSS untuk styling
│   │
│   ├── js/
│   │   └── script.js         # File JavaScript untuk interaktivitas
│   │
│   └── images/               # Folder untuk menyimpan gambar lokal
```

## 🚀 Cara Instalasi

### 1. Persiapan

Pastikan Anda sudah menginstall:
- Web Server (Apache/Nginx)
- PHP versi 7.4 atau lebih baru
- (Opsional) MySQL untuk menyimpan data kontak

### 2. Upload File

1. Download semua file dalam folder `php-version`
2. Upload ke server hosting Anda atau letakkan di folder web server lokal:
   - XAMPP: `C:/xampp/htdocs/jalaninaja/`
   - WAMP: `C:/wamp64/www/jalaninaja/`
   - MAMP: `/Applications/MAMP/htdocs/jalaninaja/`

### 3. Konfigurasi Email

Buka file `send_email.php` dan ubah konfigurasi email:

```php
// Baris 73: Ganti dengan email perusahaan Anda
$to = 'admin@jalaninaja.co.id';
```

### 4. Akses Website

- Lokal: `http://localhost/jalaninaja/`
- Online: `http://namadomain.com/`

## ⚙️ Konfigurasi Lanjutan

### Mengaktifkan Fungsi Mail PHP

Untuk mengirim email, Anda perlu mengkonfigurasi fungsi mail() di PHP:

#### Untuk XAMPP (Windows):

1. Buka file `php.ini` (C:/xampp/php/php.ini)
2. Cari dan edit:
```ini
SMTP = smtp.gmail.com
smtp_port = 587
sendmail_from = email@anda.com
```

#### Untuk Server Linux:

Install dan konfigurasi sendmail atau postfix.

#### Alternatif: Menggunakan PHPMailer

Untuk hasil yang lebih baik, gunakan library PHPMailer:

```php
require 'vendor/autoload.php';
use PHPMailer\PHPMailer\PHPMailer;

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'smtp.gmail.com';
$mail->SMTPAuth = true;
$mail->Username = 'email@anda.com';
$mail->Password = 'password';
$mail->SMTPSecure = 'tls';
$mail->Port = 587;
```

## 📝 Cara Kustomisasi

### 1. Mengubah Warna

Edit file `assets/css/style.css`:

```css
/* Warna utama kuning */
#FBB90D -> Ganti dengan warna pilihan Anda

/* Warna abu-abu gelap */
#111827 -> Ganti dengan warna pilihan Anda
```

### 2. Mengubah Konten

Edit file `index.php`:

- **Logo & Nama**: Cari class `.logo` (baris ~30)
- **Hero Section**: Cari id `#home` (baris ~50)
- **Tentang Kami**: Cari id `#tentang` (baris ~120)
- **Layanan**: Cari id `#layanan` (baris ~220)
- **Portofolio**: Cari id `#portofolio` (baris ~320)
- **Kontak**: Cari id `#kontak` (baris ~450)

### 3. Mengganti Gambar

Ganti URL gambar dari Pexels dengan gambar Anda:

```html
<!-- Sebelum -->
<img src="https://images.pexels.com/photos/..." alt="...">

<!-- Sesudah -->
<img src="assets/images/nama-gambar.jpg" alt="...">
```

### 4. Menambahkan Proyek Portofolio

Copy-paste struktur `.portfolio-card` di file `index.php`:

```html
<div class="portfolio-card">
    <div class="portfolio-image">
        <img src="path/to/image.jpg" alt="Proyek Baru">
        <div class="portfolio-overlay"></div>
        <span class="project-type">Kategori Proyek</span>
    </div>
    <div class="portfolio-info">
        <h3>Nama Proyek</h3>
        <div class="project-details">
            <div class="detail-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>Lokasi</span>
            </div>
            <div class="detail-item">
                <i class="fas fa-calendar"></i>
                <span>Tahun 2024</span>
            </div>
        </div>
        <a href="#" class="project-link">
            <span>Lihat Detail</span>
            <i class="fas fa-chevron-right"></i>
        </a>
    </div>
</div>
```

## 🔧 Troubleshooting

### Email Tidak Terkirim

1. Cek konfigurasi SMTP di `php.ini`
2. Pastikan port 587 atau 25 tidak diblokir firewall
3. Gunakan PHPMailer sebagai alternatif
4. Cek spam folder email penerima

### Website Tidak Responsive

1. Pastikan viewport meta tag ada di `<head>`
2. Cek file CSS sudah ter-load dengan benar
3. Clear cache browser

### JavaScript Tidak Berfungsi

1. Buka Console browser (F12) untuk cek error
2. Pastikan jQuery atau library lain sudah ter-load
3. Cek path file JavaScript sudah benar

## 📱 Testing

### Browser Support

- ✅ Google Chrome (recommended)
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari
- ✅ Opera

### Device Testing

- ✅ Desktop (1920x1080 dan lebih)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)

## 🎯 SEO Optimization

Website sudah dilengkapi dengan:

- Meta tags (description, keywords, author)
- Semantic HTML5
- Alt text pada gambar
- Clean URL structure
- Fast loading time

### Tips SEO Tambahan:

1. Daftarkan ke Google Search Console
2. Buat sitemap.xml
3. Tambahkan Google Analytics
4. Optimasi kecepatan dengan CDN
5. Kompres gambar sebelum upload

## 📞 Support

Jika Anda membutuhkan bantuan atau kustomisasi lebih lanjut, silakan hubungi:

- Email: admin@jalaninaja.co.id
- Telepon: +62 812-3456-7890

## 📄 Lisensi

Website ini dibuat khusus untuk PT JalaninAja Infrastructure.

## 🔄 Update Log

### Version 1.0.0 (2024)
- ✅ Initial release
- ✅ Homepage dengan hero section
- ✅ Tentang Kami section
- ✅ Layanan section
- ✅ Portofolio section
- ✅ Kontak section dengan form
- ✅ Responsive design
- ✅ Animasi dan efek interaktif

## 💡 Tips untuk Developer Pemula

### Memahami Struktur HTML

- `<section>` = Pembagian konten utama
- `<div>` = Container untuk grouping elemen
- `<class>` = Untuk styling CSS
- `<id>` = Untuk target JavaScript dan anchor link

### Memahami CSS

- `.class` = Selector untuk class
- `#id` = Selector untuk id
- `@media` = Untuk responsive design
- `:hover` = Efek saat mouse di atas elemen

### Memahami JavaScript

- `querySelector` = Untuk select elemen HTML
- `addEventListener` = Untuk menambahkan event listener
- `classList.add/remove` = Untuk manipulasi class
- `fetch()` = Untuk AJAX request

### Memahami PHP

- `$_POST` = Data dari form method POST
- `$_GET` = Data dari URL parameter
- `mail()` = Fungsi untuk mengirim email
- `json_encode()` = Convert array ke JSON

## 🚀 Next Steps

Fitur yang bisa ditambahkan:

1. ✨ Admin panel untuk manage konten
2. 🗄️ Database untuk menyimpan pesan kontak
3. 🔐 Login system untuk admin
4. 📊 Dashboard statistik pengunjung
5. 🌐 Multi-bahasa (Indonesia & English)
6. 💬 Live chat support
7. 📸 Gallery dengan lightbox
8. 📰 Blog/News section
9. 🎥 Video showcase
10. 📱 Progressive Web App (PWA)

---

**Dibuat dengan ❤️ untuk PT JalaninAja Infrastructure**

*Percayakan Infrastruktur Jalan kepada Ahlinya — JalaninAja!*
