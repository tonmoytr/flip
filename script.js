// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website loaded successfully!');
    
    // Initialize animations
    initAnimations();
    
    // Initialize swiper if available
    initSwiper();
    
    // Add smooth scroll behavior
    initSmoothScroll();
    
    // Initialize lazy loading
    initLazyLoad();
});

// Initialize animations for elements
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    // Observe all invisible elements
    document.querySelectorAll('.elementor-invisible').forEach(el => {
        observer.observe(el);
    });
}

// Initialize Swiper carousel
function initSwiper() {
    if (typeof Swiper === 'undefined') {
        console.log('Swiper not loaded, using fallback');
        // Fallback: just show all slides
        return;
    }
    
    const swiperElements = document.querySelectorAll('.swiper');
    swiperElements.forEach(swiperEl => {
        new Swiper(swiperEl, {
            slidesPerView: 1,
            spaceBetween: 10,
            loop: true,
            autoplay: {
                delay: 8000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.elementor-swiper-button-next',
                prevEl: '.elementor-swiper-button-prev',
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
            },
        });
    });
}

// Smooth scroll for anchor links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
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
}

// Lazy load background images
function initLazyLoad() {
    const lazyloadBackgrounds = document.querySelectorAll('.e-con.e-parent:not(.e-lazyloaded)');
    
    if ('IntersectionObserver' in window) {
        const lazyloadBackgroundObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    let lazyloadBackground = entry.target;
                    if (lazyloadBackground) {
                        lazyloadBackground.classList.add('e-lazyloaded');
                    }
                    lazyloadBackgroundObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: '200px 0px 200px 0px' });
        
        lazyloadBackgrounds.forEach((lazyloadBackground) => {
            lazyloadBackgroundObserver.observe(lazyloadBackground);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        lazyloadBackgrounds.forEach(bg => {
            bg.classList.add('e-lazyloaded');
        });
    }
}

// Add hover effects to buttons and links
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.elementor-button, .elementor-icon-list-item a');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px) translateY(5px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) translateY(0)';
        });
    });
});

// Handle video/gif elements
document.addEventListener('DOMContentLoaded', function() {
    const videoContainers = document.querySelectorAll('.e-hosted-video');
    
    videoContainers.forEach(container => {
        const img = container.querySelector('img');
        if (img) {
            img.style.maxWidth = '100%';
            img.style.height = 'auto';
        }
    });
});

// Console message
console.log('%c$HECK - What the HECK! 😾', 'color: #FF7C1A; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 0px #100D0C;');
console.log('%cWebsite loaded successfully!', 'color: #100D0C; font-size: 14px;');
