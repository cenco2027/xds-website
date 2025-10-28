// ========================================
// VIDEO BACKGROUND (SIMPLE AUTO LOOP)
// ========================================
// Video is set to autoplay, muted, and loop in HTML
// No controls needed - just automatic looping
document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.hero-video');
    
    if (video) {
        // Ensure video plays (some browsers need user interaction)
        video.play().catch(e => {
            console.log('Video autoplay blocked by browser, will play on user interaction');
            // Fallback to showing image if video fails
            const fallback = document.querySelector('.hero-bg-fallback');
            if (fallback) {
                fallback.style.display = 'block';
            }
        });
        
        // Pause video when tab is hidden to save resources
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                video.pause();
            } else {
                video.play();
            }
        });
    }
});

// ========================================
// MOBILE HAMBURGER MENU FUNCTIONALITY
// ========================================
const hamburgerMenu = document.getElementById('hamburgerMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const closeMenu = document.getElementById('closeMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (hamburgerMenu && mobileMenuOverlay && closeMenu) {
    // Open mobile menu
    hamburgerMenu.addEventListener('click', () => {
        mobileMenuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close mobile menu
    closeMenu.addEventListener('click', () => {
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    // Close menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            
            // Close menu
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
            
            // Scroll to target
            if (target && target.startsWith('#')) {
                const targetElement = document.querySelector(target);
                if (targetElement) {
                    setTimeout(() => {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }, 300);
                }
            }
        });
    });

    // Close menu when clicking outside
    mobileMenuOverlay.addEventListener('click', (e) => {
        if (e.target === mobileMenuOverlay) {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ========================================
// SMOOTH SCROLL FOR ALL ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all content sections
const sections = document.querySelectorAll('.content-section, .text-section, .welcome-section');
sections.forEach(section => {
    observer.observe(section);
});

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    }
    
    lastScroll = currentScroll;
});

// ========================================
// BUTTON FUNCTIONALITY
// ========================================
document.querySelectorAll('.btn-signup').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Sign up functionality would be implemented here!');
    });
});

// ========================================
// PARALLAX EFFECT FOR HERO SECTION
// ========================================
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroSection = document.querySelector('.hero-section');
            const heroBg = document.querySelector('.hero-bg');
            const windowWidth = window.innerWidth;
            
            if (heroSection && heroBg) {
                // Different parallax speeds for different screen sizes
                if (windowWidth < 768) {
                    // Mobile: gentle parallax with preserved centering
                    if (scrolled < 500) {
                        heroBg.style.transform = `translateX(-50%) translateY(${scrolled * 0.2}px)`;
                    }
                } else if (windowWidth < 1024) {
                    // Tablet: medium parallax
                    if (scrolled < 742) {
                        heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                } else {
                    // Desktop: stronger parallax
                    if (scrolled < 800) {
                        heroBg.style.transform = `translateY(${scrolled * 0.35}px)`;
                    }
                }
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

// ========================================
// TOUCH FEEDBACK FOR MOBILE CARDS
// ========================================
function setupTouchFeedback() {
    if (window.innerWidth < 768) {
        document.querySelectorAll('.card-container').forEach(card => {
            card.addEventListener('touchstart', function() {
                this.style.transform = 'scale(0.98)';
            }, { passive: true });
            
            card.addEventListener('touchend', function() {
                this.style.transform = 'scale(1)';
            }, { passive: true });
        });
    }
}

// Setup on load and don't re-run since CSS handles it
setupTouchFeedback();

// ========================================
// LOADING ANIMATION
// ========================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// ========================================
// HANDLE ORIENTATION CHANGE (MOBILE)
// ========================================
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        window.scrollTo(0, window.pageYOffset);
    }, 100);
});

// ========================================
// ACTIVE NAVIGATION LINK BASED ON SCROLL
// ========================================
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const id = section.getAttribute('id');
            if (id) {
                current = id;
            }
        }
    });
    
    // Update desktop nav links
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.substring(1) === current) {
            link.classList.add('active');
        }
    });
    
    // Update mobile nav links
    mobileNavLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href && href.substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// RESPONSIVE IMAGE HANDLING & RESIZE LOGIC
// ========================================
function updateResponsiveImages() {
    const windowWidth = window.innerWidth;
    const heroBg = document.querySelector('.hero-bg');
    
    // Reset parallax transform on resize
    if (heroBg) {
        if (windowWidth < 768) {
            heroBg.style.transform = 'translateX(-50%)';
        } else {
            heroBg.style.transform = 'translateY(0)';
        }
    }
    
    // Log for debugging
    console.log(`Viewport resized to: ${windowWidth}px`);
    if (windowWidth < 768) {
        console.log('Breakpoint: Mobile');
    } else if (windowWidth < 1024) {
        console.log('Breakpoint: Tablet');
    } else {
        console.log('Breakpoint: Desktop');
    }
}

// Update on resize with debounce
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        updateResponsiveImages();
    }, 250);
});

// ========================================
// CONSOLE LOG FOR DEBUGGING
// ========================================
console.log('XDS Responsive Website Loaded Successfully!');
console.log(`Initial viewport: ${window.innerWidth}px x ${window.innerHeight}px`);

// Log breakpoint information
if (window.innerWidth < 768) {
    console.log('Device: Mobile');
} else if (window.innerWidth < 1024) {
    console.log('Device: Tablet');
} else {
    console.log('Device: Desktop');
}

