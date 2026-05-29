/**
 * Manas Technology Brand Site Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initThemeToggle();
    initStatsCounter();
    initTestimonialSlider();
    initPortfolioFilters();
    initJobModal();
    initForms();
});

/* --- HEADER SCROLL ACTION --- */
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

/* --- MOBILE HAMBURGER MENU --- */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!hamburger || !nav) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
        // Prevent body scroll when menu is active
        document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : 'auto';
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });
}

/* --- LIGHT & DARK THEME SWITCH --- */
function initThemeToggle() {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    if (!toggleBtns.length) return;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
        updateToggleIcons('light');
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
        updateToggleIcons('dark');
    }

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-theme');
            
            if (isLight) {
                document.body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
                updateToggleIcons('light');
            } else {
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
                updateToggleIcons('dark');
            }
        });
    });

    function updateToggleIcons(theme) {
        toggleBtns.forEach(btn => {
            if (theme === 'light') {
                // Show sun-like or dark toggle icon (to toggle back to dark)
                btn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                `;
                btn.setAttribute('title', 'Switch to Dark Mode');
            } else {
                // Show moon-like or light toggle icon (to toggle back to light)
                btn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                    </svg>
                `;
                btn.setAttribute('title', 'Switch to Light Mode');
            }
        });
    }
}

/* --- STATS ACCUMULATING METRICS --- */
function initStatsCounter() {
    const statsSection = document.querySelector('.stats-bar, .hero-metrics');
    const counters = document.querySelectorAll('.stat-number, .metric-num');
    
    if (!counters.length || !statsSection) return;

    let animated = false;

    const countUp = () => {
        counters.forEach(counter => {
            const targetAttr = counter.getAttribute('data-target');
            if (!targetAttr) return;

            const target = parseInt(targetAttr);
            const duration = 1500; // Total duration in ms
            const stepTime = 15; // Step duration in ms
            const totalSteps = duration / stepTime;
            const increment = target / totalSteps;
            
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = targetAttr; // Maintain formatting (e.g. 50+ or 99%)
                    clearInterval(timer);
                } else {
                    // Update value without replacing formatting chars
                    if (targetAttr.includes('+')) {
                        counter.innerText = Math.floor(current) + '+';
                    } else if (targetAttr.includes('%')) {
                        counter.innerText = Math.floor(current) + '%';
                    } else {
                        counter.innerText = Math.floor(current);
                    }
                }
            }, stepTime);
        });
    };

    // Intersection observer to trigger count when in viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                countUp();
                animated = true;
            }
        });
    }, { threshold: 0.1 });

    observer.observe(statsSection);
}

/* --- TESTIMONIAL SLIDER --- */
function initTestimonialSlider() {
    const sliderWrapper = document.querySelector('.testimonial-wrapper');
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const dotsContainer = document.querySelector('.slider-dots');

    if (!sliderWrapper || !slides.length) return;

    let currentIndex = 0;
    const totalSlides = slides.length;

    // Create dots
    dotsContainer.innerHTML = '';
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const updateSlider = () => {
        sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    };

    const goToSlide = (index) => {
        currentIndex = index;
        updateSlider();
    };

    const nextSlide = () => {
        currentIndex = (currentIndex + 1) % totalSlides;
        updateSlider();
    };

    const prevSlide = () => {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        updateSlider();
    };

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-advance every 7 seconds
    let autoPlay = setInterval(nextSlide, 7000);

    const resetAutoPlay = () => {
        clearInterval(autoPlay);
        autoPlay = setInterval(nextSlide, 7000);
    };

    [prevBtn, nextBtn, dotsContainer].forEach(element => {
        if (element) {
            element.addEventListener('click', resetAutoPlay);
        }
    });
}

/* --- PORTFOLIO CATEGORY TAG FILTERS --- */
function initPortfolioFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (!filterBtns.length || !portfolioCards.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    // Trigger fade in animation
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease';
                        card.style.opacity = '1';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* --- CAREER APPLICATION MODAL --- */
function initJobModal() {
    const applyBtns = document.querySelectorAll('.btn-apply');
    const modal = document.querySelector('#apply-modal');
    const closeBtn = document.querySelector('.modal-close');
    const jobTitleInput = document.querySelector('#job-title-hidden');
    const jobTitleDisplay = document.querySelector('#job-title-display');

    if (!modal) return;

    applyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const jobTitle = btn.getAttribute('data-job');
            if (jobTitleInput) jobTitleInput.value = jobTitle;
            if (jobTitleDisplay) jobTitleDisplay.innerText = jobTitle;
            
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    };

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    
    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
}

/* --- FORMS AND VALIDATIONS --- */
function initForms() {
    // Dynamic Resume filename display
    const fileInput = document.querySelector('.file-upload-input');
    const uploadText = document.querySelector('.file-upload-text');

    if (fileInput && uploadText) {
        fileInput.addEventListener('change', (e) => {
            if (fileInput.files.length > 0) {
                uploadText.innerHTML = `Selected file: <span style="color:#378add">${fileInput.files[0].name}</span>`;
            } else {
                uploadText.innerHTML = `Drag & drop your CV here, or <span>Browse files</span>`;
            }
        });
    }

    // Inquiry & Career application forms
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple validation
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ff4d4d';
                } else {
                    field.style.borderColor = 'var(--border-color)';
                }
            });

            if (isValid) {
                // Clear validation styles
                requiredFields.forEach(field => field.style.borderColor = 'var(--border-color)');
                
                // Show success toast
                showToast(form.id === 'career-form' ? 'Application submitted successfully!' : 'Thank you for reaching out! We will contact you soon.');
                
                // If it is a modal form, close it
                const openModal = document.querySelector('.modal.active');
                if (openModal) {
                    setTimeout(() => {
                        openModal.classList.remove('active');
                        document.body.style.overflow = 'auto';
                    }, 1500);
                }

                // Reset form
                form.reset();
                if (uploadText) {
                    uploadText.innerHTML = `Drag & drop your CV here, or <span>Browse files</span>`;
                }
            }
        });
    });
}

/* --- TOAST TO DISPLAY MESSAGES --- */
function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.classList.add('toast');
        document.body.appendChild(toast);
    }

    toast.innerText = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}
