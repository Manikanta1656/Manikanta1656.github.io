// =============================================
// Smooth Scroll Navigation
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// =============================================
// Deep Dive Toggle Functionality
// =============================================
function toggleDeepDive() {
    const deepDiveContent = document.getElementById('deepDiveContent');
    const toggleBtn = document.querySelector('.toggle-btn');
    
    if (deepDiveContent.style.display === 'none') {
        deepDiveContent.style.display = 'block';
        toggleBtn.classList.add('active');
    } else {
        deepDiveContent.style.display = 'none';
        toggleBtn.classList.remove('active');
    }
}

// =============================================
// Navbar Active Link Highlighting
// =============================================
window.addEventListener('scroll', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const section = document.querySelector(link.getAttribute('href'));
        
        if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                navLinks.forEach(l => l.style.color = '#E0E0E0');
                link.style.color = '#00BCD4';
            }
        }
    });
});

// =============================================
// Scroll Animation for Elements
// =============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill cards and blog cards
document.querySelectorAll('.skill-category, .blog-card, .stat').forEach(el => {
    observer.observe(el);
});

// =============================================
// Mobile Menu Toggle (Future Enhancement)
// =============================================
function setupMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu && window.innerWidth <= 768) {
        // Mobile menu logic can be added here
    }
}

// =============================================
// Typing Effect for Hero Title (Optional Animation)
// =============================================
function addTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let index = 0;
        
        const type = () => {
            if (index < text.length) {
                heroTitle.textContent += text[index];
                index++;
                setTimeout(type, 50);
            }
        };
        
        // Uncomment below to enable typing effect
        // type();
    }
}

// =============================================
// Copy Email to Clipboard
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    
    emailLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Allow default behavior (opening email client)
            // Optional: Show copy notification
            console.log('Email link clicked');
        });
    });
});

// =============================================
// Smooth Page Load Animation
// =============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.transition = 'opacity 0.5s ease';
});

// =============================================
// Initialize on Page Load
// =============================================
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    // addTypingEffect(); // Uncomment to enable
});

// =============================================
// Utility: Get Current Section
// =============================================
function getCurrentSection() {
    const sections = document.querySelectorAll('section');
    let currentSection = null;
    
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section.id;
        }
    });
    
    return currentSection;
}

// =============================================
// Analytics Tracking (Optional)
// =============================================
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Add your analytics tracking here (Google Analytics, Mixpanel, etc.)
}

// Track button clicks
document.querySelectorAll('.btn, .read-more, .project-link').forEach(btn => {
    btn.addEventListener('click', () => {
        const text = btn.textContent.trim();
        trackEvent('Button Click', { buttonText: text });
    });
});

// =============================================
// External Link Opening
// =============================================
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('target') === '_blank') {
        const href = e.target.getAttribute('href');
        if (href) {
            trackEvent('External Link Click', { url: href });
        }
    }
});
