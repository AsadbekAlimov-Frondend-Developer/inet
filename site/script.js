// Mobile menu toggle function
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');

    // Prevent body scroll when menu is open
    if (mobileMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Form submission handler
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = {
        contact: document.getElementById('contact').value,
        quantity: document.getElementById('quantity').value,
        platform: document.getElementById('platform').value,
        comment: document.getElementById('comment').value
    };

    // Simple validation
    if (!formData.contact || !formData.quantity || !formData.platform) {
        alert('Пожалуйста, заполните все обязательные поля');
        return;
    }

    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'ОТПРАВКА...';
    submitBtn.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        alert('Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время.');

        // Reset form
        this.reset();

        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
});

// Close mobile menu when clicking outside
document.addEventListener('click', function (e) {
    const mobileMenu = document.getElementById('mobileMenu');
    const hamburger = document.querySelector('.hamburger');

    if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
        if (mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }
});

// Close mobile menu on escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }
});
//
// Add interactive hover effects
document.querySelectorAll('.feature-box').forEach(box => {
    box.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-4px) scale(1.02)';
        this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
    });

    box.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    });
});

// Add click animation
document.querySelectorAll('.feature-box').forEach(box => {
    box.addEventListener('click', function () {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        }, 100);
    });
});

// Responsive text sizing
function adjustTextSize() {
    const title = document.querySelector('h1');
    const features = document.querySelectorAll('.feature-box h3');

    if (window.innerWidth < 768) {
        title.classList.remove('text-6xl', 'text-5xl');
        title.classList.add('text-4xl');
        features.forEach(feature => {
            feature.classList.remove('text-xl');
            feature.classList.add('text-lg');
        });
    } else if (window.innerWidth < 1024) {
        title.classList.remove('text-6xl', 'text-4xl');
        title.classList.add('text-5xl');
        features.forEach(feature => {
            feature.classList.remove('text-lg');
            feature.classList.add('text-xl');
        });
    } else {
        title.classList.remove('text-4xl', 'text-5xl');
        title.classList.add('text-6xl');
        features.forEach(feature => {
            feature.classList.remove('text-lg');
            feature.classList.add('text-xl');
        });
    }
}

// Initial call and resize listener
adjustTextSize();
window.addEventListener('resize', adjustTextSize);

// Add entrance animation
window.addEventListener('load', function () {
    const container = document.querySelector('.container');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';

    setTimeout(() => {
        container.style.transition = 'all 0.6s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
});

// ========================================
const scrollContainer = document.querySelector('.scroll-container');

// Add scroll behavior on mouse wheel
scrollContainer.addEventListener('wheel', (e) => {
    if (e.deltaY !== 0) {
        e.preventDefault();
        scrollContainer.scrollLeft += e.deltaY;
    }
});

// Add touch/swipe support for mobile
let isDown = false;
let startX;
let scrollLeft;

scrollContainer.addEventListener('mousedown', (e) => {
    isDown = true;
    scrollContainer.classList.add('cursor-grabbing');
    startX = e.pageX - scrollContainer.offsetLeft;
    scrollLeft = scrollContainer.scrollLeft;
});

scrollContainer.addEventListener('mouseleave', () => {
    isDown = false;
    scrollContainer.classList.remove('cursor-grabbing');
});

scrollContainer.addEventListener('mouseup', () => {
    isDown = false;
    scrollContainer.classList.remove('cursor-grabbing');
});

scrollContainer.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainer.scrollLeft = scrollLeft - walk;
});
// 
