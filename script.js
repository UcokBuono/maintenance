// Set target date to December 10, 2025 at 23:59:59
const targetDate = new Date('December 10, 2025 23:59:59');

function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    // If countdown is finished
    if (diff < 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        
        // Show maintenance completed message
        const announcement = document.querySelector('.announcement');
        if (announcement) {
            announcement.innerHTML = `
                <p class="description">
                    <strong>Pemeliharaan Server telah selesai!</strong><br><br>
                    Seluruh layanan telah kembali normal. Terima kasih atas kesabaran dan pengertian Civitas Akademika selama proses pemeliharaan berlangsung.
                </p>
            `;
        }
        return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d.toString().padStart(2, '0');
    document.getElementById("hours").innerText = h.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = m.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = s.toString().padStart(2, '0');
}

// Update copyright year
function updateCopyrightYear() {
    const currentYear = new Date().getFullYear();
    document.getElementById("current-year").textContent = currentYear;
}

// Theme toggle functionality
function setupThemeToggle() {
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        body.classList.remove('dark-mode', 'light-mode');
        body.classList.add(savedTheme);
        themeSwitch.checked = (savedTheme === 'light-mode');
    }
    
    // Toggle theme on switch
    themeSwitch.addEventListener('change', function() {
        if (this.checked) {
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
        } else {
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        }
    });
}

// Disable scroll on desktop, allow on mobile
// Disable scroll ONLY on desktop (>768px), allow on mobile/tablet
function handleScrollBehavior() {
    const isDesktop = window.innerWidth > 768;
    const body = document.body;
    const html = document.documentElement;

    // Hapus semua event listener lama dulu agar tidak duplikat
    document.removeEventListener('keydown', preventKeyboardScroll);
    document.removeEventListener('wheel', preventWheelScroll, { passive: false });
    document.removeEventListener('touchmove', preventTouchScroll, { passive: false });

    if (isDesktop) {
        // Hanya desktop yang di-disable scroll (opsional, boleh dihapus kalau mau bisa scroll juga di PC)
        body.style.overflow = 'hidden';
        html.style.overflow = 'hidden';

        document.addEventListener('keydown', preventKeyboardScroll);
        document.addEventListener('wheel', preventWheelScroll, { passive: false });
        document.addEventListener('touchmove', preventTouchScroll, { passive: false });
    } else {
        // Mobile & tablet → boleh scroll
        body.style.overflow = 'auto';
        html.style.overflow = 'auto';
        body.style.height = 'auto';
        html.style.height = 'auto';
    }
}

// Helper functions for scroll prevention
function preventKeyboardScroll(e) {
    if ([32, 33, 34, 35, 36, 37, 38, 39, 40].includes(e.keyCode)) {
        e.preventDefault();
        return false;
    }
}

function preventWheelScroll(e) {
    e.preventDefault();
    return false;
}

function preventTouchScroll(e) {
    e.preventDefault();
    return false;
}

// Handle window resize
function handleResize() {
    handleScrollBehavior();
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Start countdown
    setInterval(updateCountdown, 1000);
    updateCountdown();
    
    // Update copyright year
    updateCopyrightYear();
    
    // Setup theme toggle
    setupThemeToggle();
    
    // Handle scroll behavior
    handleScrollBehavior();
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    // Add smooth transitions after page load
    setTimeout(() => {
        document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
        const animation = document.querySelector('.maintenance-animation');
        if (animation) {
            animation.style.transition = 'all 0.5s ease';
        }
    }, 100);
});