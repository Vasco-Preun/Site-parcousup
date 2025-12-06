// ===================================
// VASCO PREUN - Parcoursup Guide
// Modern Landing Page Interactions
// ===================================

// ===================================
// PROMO BANNER (Global function - must be defined before DOM loads)
// ===================================
function closeBanner() {
    const banner = document.getElementById('promoBanner');
    if (banner) {
        banner.style.display = 'none';
        document.body.classList.remove('has-promo-banner');
        document.body.classList.add('promo-hidden');
        sessionStorage.setItem('promoBannerClosed', 'true');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollProgress();
    initRevealAnimations();
    initSmoothScroll();
    initFormHandling();
    initCoachingButtons();
    initFaqAccordion();
    initUrlParams();
    initPromoBanner();
});

// ===================================
// PROMO BANNER INIT
// ===================================
function initPromoBanner() {
    const banner = document.getElementById('promoBanner');
    if (!banner) return;
    
    // Check if banner was closed in this session
    if (sessionStorage.getItem('promoBannerClosed') === 'true') {
        banner.style.display = 'none';
        document.body.classList.remove('has-promo-banner');
        document.body.classList.add('promo-hidden');
    }
}

// ===================================
// NAVIGATION
// ===================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!navbar) return;
    
    let lastScroll = 0;
    let ticking = false;
    
    // Scroll behavior
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const currentScroll = window.pageYOffset;
                
                // Add scrolled class
                if (currentScroll > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                
                // Hide/show on scroll direction (optional - commented out for simplicity)
                // if (currentScroll > lastScroll && currentScroll > 200) {
                //     navbar.style.transform = 'translateY(-100%)';
                // } else {
                //     navbar.style.transform = 'translateY(0)';
                // }
                
                lastScroll = currentScroll;
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Mobile menu toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
    
    // Active link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ===================================
// SCROLL PROGRESS BAR
// ===================================
function initScrollProgress() {
    // Create progress bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ===================================
// REVEAL ANIMATIONS ON SCROLL
// ===================================
function initRevealAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    // Observe all reveal elements
    document.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach(el => {
        revealObserver.observe(el);
    });
    
    // Also observe benefit cards and testimonial cards
    document.querySelectorAll('.benefit-card, .testimonial-card, .coaching-card').forEach((el, i) => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
            el.style.transitionDelay = `${i * 0.1}s`;
        }
        revealObserver.observe(el);
    });
}

// ===================================
// SMOOTH SCROLL
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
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
}

// ===================================
// FORM HANDLING
// ===================================
function initFormHandling() {
    const coachingForm = document.getElementById('coachingForm');
    
    if (coachingForm) {
        coachingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = coachingForm.querySelector('.btn-submit');
            const originalHTML = submitBtn.innerHTML;
            
            // Loading state
            submitBtn.innerHTML = '<span>Envoi en cours...</span>';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Simulate form submission
            setTimeout(() => {
                // Success state
                submitBtn.innerHTML = '<span>✓ Demande envoyée !</span>';
                submitBtn.style.background = 'linear-gradient(135deg, #10B981 0%, #059669 100%)';
                
                // Show toast
                showToast('Votre demande a bien été envoyée ! Je vous recontacte sous 24h.');
                
                // Reset form
                coachingForm.reset();
                
                // Reset button after delay
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.style.opacity = '1';
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
}

// ===================================
// COACHING BUTTONS
// ===================================
function initCoachingButtons() {
    const coachingButtons = document.querySelectorAll('[data-coaching]');
    const formuleSelect = document.getElementById('formule');
    
    coachingButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const coachingType = btn.dataset.coaching;
            
            // Set the select value if exists
            if (formuleSelect) {
                formuleSelect.value = coachingType;
                
                // Add highlight effect
                formuleSelect.style.borderColor = 'var(--color-primary)';
                formuleSelect.style.boxShadow = '0 0 0 3px rgba(0, 51, 102, 0.1)';
                
                setTimeout(() => {
                    formuleSelect.style.borderColor = '';
                    formuleSelect.style.boxShadow = '';
                }, 2000);
            }
        });
    });
}

// ===================================
// FAQ ACCORDION
// ===================================
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });
}

// ===================================
// URL PARAMETERS
// ===================================
function initUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Handle formule parameter for contact page
    const formule = urlParams.get('formule');
    const sujetSelect = document.getElementById('sujet');
    
    if (formule && sujetSelect) {
        if (formule === 'flash') {
            sujetSelect.value = 'coaching-flash';
        } else if (formule === 'complet') {
            sujetSelect.value = 'coaching-complet';
        }
    }
}

// ===================================
// TOAST NOTIFICATION
// ===================================
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    const toastMessage = toast.querySelector('.toast-message');
    if (toastMessage) {
        toastMessage.textContent = message;
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// ===================================
// RESIZE HANDLER
// ===================================
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('navMenu');
        const navToggle = document.getElementById('navToggle');
        if (navMenu && navToggle) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}, 250));

// ===================================
// EBOOK CARD INTERACTION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    const ebookCard = document.querySelector('.ebook-card');
    
    if (ebookCard && window.innerWidth > 768) {
        let targetRotateX = 5;
        let targetRotateY = -8;
        let currentRotateX = 5;
        let currentRotateY = -8;
        let animationId = null;
        let isHovering = false;
        
        // Smooth animation loop
        function animate() {
            // Interpolation factor (0.1 = smooth, 0.3 = snappy)
            const ease = 0.12;
            
            currentRotateX += (targetRotateX - currentRotateX) * ease;
            currentRotateY += (targetRotateY - currentRotateY) * ease;
            
            const scale = isHovering ? 1.03 : 1;
            const translateY = isHovering ? -8 : 0;
            
            ebookCard.style.transform = `rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg) scale(${scale}) translateY(${translateY}px)`;
            
            // Continue animation if values haven't settled
            if (Math.abs(targetRotateX - currentRotateX) > 0.01 || Math.abs(targetRotateY - currentRotateY) > 0.01) {
                animationId = requestAnimationFrame(animate);
            }
        }
        
        ebookCard.addEventListener('mouseenter', () => {
            isHovering = true;
        });
        
        ebookCard.addEventListener('mousemove', (e) => {
            const rect = ebookCard.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Reduced intensity for smoother effect
            targetRotateX = (y - centerY) / 25;
            targetRotateY = (centerX - x) / 25;
            
            // Start animation if not already running
            if (!animationId) {
                animationId = requestAnimationFrame(animate);
            }
        });
        
        ebookCard.addEventListener('mouseleave', () => {
            isHovering = false;
            targetRotateX = 5;
            targetRotateY = -8;
            
            // Ensure animation runs to return to default position
            if (!animationId) {
                animationId = requestAnimationFrame(animate);
            }
        });
    }
});

// ===================================
// COUNTER ANIMATION (for trust numbers)
// ===================================
function animateCounters() {
    const counters = document.querySelectorAll('.trust-number, .value-number');
    
    counters.forEach(counter => {
        const text = counter.textContent;
        const hasPlus = text.includes('+');
        const hasPercent = text.includes('%');
        const hasK = text.includes('K');
        
        let target = parseInt(text.replace(/\D/g, ''));
        let suffix = '';
        
        if (hasPlus) suffix = '+';
        if (hasPercent) suffix = '%';
        if (hasK) {
            target = target;
            suffix = 'K+';
        }
        
        // Don't animate small numbers
        if (target < 10) return;
        
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        counter.textContent = '0' + suffix;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + suffix;
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when hero is visible
const heroSection = document.querySelector('.hero');
if (heroSection) {
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateCounters, 500);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    counterObserver.observe(heroSection);
}

