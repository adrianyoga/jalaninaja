// ===========================
// NAVBAR FUNCTIONALITY
// ===========================

// Ambil elemen navbar
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Fungsi untuk menambahkan efek shadow saat scroll
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Fungsi untuk toggle menu mobile
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Tutup menu saat link diklik (untuk mobile)
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===========================
// SMOOTH SCROLLING
// ===========================

// Smooth scroll untuk semua link navigasi
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===========================
// SCROLL ANIMATION
// ===========================

// Fungsi untuk menambahkan animasi saat scroll
function revealOnScroll() {
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        // Jika section sudah terlihat di viewport
        if (sectionTop < windowHeight - 100) {
            section.classList.add('fade-in');
        }
    });
}

// Jalankan fungsi saat halaman di-scroll
window.addEventListener('scroll', revealOnScroll);

// Jalankan juga saat halaman pertama kali dimuat
window.addEventListener('load', revealOnScroll);

// ===========================
// FORM HANDLING
// ===========================

// Ambil elemen form
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Handle form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Ambil data form
        const formData = new FormData(contactForm);

        // Tampilkan loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<span>Mengirim...</span> <i class="fas fa-spinner fa-spin"></i>';
        submitButton.disabled = true;

        // Kirim data menggunakan fetch API
        fetch('send_email.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            // Reset button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;

            // Tampilkan pesan
            if (data.success) {
                formMessage.className = 'form-message success';
                formMessage.textContent = data.message;
                contactForm.reset();
            } else {
                formMessage.className = 'form-message error';
                formMessage.textContent = data.message;
            }

            // Scroll ke pesan
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Hilangkan pesan setelah 5 detik
            setTimeout(function() {
                formMessage.style.display = 'none';
            }, 5000);
        })
        .catch(error => {
            // Reset button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;

            // Tampilkan pesan error
            formMessage.className = 'form-message error';
            formMessage.textContent = 'Terjadi kesalahan. Silakan coba lagi.';

            console.error('Error:', error);
        });
    });
}

// ===========================
// DYNAMIC YEAR IN FOOTER
// ===========================

// Set tahun otomatis di footer
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ===========================
// ACTIVE NAVIGATION HIGHLIGHT
// ===========================

// Fungsi untuk highlight menu aktif berdasarkan section yang sedang dilihat
function highlightActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navbarHeight = navbar.offsetHeight;

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Jalankan saat scroll
window.addEventListener('scroll', highlightActiveNav);

// ===========================
// ANIMASI CARD HOVER
// ===========================

// Tambahkan efek paralaks sederhana pada service cards
const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const moveX = (x - centerX) / 20;
        const moveY = (y - centerY) / 20;

        this.style.transform = `translateY(-8px) rotateX(${-moveY}deg) rotateY(${moveX}deg)`;
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
});

// ===========================
// LAZY LOADING IMAGES
// ===========================

// Fungsi untuk lazy load gambar
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Jalankan saat halaman dimuat
if ('IntersectionObserver' in window) {
    lazyLoadImages();
}

// ===========================
// PREVENT FORM RESUBMISSION
// ===========================

// Prevent form resubmission saat page refresh
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ===========================
// KONSOLE MESSAGE
// ===========================

// Pesan untuk developer di console
console.log('%c🚧 JalaninAja Infrastructure 🚧', 'font-size: 20px; font-weight: bold; color: #FBB90D;');
console.log('%cWebsite ini dibuat dengan ❤️ untuk PT JalaninAja Infrastructure', 'font-size: 14px; color: #666;');
console.log('%c⚠️ Dilarang menggunakan console untuk tujuan yang tidak sah', 'font-size: 12px; color: #FF0000;');

// ===========================
// BACK TO TOP BUTTON (OPSIONAL)
// ===========================

// Buat button back to top secara dinamis
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #FBB90D;
    color: #111827;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
`;

document.body.appendChild(backToTopButton);

// Show/hide button berdasarkan scroll
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopButton.style.display = 'block';
    } else {
        backToTopButton.style.display = 'none';
    }
});

// Scroll to top saat button diklik
backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect
backToTopButton.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.backgroundColor = '#F59E0B';
});

backToTopButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.backgroundColor = '#FBB90D';
});

// ===========================
// STATISTIK COUNTER ANIMATION
// ===========================

// Animasi counter untuk angka statistik
function animateCounter(element, target, duration) {
    let start = 0;
    const increment = target / (duration / 16); // 60 FPS

    const timer = setInterval(function() {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Jalankan animasi counter saat elemen terlihat
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = entry.target.querySelectorAll('.stat-item h4');
            statElements.forEach(stat => {
                const targetValue = parseInt(stat.textContent);
                if (!isNaN(targetValue)) {
                    animateCounter(stat, targetValue, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
});

const bannerStats = document.querySelector('.banner-stats');
if (bannerStats) {
    statsObserver.observe(bannerStats);
}

// ===========================
// FORM VALIDATION
// ===========================

// Validasi input form secara real-time
const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');

formInputs.forEach(input => {
    // Validasi saat user selesai mengetik
    input.addEventListener('blur', function() {
        validateInput(this);
    });

    // Hapus pesan error saat user mulai mengetik lagi
    input.addEventListener('input', function() {
        if (this.classList.contains('error')) {
            this.classList.remove('error');
            const errorMsg = this.parentElement.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        }
    });
});

// Fungsi validasi input
function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    let errorMessage = '';

    // Hapus pesan error sebelumnya
    const existingError = input.parentElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Validasi berdasarkan tipe input
    if (input.required && value === '') {
        isValid = false;
        errorMessage = 'Field ini wajib diisi';
    } else if (input.type === 'email' && value !== '') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Format email tidak valid';
        }
    } else if (input.type === 'tel' && value !== '') {
        const phoneRegex = /^[0-9]{10,13}$/;
        const cleanPhone = value.replace(/[-\s]/g, '');
        if (!phoneRegex.test(cleanPhone)) {
            isValid = false;
            errorMessage = 'Format nomor telepon tidak valid';
        }
    }

    // Tampilkan pesan error jika tidak valid
    if (!isValid) {
        input.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: #DC2626; font-size: 12px; margin-top: 4px;';
        errorDiv.textContent = errorMessage;
        input.parentElement.appendChild(errorDiv);
    } else {
        input.classList.remove('error');
    }

    return isValid;
}

// ===========================
// PORTFOLIO FILTER (OPSIONAL)
// ===========================

// Jika ingin menambahkan filter portfolio di masa depan
// Fungsi ini bisa digunakan untuk filter berdasarkan kategori

function filterPortfolio(category) {
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    portfolioCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// ===========================
// PESAN SELAMAT DATANG
// ===========================

// Tampilkan pesan selamat datang saat halaman pertama kali dimuat
window.addEventListener('load', function() {
    console.log('%c✅ Website berhasil dimuat!', 'font-size: 14px; color: #10B981;');

    // Bisa ditambahkan welcome modal atau notification di sini
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

// Debounce function untuk optimasi event listener
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Gunakan debounce untuk scroll events yang tidak perlu terlalu sering
const debouncedScrollHandler = debounce(function() {
    revealOnScroll();
    highlightActiveNav();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
