/* ===================== MODAL FUNCTIONS ===================== */

function openBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const modal = document.getElementById('bookingModal');
    if (event.target === modal) {
        closeBookingModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeBookingModal();
    }
});

/* ===================== FORM HANDLING ===================== */

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        businessType: document.getElementById('businessType').value,
        currentAutomation: document.getElementById('currentAutomation').value,
        message: document.getElementById('message').value,
        preferredTime: document.getElementById('preferredTime').value,
        submittedAt: new Date().toLocaleString()
    };
    
    // Validate form
    if (!validateForm(formData)) {
        return;
    }
    
    // Log form data (in production, send to backend)
    console.log('Form Submitted:', formData);
    
    // Store in localStorage for demo
    let submissions = JSON.parse(localStorage.getItem('growthmate_submissions')) || [];
    submissions.push(formData);
    localStorage.setItem('growthmate_submissions', JSON.stringify(submissions));
    
    // Show success message
    showSuccessMessage();
    
    // Reset form
    document.getElementById('bookingForm').reset();
    
    // Close modal after 2 seconds
    setTimeout(() => {
        closeBookingModal();
    }, 2000);
}

function validateForm(data) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(data.phone) || data.phone.replace(/\D/g, '').length < 10) {
        showErrorMessage('Please enter a valid phone number');
        return false;
    }
    
    // All fields required
    for (let key in data) {
        if (!data[key] || data[key] === 'submittedAt') continue;
        if (!data[key]) {
            showErrorMessage('Please fill in all fields');
            return false;
        }
    }
    
    return true;
}

function showSuccessMessage() {
    // Create success notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #059669);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 300;
        animation: slideIn 0.3s ease-in-out;
        box-shadow: 0 10px 30px rgba(16, 185, 129, 0.3);
    `;
    notification.textContent = '✓ Booking confirmed! Check your email for details.';
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function showErrorMessage(message) {
    // Create error notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: linear-gradient(135deg, #ef4444, #dc2626);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 600;
        z-index: 300;
        animation: slideIn 0.3s ease-in-out;
        box-shadow: 0 10px 30px rgba(239, 68, 68, 0.3);
    `;
    notification.textContent = '✕ ' + message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* ===================== SMOOTH SCROLL & ANIMATIONS ===================== */

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ===================== INTERSECTION OBSERVER FOR ANIMATIONS ===================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-in-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.glass-card, .service-card, .step, .testimonial, .pricing-card');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animationDelay = `${index * 0.05}s`;
        observer.observe(el);
    });
});

/* ===================== NAVBAR SCROLL EFFECT ===================== */

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.background = 'rgba(15, 23, 42, 0.85)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.7)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

/* ===================== INTERACTIVE ELEMENTS ===================== */

// Add hover effects to all interactive elements
const interactiveElements = document.querySelectorAll('.nav-link, .service-card, .testimonial, .pricing-card, .step');

interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    el.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

/* ===================== FORM INPUT ANIMATIONS ===================== */

const inputs = document.querySelectorAll('input, select, textarea');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

/* ===================== COUNTER ANIMATION ===================== */

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    const originalText = element.textContent;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = originalText;
            clearInterval(counter);
        } else {
            element.textContent = current.toFixed(1);
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    const observerStats = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = parseFloat(text);
                animateCounter(entry.target, number);
                observerStats.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(el => observerStats.observe(el));
});

/* ===================== ACTIVE NAV LINK ===================== */

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href').startsWith('#')) {
            navLinks.forEach(l => l.style.color = 'var(--text-secondary)');
            link.style.color = 'var(--primary)';
        }
    });
});

window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = 'var(--text-secondary)';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--primary)';
        }
    });
});

/* ===================== MOBILE MENU (OPTIONAL) ===================== */

// Add mobile menu functionality if needed
const navbar_el = document.querySelector('.navbar');
const nav_container = document.querySelector('.nav-container');

window.addEventListener('resize', () => {
    if (window.innerWidth <= 768) {
        // Mobile optimizations
    } else {
        // Desktop optimizations
    }
});

/* ===================== UTILITY: GET FORM DATA ===================== */

function getSubmissions() {
    return JSON.parse(localStorage.getItem('growthmate_submissions')) || [];
}

function clearSubmissions() {
    localStorage.removeItem('growthmate_submissions');
}

// Expose functions to console for debugging
window.getSubmissions = getSubmissions;
window.clearSubmissions = clearSubmissions;
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;

console.log('%cGrowthmate Website Loaded ✓', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cType getSubmissions() to view form submissions', 'color: #818cf8;');
