// ===================================
// EL AMIGO BARBERSHOP - JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(26, 26, 26, 0.98)';
            navbar.style.padding = '10px 0';
        } else {
            navbar.style.background = 'rgba(26, 26, 26, 0.95)';
            navbar.style.padding = '15px 0';
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // Scroll Animations
    // ===================================
    
    // Animation classes
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .animate-on-scroll {
            opacity: 0;
            transform: translateY(50px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .animate-on-scroll.animate-left {
            transform: translateX(-50px);
        }
        
        .animate-on-scroll.animate-right {
            transform: translateX(50px);
        }
        
        .animate-on-scroll.animate-scale {
            transform: scale(0.9);
        }
        
        .animate-on-scroll.visible {
            opacity: 1;
            transform: translateY(0) translateX(0) scale(1);
        }
        
        .animate-delay-1 { transition-delay: 0.1s; }
        .animate-delay-2 { transition-delay: 0.2s; }
        .animate-delay-3 { transition-delay: 0.3s; }
        .animate-delay-4 { transition-delay: 0.4s; }
        .animate-delay-5 { transition-delay: 0.5s; }
        .animate-delay-6 { transition-delay: 0.6s; }
        
        .section-header.animate-on-scroll {
            transform: translateY(30px);
        }
        
        .hero-content > * {
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 0.8s ease forwards;
        }
        
        .hero-badge { animation-delay: 0.2s; }
        .hero h1 { animation-delay: 0.4s; }
        .hero h2 { animation-delay: 0.5s; }
        .hero .tagline { animation-delay: 0.6s; }
        .hero .hero-description { animation-delay: 0.7s; }
        .hero .btn { animation-delay: 0.8s; }
        
        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .stats .stat {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease, transform 0.6s ease;
        }
        
        .stats.visible .stat:nth-child(1) { transition-delay: 0.1s; }
        .stats.visible .stat:nth-child(2) { transition-delay: 0.2s; }
        .stats.visible .stat:nth-child(3) { transition-delay: 0.3s; }
        
        .stats.visible .stat {
            opacity: 1;
            transform: translateY(0);
        }
        
        .horaires-list li {
            opacity: 0;
            transform: translateX(-20px);
            transition: opacity 0.4s ease, transform 0.4s ease;
        }
        
        .horaires-card.visible .horaires-list li {
            opacity: 1;
            transform: translateX(0);
        }
        
        .horaires-card.visible .horaires-list li:nth-child(1) { transition-delay: 0.1s; }
        .horaires-card.visible .horaires-list li:nth-child(2) { transition-delay: 0.15s; }
        .horaires-card.visible .horaires-list li:nth-child(3) { transition-delay: 0.2s; }
        .horaires-card.visible .horaires-list li:nth-child(4) { transition-delay: 0.25s; }
        .horaires-card.visible .horaires-list li:nth-child(5) { transition-delay: 0.3s; }
        .horaires-card.visible .horaires-list li:nth-child(6) { transition-delay: 0.35s; }
        .horaires-card.visible .horaires-list li:nth-child(7) { transition-delay: 0.4s; }
    `;
    document.head.appendChild(animationStyles);
    
    // Add animation classes to elements
    document.querySelectorAll('.section-header').forEach(el => {
        el.classList.add('animate-on-scroll');
    });
    
    document.querySelectorAll('.service-card').forEach((el, index) => {
        el.classList.add('animate-on-scroll', `animate-delay-${(index % 6) + 1}`);
    });
    
    document.querySelectorAll('.tarif-card').forEach((el, index) => {
        el.classList.add('animate-on-scroll', 'animate-scale', `animate-delay-${(index % 6) + 1}`);
    });
    
    document.querySelectorAll('.contact-card').forEach((el, index) => {
        el.classList.add('animate-on-scroll', `animate-delay-${(index % 4) + 1}`);
    });
    
    const aproposText = document.querySelector('.apropos-text');
    const aproposImage = document.querySelector('.apropos-image');
    if (aproposText) aproposText.classList.add('animate-on-scroll', 'animate-left');
    if (aproposImage) aproposImage.classList.add('animate-on-scroll', 'animate-right');
    
    // Stats animation
    const stats = document.querySelector('.stats');
    if (stats) stats.classList.add('animate-on-scroll');
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Special observer for horaires card
    const horairesCard = document.querySelector('.horaires-card');
    if (horairesCard) {
        observer.observe(horairesCard);
    }
    
    // Active navigation link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#F5B800';
            }
        });
    });
    
});

// ===================================
// Modal Functions
// ===================================

function openMentionsLegales() {
    const modal = document.getElementById('mentionsLegalesModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    document.body.style.overflow = 'hidden';
}

function openPolitiqueConfidentialite() {
    const modal = document.getElementById('politiqueConfidentialiteModal');
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('active'), 10);
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }
});
