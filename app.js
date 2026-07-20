document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // STICKY NAVBAR & ACTIVE NAVIGATION LINK ON SCROLL
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky class
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Spy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            // Highlight when section takes up the middle of the screen
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });

        // Scroll to Top Button Visibility
        const scrollTopBtn = document.getElementById('scroll-top-btn');
        if (scrollTopBtn) {
            if (window.scrollY > 500) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately on load

    // Scroll to Top action
    const scrollTopBtn = document.getElementById('scroll-top-btn');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================================================
    // MOBILE NAVIGATION DRAWER
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            // Toggle hamburger icon animation
            const bars = menuToggle.querySelectorAll('.bar');
            bars[0].style.transform = mobileMenu.classList.contains('open') ? 'rotate(45deg) translate(5px, 6deg)' : 'none';
            bars[1].style.opacity = mobileMenu.classList.contains('open') ? '0' : '1';
            bars[2].style.transform = mobileMenu.classList.contains('open') ? 'rotate(-45deg) translate(5px, -6deg)' : 'none';
        });

        // Close mobile drawer when link clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                const bars = menuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // ==========================================================================
    // STATS COUNT-UP ANIMATION
    // ==========================================================================
    const stats = document.querySelectorAll('.stat-number');
    const statsObserved = new Set();

    const countUp = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let current = 0;

        const timer = setInterval(() => {
            current += Math.ceil(target / (duration / stepTime));
            if (current >= target) {
                element.innerText = target;
                clearInterval(timer);
            } else {
                element.innerText = current;
            }
        }, stepTime);
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsObserved.has(entry.target)) {
                countUp(entry.target);
                statsObserved.add(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));

    // ==========================================================================
    // ABOUT TAB SYSTEM
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Deactivate all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Activate target
            btn.classList.add('active');
            const targetPane = document.getElementById(targetTab);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // PORTFOLIO FILTER
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');

            // Set active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter projects
            portfolioItems.forEach(item => {
                const categories = item.getAttribute('data-category').split(' ');
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
        });
    });

    // ==========================================================================
    // TESTIMONIALS SLIDER
    // ==========================================================================
    const slider = document.getElementById('testimonials-slider');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('#slider-dots .dot');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    
    let currentIndex = 0;
    const totalSlides = testimonialCards.length;
    let slideTimer;

    const updateSlider = (index) => {
        if (!slider) return;
        currentIndex = index;
        
        // Move track
        slider.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Update pagination dots
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    };

    const nextSlide = () => {
        let index = currentIndex + 1;
        if (index >= totalSlides) {
            index = 0;
        }
        updateSlider(index);
    };

    const prevSlide = () => {
        let index = currentIndex - 1;
        if (index < 0) {
            index = totalSlides - 1;
        }
        updateSlider(index);
    };

    const startAutoPlay = () => {
        slideTimer = setInterval(nextSlide, 5000); // Auto slide every 5 seconds
    };

    const stopAutoPlay = () => {
        clearInterval(slideTimer);
    };

    if (slider) {
        // Button listeners
        if (nextBtn) nextBtn.addEventListener('click', () => {
            nextSlide();
            stopAutoPlay();
            startAutoPlay();
        });

        if (prevBtn) prevBtn.addEventListener('click', () => {
            prevSlide();
            stopAutoPlay();
            startAutoPlay();
        });

        // Pagination Dot listeners
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'), 10);
                updateSlider(index);
                stopAutoPlay();
                startAutoPlay();
            });
        });

        // Pause auto-sliding on hover
        const sliderContainer = document.querySelector('.testimonials-slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopAutoPlay);
            sliderContainer.addEventListener('mouseleave', startAutoPlay);
        }

        // Initialize Slider
        updateSlider(0);
        startAutoPlay();
    }

    // ==========================================================================
    // CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    const feedbackName = document.getElementById('feedback-name');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name');
            const submitBtn = document.getElementById('form-submit');
            const nameVal = nameInput ? nameInput.value : 'friend';

            // Loading state
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin icon-right"></i>';
            }

            // Simulate API request
            setTimeout(() => {
                if (feedbackName) {
                    feedbackName.innerText = nameVal;
                }
                
                // Show feedback slide/overlay
                formFeedback.classList.add('active');

                // Reset button state
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane icon-right"></i>';
                }

                // Reset form values after a delay
                contactForm.reset();

                // Auto hide feedback after 6 seconds
                setTimeout(() => {
                    formFeedback.classList.remove('active');
                }, 6000);
            }, 1500);
        });
    }

    // ==========================================================================
    // NEWSLETTER SUBSCRIPTION FORM
    // ==========================================================================
    const subscribeForm = document.getElementById('subscribe-form');
    const subscribeFeedback = document.getElementById('subscribe-feedback');

    if (subscribeForm && subscribeFeedback) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = subscribeForm.querySelector('input');
            const submitBtn = subscribeForm.querySelector('button');

            if (submitBtn) submitBtn.disabled = true;

            setTimeout(() => {
                subscribeFeedback.style.display = 'block';
                emailInput.value = '';
                if (submitBtn) submitBtn.disabled = false;

                setTimeout(() => {
                    subscribeFeedback.style.display = 'none';
                }, 4000);
            }, 1000);
        });
    }

    // ==========================================================================
    // SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Option: Unobserve if you only want the entry animation once
                // revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Triggers when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly from bottom edge
    });

    revealElements.forEach(elem => revealObserver.observe(elem));
});
