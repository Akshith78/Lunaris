// Navigation active link on scroll
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Smooth scroll
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Mobile menu toggle (if implemented)
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// CTA button functionality
const ctaButtons = document.querySelectorAll('.btn[data-scroll-to]');

ctaButtons.forEach(button => {
    button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-scroll-to');
        const targetSection = document.querySelector(`#${targetId}`);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Form submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Show success message
        alert('Thank you for your message! We will contact you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Scrambled text effect for about title
const scrambledHeadings = document.querySelectorAll('.scrambled-text');

scrambledHeadings.forEach((heading) => {
    // Get props from data attributes with defaults matching React component
    const radius = parseFloat(heading.dataset.radius) || 100;
    const duration = parseFloat(heading.dataset.duration) || 1.2;
    const speed = parseFloat(heading.dataset.speed) || 0.5;
    const scrambleCharsStr = heading.dataset.scrambleChars || '.:';

    const originalText = heading.dataset.text || heading.textContent.trim();
    heading.textContent = '';

    [...originalText].forEach((char) => {
        const span = document.createElement('span');
        span.className = 'char';
        span.dataset.original = char === ' ' ? '\u00A0' : char;
        span.textContent = char === ' ' ? '\u00A0' : char;
        heading.appendChild(span);
    });

    const chars = [...heading.querySelectorAll('.char')];
    const scrambleChars = scrambleCharsStr.split('').filter(c => c.trim());
    const durationMs = duration * 1000;

    const resetChars = () => {
        chars.forEach((charNode) => {
            charNode.textContent = charNode.dataset.original;
            charNode.classList.remove('is-active');
            charNode.style.transform = 'translate(0, 0)';
        });
    };

    heading.addEventListener('pointermove', (event) => {
        chars.forEach((charNode) => {
            const rect = charNode.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = event.clientX - cx;
            const dy = event.clientY - cy;
            const distance = Math.hypot(dx, dy);

            if (distance < radius) {
                charNode.classList.add('is-active');
                const randomIndex = Math.floor(Math.random() * scrambleChars.length);
                charNode.textContent = scrambleChars[randomIndex];
                charNode.style.transform = `translate(${(Math.random() - 0.5) * 4}px, ${(Math.random() - 0.5) * 4}px)`;

                setTimeout(() => {
                    if (charNode.classList.contains('is-active')) {
                        charNode.textContent = charNode.dataset.original;
                        charNode.style.transform = 'translate(0, 0)';
                    }
                }, durationMs * speed);
            } else {
                charNode.classList.remove('is-active');
                charNode.textContent = charNode.dataset.original;
                charNode.style.transform = 'translate(0, 0)';
            }
        });
    });

    heading.addEventListener('pointerleave', resetChars);
});

// Parallax effect on scroll
const heroBackground = document.querySelector('.hero-background');

window.addEventListener('scroll', () => {
    if (heroBackground) {
        const scrollPosition = window.scrollY;
        heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// Intersection Observer for smooth section transitions
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Animate sections
            if (entry.target.tagName === 'SECTION') {
                entry.target.classList.add('fade-in');
                entry.target.style.opacity = '1';
            }

            // Animate section headers
            const headers = entry.target.querySelectorAll('.section-header');
            headers.forEach((header, i) => {
                setTimeout(() => {
                    header.style.animation = 'fadeInUp 0.8s ease-out';
                    header.style.opacity = '1';
                }, i * 100);
            });

            // Animate cards with stagger
            const cards = entry.target.querySelectorAll('.service-card, .stat-item');
            cards.forEach((card, i) => {
                card.style.opacity = '0';
                card.style.animation = `fadeInUp 0.8s ease-out ${i * 0.1}s forwards`;
            });

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and content
const sections = document.querySelectorAll('section, .section-header, .service-card');
sections.forEach(section => {
    if (section.tagName === 'SECTION') {
        section.style.opacity = '0';
    }
    observer.observe(section);
});

// Counter animation for stats
function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const targetValue = parseInt(stat.textContent);
        let currentValue = 0;
        const increment = targetValue / 50;
        
        const updateCounter = () => {
            currentValue += increment;
            if (currentValue < targetValue) {
                stat.textContent = Math.ceil(currentValue) + (stat.textContent.includes('+') ? '+' : stat.textContent.includes('%') ? '%' : '');
                setTimeout(updateCounter, 30);
            } else {
                stat.textContent = stat.getAttribute('data-original') || stat.textContent;
            }
        };
        
        // Store original text
        stat.setAttribute('data-original', stat.textContent);
        
        // Trigger animation on scroll into view
        observer.observe(stat);
    });
}

// Galaxy background effect
const galaxyCanvas = document.querySelector('.galaxy-canvas');

if (galaxyCanvas) {
    const ctx = galaxyCanvas.getContext('2d');
    const stars = [];
    let pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2, active: false };

    function resizeGalaxy() {
        const ratio = window.devicePixelRatio || 1;
        galaxyCanvas.width = galaxyCanvas.clientWidth * ratio;
        galaxyCanvas.height = galaxyCanvas.clientHeight * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const count = Math.min(220, Math.max(120, Math.floor(galaxyCanvas.clientWidth / 6)));
        stars.length = 0;

        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * galaxyCanvas.clientWidth,
                y: Math.random() * galaxyCanvas.clientHeight,
                z: Math.random() * 1 + 0.2,
                size: Math.random() * 2.2 + 0.8,
                drift: Math.random() * 0.7 + 0.2
            });
        }
    }

    function drawGalaxy() {
        const w = galaxyCanvas.clientWidth;
        const h = galaxyCanvas.clientHeight;

        ctx.clearRect(0, 0, w, h);

        const glow = ctx.createRadialGradient(w * 0.7, h * 0.35, 0, w * 0.7, h * 0.35, w * 0.8);
        glow.addColorStop(0, 'rgba(108, 160, 255, 0.28)');
        glow.addColorStop(0.25, 'rgba(92, 110, 255, 0.18)');
        glow.addColorStop(1, 'rgba(2, 8, 18, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        for (const star of stars) {
            const dx = pointer.x - star.x;
            const dy = pointer.y - star.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            let pullX = 0;
            let pullY = 0;

            if (pointer.active && distance < 180) {
                const force = (180 - distance) / 180;
                pullX = (dx / (distance || 1)) * force * 14;
                pullY = (dy / (distance || 1)) * force * 14;
            }

            star.x += star.drift * 0.3 + pullX * 0.1;
            star.y += 0.15 + pullY * 0.1;

            if (star.x > w + 10) star.x = -10;
            if (star.x < -10) star.x = w + 10;
            if (star.y > h + 10) star.y = -10;
            if (star.y < -10) star.y = h + 10;

            const alpha = 0.35 + star.z * 0.8;
            ctx.beginPath();
            ctx.fillStyle = `rgba(255,255,255,${alpha})`;
            ctx.arc(star.x, star.y, star.size * star.z, 0, Math.PI * 2);
            ctx.fill();
        }

        requestAnimationFrame(drawGalaxy);
    }

    window.addEventListener('pointermove', (event) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
    });

    window.addEventListener('pointerleave', () => {
        pointer.active = false;
    });

    resizeGalaxy();
    requestAnimationFrame(drawGalaxy);
    window.addEventListener('resize', resizeGalaxy);
}

// Call animation on page load
window.addEventListener('load', () => {
    console.log('Page loaded - Architecture website is ready!');
});
