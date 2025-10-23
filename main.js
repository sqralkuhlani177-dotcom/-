// ================================
// EDUBRIDGE ACADEMIC SERVICES
// Main JavaScript File
// ================================

// Page Loader
window.addEventListener('load', () => {
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 800);
    }
});

// ===== MOBILE NAVIGATION TOGGLE =====
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animate icon
        const icon = menuToggle.querySelector('i');
        if (icon) {
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
}

// ===== HEADER SCROLL EFFECT =====
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== ACTIVE NAVIGATION HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

function highlightNavigation() {
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}` || 
                    (link.getAttribute('href').includes('.html') && 
                     window.location.pathname.includes(link.getAttribute('href')))) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);
window.addEventListener('load', highlightNavigation);

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll('.reveal');

function reveal() {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        const revealPoint = 100;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);

// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.stat-number');
let countersAnimated = false;

function animateCounters() {
    if (countersAnimated) return;
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
    
    countersAnimated = true;
}

// Check if stats section is in view
function checkCounters() {
    const statsSection = document.querySelector('.stats-container');
    if (statsSection) {
        const sectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            animateCounters();
        }
    }
}

window.addEventListener('scroll', checkCounters);
window.addEventListener('load', checkCounters);

// ===== ACCORDION / FAQ =====
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordion = header.parentElement;
        const isActive = accordion.classList.contains('active');
        
        // Close all accordions
        document.querySelectorAll('.accordion').forEach(item => {
            item.classList.remove('active');
        });
        
        // Toggle current accordion
        if (!isActive) {
            accordion.classList.add('active');
        }
    });
});

// ===== FORM VALIDATION =====
const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        let isValid = true;
        let message = '';
        
        // Basic validation
        formData.forEach((value, key) => {
            if (!value.trim() && key !== 'message') {
                isValid = false;
            }
        });
        
        if (isValid) {
            // Get form data
            const name = formData.get('name') || '';
            const service = formData.get('service') || 'general inquiry';
            const phone = '+967734991126';
            
            // Create WhatsApp message
            message = `Hello! I'm ${name}. I'm interested in your ${service} service.`;
            const whatsappUrl = `https://wa.me/${phone.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
            
            // Show success message
            alert('شكراً لتواصلك معنا! سيتم تحويلك إلى واتساب.\nThank you! Redirecting to WhatsApp...');
            
            // Redirect to WhatsApp
            window.open(whatsappUrl, '_blank');
            
            // Reset form
            form.reset();
        } else {
            alert('الرجاء ملء جميع الحقول المطلوبة\nPlease fill all required fields');
        }
    });
});

// ===== SERVICE REQUEST BUTTONS =====
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('service-request-btn') || 
        e.target.closest('.service-request-btn')) {
        
        const button = e.target.classList.contains('service-request-btn') ? 
                      e.target : e.target.closest('.service-request-btn');
        const serviceName = button.getAttribute('data-service');
        const phone = '+967734991126';
        
        const message = `Hello! I would like to request information about: ${serviceName}`;
        const whatsappUrl = `https://wa.me/${phone.replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
        
        window.open(whatsappUrl, '_blank');
    }
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===== TESTIMONIALS CAROUSEL (if needed) =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialContainer = document.querySelector('.testimonials-carousel');

if (testimonialContainer && testimonialCards.length > 0) {
    function showTestimonial(index) {
        testimonialCards.forEach((card, i) => {
            card.style.display = i === index ? 'block' : 'none';
        });
    }
    
    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }
    
    // Auto-rotate testimonials every 5 seconds
    if (testimonialCards.length > 1) {
        setInterval(nextTestimonial, 5000);
    }
}

// ===== SEARCH FUNCTIONALITY (for Blog and FAQ) =====
const searchInputs = document.querySelectorAll('.search-input');

searchInputs.forEach(input => {
    input.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const searchContainer = input.closest('section');
        
        if (searchContainer) {
            const items = searchContainer.querySelectorAll('.searchable-item');
            
            items.forEach(item => {
                const text = item.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        }
    });
});

// ===== PRICING TOGGLE (Monthly/Yearly) =====
const pricingToggle = document.querySelector('.pricing-toggle');
if (pricingToggle) {
    pricingToggle.addEventListener('change', (e) => {
        const isYearly = e.target.checked;
        const priceElements = document.querySelectorAll('.pricing-price');
        
        priceElements.forEach(element => {
            const monthlyPrice = parseInt(element.getAttribute('data-monthly'));
            const yearlyPrice = parseInt(element.getAttribute('data-yearly'));
            
            if (isYearly) {
                element.textContent = '$' + yearlyPrice;
            } else {
                element.textContent = '$' + monthlyPrice;
            }
        });
        
        const periodElements = document.querySelectorAll('.pricing-period');
        periodElements.forEach(element => {
            element.textContent = isYearly ? '/ year' : '/ month';
        });
    });
}

// ===== NEWSLETTER SUBSCRIPTION =====
const newsletterForms = document.querySelectorAll('.newsletter-form');

newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = form.querySelector('input[type="email"]');
        
        if (emailInput && emailInput.value) {
            alert('شكراً للاشتراك في النشرة الإخبارية!\nThank you for subscribing!');
            emailInput.value = '';
        }
    });
});

// ===== LAZY LOADING IMAGES =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== BACK TO TOP BUTTON =====
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopBtn.className = 'back-to-top';
backToTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    z-index: 998;
    transition: 0.3s ease;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

backToTopBtn.addEventListener('mouseenter', () => {
    backToTopBtn.style.transform = 'scale(1.1)';
});

backToTopBtn.addEventListener('mouseleave', () => {
    backToTopBtn.style.transform = 'scale(1)';
});

// ===== CONSOLE MESSAGE =====
console.log('%c🎓 Edubridge Academic Services', 'font-size: 20px; font-weight: bold; color: #1e40af;');
console.log('%cYour Bridge to Academic Excellence', 'font-size: 14px; color: #64748b;');
console.log('%c📱 Contact: +967 734 991 126', 'font-size: 12px; color: #10b981;');

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Edubridge website initialized successfully!');
    
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.card, .stat-item, .testimonial-card');
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
});