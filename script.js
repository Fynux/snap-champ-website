/**
 * Snap Champion - Modern Interactivity
 * Handles: Scroll reveals, Navbar states, Counter animations, Mobile menu
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Logic
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Opt-out of further observation if only needed once
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Navbar Scroll Style State
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Counter Animation for Hero Stats
    const stats = document.querySelectorAll('.stat-number');
    const animateCounter = (el) => {
        const target = parseInt(el.innerText.replace(/[^\d]/g, ''));
        const suffix = el.innerText.replace(/[\d]/g, '');
        let count = 0;
        const speed = 2000 / (target / (target > 100 ? 5 : 1)); // Adjust speed

        const updateCount = () => {
            const increment = target / 100;
            if (count < target) {
                count += increment;
                el.innerText = Math.ceil(count) + suffix;
                setTimeout(updateCount, 20);
            } else {
                el.innerText = target + suffix;
            }
        };
        updateCount();
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numbers = entry.target.querySelectorAll('.stat-number');
                numbers.forEach(num => animateCounter(num));
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) statsObserver.observe(statsSection);

    // 4. Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            hamburger.querySelector('i').classList.toggle('fa-bars');
            hamburger.querySelector('i').classList.toggle('fa-xmark');
            
            // Apply mobile styles dynamically if needed, 
            // but preferring CSS for cleaner implementation
            if (window.innerWidth <= 768) {
                navMenu.classList.toggle('mobile-active');
            }
        });
    }

    // 5. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (navMenu.classList.contains('mobile-active')) {
                navMenu.classList.remove('mobile-active');
                hamburger.querySelector('i').classList.add('fa-bars');
                hamburger.querySelector('i').classList.remove('fa-xmark');
            }
        });
    });
});

console.log('Snap Champion: Ready to capture the world. 📸');

