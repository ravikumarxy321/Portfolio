// ===================================
// SMOOTH SCROLL & NAVIGATION
// ===================================

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

// Smooth scroll to section on navigation click
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Close mobile menu if open
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Hamburger menu toggle for mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

// Add shadow to navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Update active navigation link based on scroll position
    updateActiveNavLink();
});

// Update active navigation link
function updateActiveNavLink() {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===================================
// ANIMATED PARTICLES IN HERO SECTION
// ===================================

const particlesContainer = document.getElementById('particles');

// Create floating particles
function createParticles() {
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation duration
        const duration = Math.random() * 20 + 10;
        particle.style.animation = `particleFloat ${duration}s infinite`;
        
        // Random color
        const colors = ['rgba(0, 243, 255, 0.3)', 'rgba(176, 38, 255, 0.3)'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.position = 'absolute';
        particle.style.filter = 'blur(1px)';
        
        particlesContainer.appendChild(particle);
    }
}

// Add particle animation styles dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes particleFloat {
        0%, 100% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        50% {
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(180deg);
        }
    }
`;
document.head.appendChild(style);

createParticles();

// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================

const statNumbers = document.querySelectorAll('.stat-number');

// Animate counter from 0 to target value
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================

// Observe elements and trigger animations when they come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Animate skill progress bars
if (entry.target.classList.contains('skill-progress')) {
    setTimeout(() => {
        const progress = entry.target.getAttribute('data-progress');
        entry.target.style.width = progress + '%';
    }, 100);
}
            
            // Animate stat counters
            if (entry.target.classList.contains('stat-number') && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                animateCounter(entry.target);
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all skill progress bars
document.querySelectorAll('.skill-progress').forEach(el => {
    observer.observe(el);
});

// Observe all stat numbers
statNumbers.forEach(el => {
    observer.observe(el);
});

// Observe section elements for fade-in
document.querySelectorAll('.section-header, .project-card, .achievement-card, .skill-category').forEach(el => {
    observer.observe(el);
});
// Also observe skill items to trigger progress bars
document.querySelectorAll('.skill-item').forEach(el => {
    observer.observe(el);
});

// ===================================
// BACK TO TOP BUTTON
// ===================================

const backToTopBtn = document.getElementById('backToTop');

// Show/hide back to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

// Scroll to top on button click
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const formData = new FormData(contactForm);
    
    // Show success message (In production, this would send to a backend)
    showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
    
    // Reset form
    contactForm.reset();
});

// Notification function
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #00f3ff, #b026ff)' : '#ff006e'};
        color: #0a0e1a;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-weight: 600;
        font-size: 1rem;
        z-index: 10000;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 4px 20px rgba(0, 243, 255, 0.4);
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Add notification animations
const notificationStyles = document.createElement('style');
notificationStyles.innerHTML = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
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
document.head.appendChild(notificationStyles);

// ===================================
// DOWNLOAD RESUME FUNCTIONALITY
// ===================================

const downloadResumeBtn = document.getElementById('downloadResume');

downloadResumeBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const link = document.createElement('a');
    link.href = 'https://raw.githubusercontent.com/ravikumarxy321/CarrierAssets/ef690a829537ebc960d0db66cc1c4022fee7e4ba/CV.pdf'
    link.download = 'https://raw.githubusercontent.com/ravikumarxy321/CarrierAssets/ef690a829537ebc960d0db66cc1c4022fee7e4ba/CV.pdf'
    link.click();
    showNotification('Resume downloaded successfully!', 'success');
    
});

// ===================================
// TYPING EFFECT FOR HERO SUBTITLE (OPTIONAL)
// ===================================

function createTypingEffect() {
    const subtitleItems = document.querySelectorAll('.subtitle-item');
    
    subtitleItems.forEach((item, index) => {
        item.style.opacity = '0';
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease-in';
            item.style.opacity = '1';
        }, index * 300);
    });
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    createTypingEffect();
});

// ===================================
// SMOOTH REVEAL ON SCROLL
// ===================================

// Add slide-up animation to elements
const slideUpElements = document.querySelectorAll('.about-paragraph, .contact-method, .form-group');

const slideObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('slide-up');
            slideObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

slideUpElements.forEach(el => {
    slideObserver.observe(el);
});

// ===================================
// CURSOR GLOW EFFECT (OPTIONAL ENHANCEMENT)
// ===================================

function createCursorGlow() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-glow';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 243, 255, 0.6), transparent);
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
        display: none;
    `;
    document.body.appendChild(cursor);
    
    // Only show on desktop
    if (window.innerWidth > 768) {
        cursor.style.display = 'block';
        
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
        });
        
        // Enlarge cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-category');
        
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
            });
        });
    }
}

createCursorGlow();

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// CONSOLE EASTER EGG
// ===================================

console.log('%c🚀 Welcome to Ravi Kumar\'s Portfolio!', 'color: #00f3ff; font-size: 20px; font-weight: bold;');
console.log('%cLooking for talented developers? Let\'s connect!', 'color: #b026ff; font-size: 14px;');
console.log('%cEmail: ravikumarxy321@gmail.com', 'color: #94a3b8; font-size: 12px;');

// ===================================
// INITIALIZE ON LOAD
// ===================================

window.addEventListener('load', () => {
    // Initial active nav link
    updateActiveNavLink();
    
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Force check if skills section is already visible
    setTimeout(() => {
        const skillsSection = document.getElementById('skills');
        const rect = skillsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible) {
            animateSkillBars();
        }
    }, 500);
    
    console.log('Portfolio loaded successfully! ✨');
});

// Function to manually animate skill bars
function animateSkillBars() {
    document.querySelectorAll('.skill-progress').forEach(progressBar => {
        const progress = progressBar.getAttribute('data-progress');
        progressBar.style.width = progress + '%';
    });
}

// Add scroll listener to trigger animations when reaching skills section
let skillsAnimated = false;
window.addEventListener('scroll', () => {
    if (!skillsAnimated) {
        const skillsSection = document.getElementById('skills');
        const rect = skillsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.75;
        
        if (isVisible) {
            animateSkillBars();
            skillsAnimated = true;
        }
    }
});

// ===================================
// RESIZE HANDLER
// ===================================

let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }, 250);
});

// ===================================
// PREVENT DEFAULT ON HASH LINKS
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// PROJECT LINKS PLACEHOLDER HANDLING
// ===================================

document.querySelectorAll('.project-btn, .project-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href') === ' https://ravikumarxy321.github.io/sudoku/') {
            e.preventDefault();
            showNotification('Project link will be added soon!', 'success');
        }
    });
});

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

// Skip to main content functionality
const skipLink = document.createElement('a');
skipLink.href = '#home';
skipLink.className = 'skip-link';
skipLink.textContent = 'Skip to main content';
skipLink.style.cssText = `
    position: absolute;
    top: -100px;
    left: 0;
    background: var(--color-neon-blue);
    color: var(--color-bg-primary);
    padding: 1rem;
    z-index: 10000;
    transition: top 0.3s;
`;
skipLink.addEventListener('focus', () => {
    skipLink.style.top = '0';
});
skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-100px';
});
document.body.prepend(skipLink);

// ===================================
// END OF SCRIPT
// ===================================

console.log('%c✅ All scripts initialized successfully!', 'color: #00f3ff; font-size: 12px; font-weight: bold;');
