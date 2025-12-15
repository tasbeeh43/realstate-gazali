// Counter Animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16); // 60fps
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Intersection Observer for triggering animation when section is visible
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statCards = entry.target.querySelectorAll('.stat-card');
            statCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(30px)';
                    card.style.transition = 'all 0.6s ease-out';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                }, index * 100);

                const numberElement = card.querySelector('.stat-number');
                const target = parseInt(numberElement.getAttribute('data-target'));
                
                setTimeout(() => {
                    animateCounter(numberElement, target);
                }, index * 150 + 300);
            });
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Feature Cards Animation Observer
const featureObserverOptions = {
    threshold: 0.2,
    rootMargin: '0px'
};

const featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const featureCards = entry.target.querySelectorAll('.feature-card');
            featureCards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(40px) scale(0.95)';
                    card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                }, index * 100);
            });
            
            featureObserver.unobserve(entry.target);
        }
    });
}, featureObserverOptions);

// Initialize when DOM is loaded
// Error handling wrapper
(function() {
    'use strict';
    
    // Prevent errors from breaking the page
    window.addEventListener('error', function(e) {
        console.warn('Error caught:', e.message, e.filename, e.lineno);
        return true; // Prevent default error handling
    });

document.addEventListener('DOMContentLoaded', () => {
    try {
    // Stats Section Animation
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        // Set initial state
        const statCards = statsSection.querySelectorAll('.stat-card');
        statCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
        });
        
        observer.observe(statsSection);
    }

    // Why Choose Section Animation
    const whyChooseSection = document.querySelector('.why-choose-section');
    if (whyChooseSection) {
        const featureCards = whyChooseSection.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(40px) scale(0.95)';
        });
        
        featureObserver.observe(whyChooseSection);
    }

    // Projects Carousel Navigation
    const projectsCarousel = document.querySelector('.projects-carousel');
    const carouselPrev = document.querySelector('.carousel-prev');
    const carouselNext = document.querySelector('.carousel-next');

    if (projectsCarousel && carouselPrev && carouselNext) {
        const cardWidth = projectsCarousel.querySelector('.project-card').offsetWidth;
        const gap = 30;
        const scrollAmount = cardWidth + gap;

        carouselNext.addEventListener('click', () => {
            projectsCarousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        carouselPrev.addEventListener('click', () => {
            projectsCarousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Touch/swipe support for mobile
        let isDown = false;
        let startX;
        let scrollLeft;

        projectsCarousel.addEventListener('mousedown', (e) => {
            isDown = true;
            projectsCarousel.style.cursor = 'grabbing';
            startX = e.pageX - projectsCarousel.offsetLeft;
            scrollLeft = projectsCarousel.scrollLeft;
        });

        projectsCarousel.addEventListener('mouseleave', () => {
            isDown = false;
            projectsCarousel.style.cursor = 'grab';
        });

        projectsCarousel.addEventListener('mouseup', () => {
            isDown = false;
            projectsCarousel.style.cursor = 'grab';
        });

        projectsCarousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - projectsCarousel.offsetLeft;
            const walk = (x - startX) * 2;
            projectsCarousel.scrollLeft = scrollLeft - walk;
        });

        // Projects Section Animation
        const projectsSection = document.querySelector('.projects-section');
        if (projectsSection) {
            const projectCards = projectsSection.querySelectorAll('.project-card');
            projectCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'all 0.6s ease-out';
            });

            const projectsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const projectCards = entry.target.querySelectorAll('.project-card');
                        projectCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.style.opacity = '1';
                                card.style.transform = 'translateY(0)';
                            }, index * 100);
                        });
                        projectsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            projectsObserver.observe(projectsSection);
        }
    }

    // Neighborhoods Carousel Navigation
    const neighborhoodsCarousel = document.querySelector('.neighborhoods-carousel');
    const neighborhoodPrev = document.querySelector('.neighborhood-prev');
    const neighborhoodNext = document.querySelector('.neighborhood-next');

    if (neighborhoodsCarousel && neighborhoodPrev && neighborhoodNext) {
        const cardWidth = neighborhoodsCarousel.querySelector('.neighborhood-card').offsetWidth;
        const gap = 30;
        const scrollAmount = cardWidth + gap;

        neighborhoodNext.addEventListener('click', () => {
            neighborhoodsCarousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        neighborhoodPrev.addEventListener('click', () => {
            neighborhoodsCarousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Touch/swipe support for mobile and click handling
        let isDown = false;
        let startX;
        let scrollLeft;
        let hasMoved = false;

        neighborhoodsCarousel.addEventListener('mousedown', (e) => {
            isDown = true;
            hasMoved = false;
            neighborhoodsCarousel.style.cursor = 'grabbing';
            startX = e.pageX - neighborhoodsCarousel.offsetLeft;
            scrollLeft = neighborhoodsCarousel.scrollLeft;
        });

        neighborhoodsCarousel.addEventListener('mouseleave', () => {
            isDown = false;
            neighborhoodsCarousel.style.cursor = 'grab';
        });

        neighborhoodsCarousel.addEventListener('mouseup', (e) => {
            if (isDown && !hasMoved) {
                // If user clicked without dragging, allow link navigation
                const card = e.target.closest('.neighborhood-card');
                if (card && card.tagName === 'A') {
                    window.location.href = card.href;
                }
            }
            isDown = false;
            hasMoved = false;
            neighborhoodsCarousel.style.cursor = 'grab';
        });

        neighborhoodsCarousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            const x = e.pageX - neighborhoodsCarousel.offsetLeft;
            const walk = (x - startX) * 2;
            
            // If moved more than 5px, consider it a drag
            if (Math.abs(walk) > 5) {
                hasMoved = true;
                e.preventDefault();
                neighborhoodsCarousel.scrollLeft = scrollLeft - walk;
            }
        });

        // Touch events for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        let touchHasMoved = false;

        neighborhoodsCarousel.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
            touchHasMoved = false;
        });

        neighborhoodsCarousel.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const touchY = e.touches[0].clientY;
            const deltaX = Math.abs(touchX - touchStartX);
            const deltaY = Math.abs(touchY - touchStartY);
            
            // If horizontal movement is greater than vertical, it's a swipe
            if (deltaX > deltaY && deltaX > 10) {
                touchHasMoved = true;
            }
        });

        neighborhoodsCarousel.addEventListener('touchend', (e) => {
            if (!touchHasMoved) {
                // If user tapped without swiping, allow link navigation
                const card = e.target.closest('.neighborhood-card');
                if (card && card.tagName === 'A') {
                    window.location.href = card.href;
                }
            }
            touchHasMoved = false;
        });

        // Neighborhoods Section Animation
        const neighborhoodsSection = document.querySelector('.neighborhoods-section');
        if (neighborhoodsSection) {
            const neighborhoodCards = neighborhoodsSection.querySelectorAll('.neighborhood-card');
            neighborhoodCards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(40px) scale(0.95)';
                card.style.transition = 'all 0.6s ease-out';
            });

            const neighborhoodsObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const neighborhoodCards = entry.target.querySelectorAll('.neighborhood-card');
                        neighborhoodCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.style.opacity = '1';
                                card.style.transform = 'translateY(0) scale(1)';
                            }, index * 80);
                        });
                        neighborhoodsObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });

            neighborhoodsObserver.observe(neighborhoodsSection);
        }
    }

    // Testimonials Section
    const testimonialsCarousel = document.querySelector('#testimonialsCarousel');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    const progressBar = document.querySelector('.progress-bar');
    const paginationDots = document.querySelector('.pagination-dots');
    
    if (testimonialsCarousel) {
        const cards = testimonialsCarousel.querySelectorAll('.testimonial-card');
        const cardWidth = cards[0]?.offsetWidth || 380;
        const gap = 30;
        const scrollAmount = cardWidth + gap;
        let currentIndex = 0;
        let autoPlayInterval;
        let isPaused = false;

        // Create pagination dots
        cards.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'pagination-dot';
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            paginationDots.appendChild(dot);
        });

        // Star Animation
        function animateStars(card) {
            const stars = card.querySelectorAll('.star-rating i');
            stars.forEach((star, index) => {
                setTimeout(() => {
                    star.classList.add('active');
                }, index * 150);
            });
        }

        // Stagger Animation for Cards
        function animateCardsStagger() {
            cards.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(50px) scale(0.9)';
                setTimeout(() => {
                    card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0) scale(1)';
                    setTimeout(() => animateStars(card), 200);
                }, index * 150);
            });
        }

        // Navigation Functions
        function goToSlide(index) {
            currentIndex = index;
            testimonialsCarousel.scrollTo({
                left: index * scrollAmount,
                behavior: 'smooth'
            });
            updatePagination();
            resetAutoPlay();
        }

        function updatePagination() {
            const dots = paginationDots.querySelectorAll('.pagination-dot');
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        function updateProgress() {
            const scrollLeft = testimonialsCarousel.scrollLeft;
            const scrollWidth = testimonialsCarousel.scrollWidth - testimonialsCarousel.clientWidth;
            const progress = (scrollLeft / scrollWidth) * 100;
            progressBar.style.width = progress + '%';
        }

        // Auto-play
        function startAutoPlay() {
            autoPlayInterval = setInterval(() => {
                if (!isPaused) {
                    currentIndex = (currentIndex + 1) % cards.length;
                    goToSlide(currentIndex);
                }
            }, 5000);
        }

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }

        function pauseAutoPlay() {
            isPaused = true;
        }

        function resumeAutoPlay() {
            isPaused = false;
        }

        // Navigation Buttons
        if (testimonialNext) {
            testimonialNext.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % cards.length;
                goToSlide(currentIndex);
            });
        }

        if (testimonialPrev) {
            testimonialPrev.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + cards.length) % cards.length;
                goToSlide(currentIndex);
            });
        }

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (testimonialsCarousel.getBoundingClientRect().top < window.innerHeight && 
                testimonialsCarousel.getBoundingClientRect().bottom > 0) {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    if (e.key === 'ArrowRight') {
                        currentIndex = (currentIndex + 1) % cards.length;
                    } else {
                        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
                    }
                    goToSlide(currentIndex);
                }
            }
        });

        // Scroll Detection
        testimonialsCarousel.addEventListener('scroll', () => {
            updateProgress();
            const newIndex = Math.round(testimonialsCarousel.scrollLeft / scrollAmount);
            if (newIndex !== currentIndex) {
                currentIndex = newIndex;
                updatePagination();
                resetAutoPlay();
            }
        });

        // Touch/Swipe Support
        let isDown = false;
        let startX;
        let scrollLeft;

        testimonialsCarousel.addEventListener('mousedown', (e) => {
            isDown = true;
            testimonialsCarousel.style.cursor = 'grabbing';
            startX = e.pageX - testimonialsCarousel.offsetLeft;
            scrollLeft = testimonialsCarousel.scrollLeft;
            pauseAutoPlay();
        });

        testimonialsCarousel.addEventListener('mouseleave', () => {
            isDown = false;
            testimonialsCarousel.style.cursor = 'grab';
            resumeAutoPlay();
        });

        testimonialsCarousel.addEventListener('mouseup', () => {
            isDown = false;
            testimonialsCarousel.style.cursor = 'grab';
            resumeAutoPlay();
        });

        testimonialsCarousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialsCarousel.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialsCarousel.scrollLeft = scrollLeft - walk;
        });

        // Pause on Hover
        testimonialsCarousel.addEventListener('mouseenter', pauseAutoPlay);
        testimonialsCarousel.addEventListener('mouseleave', resumeAutoPlay);

        // Parallax Effect
        const parallaxBg = document.querySelector('.testimonials-parallax-bg');
        if (parallaxBg) {
            window.addEventListener('scroll', () => {
                const scrolled = window.pageYOffset;
                const testimonialsSection = document.querySelector('.testimonials-section');
                if (testimonialsSection) {
                    const rect = testimonialsSection.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        parallaxBg.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                }
            });
        }

        // Initialize
        testimonialsCarousel.style.cursor = 'grab';
        animateCardsStagger();
        startAutoPlay();

        // Social Proof Counter Animation
        const proofNumbers = document.querySelectorAll('.proof-number');
        const testimonialsSection = document.querySelector('.testimonials-section');
        
        if (testimonialsSection && proofNumbers.length > 0) {
            const proofObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        proofNumbers.forEach((element, index) => {
                            const target = parseFloat(element.getAttribute('data-target'));
                            const isDecimal = target % 1 !== 0;
                            let start = 0;
                            const duration = 2000;
                            const increment = target / (duration / 16);
                            
                            const timer = setInterval(() => {
                                start += increment;
                                if (start >= target) {
                                    element.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
                                    clearInterval(timer);
                                } else {
                                    element.textContent = isDecimal ? start.toFixed(1) : Math.floor(start);
                                }
                            }, 16);
                        });
                        proofObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            proofObserver.observe(testimonialsSection);
        }
    }

    // Gallery Section
    const galleryCarousel = document.querySelector('#galleryCarousel');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterChips = document.querySelectorAll('.filter-chip');
    const galleryPrev = document.querySelector('.gallery-prev');
    const galleryNext = document.querySelector('.gallery-next');
    const lightboxModal = document.querySelector('#lightboxModal');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxImage = document.querySelector('#lightboxImage');
    const lightboxTitle = document.querySelector('.lightbox-title');
    const lightboxLocation = document.querySelector('.lightbox-location');
    const currentImageSpan = document.querySelector('#currentImage');
    const totalImagesSpan = document.querySelector('#totalImages');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let currentLightboxIndex = 0;
    let visibleItems = Array.from(galleryItems);

    // Stagger Animation
    function animateGalleryItems() {
        galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100);
        });
    }

    // Filter Functionality
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Update active state
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            const filter = chip.getAttribute('data-filter');
            
            // Filter items
            galleryItems.forEach((item, index) => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(30px) scale(0.95)';
                    
                    setTimeout(() => {
                        item.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0) scale(1)';
                    }, index * 50);
                } else {
                    item.style.display = 'none';
                }
            });

            // Update visible items
            visibleItems = Array.from(galleryItems).filter(item => {
                const category = item.getAttribute('data-category');
                return filter === 'all' || category === filter;
            });
        });
    });

    // Gallery Carousel Navigation
    if (galleryCarousel && galleryPrev && galleryNext) {
        const cardWidth = galleryItems[0]?.offsetWidth || 380;
        const gap = 25;
        const scrollAmount = cardWidth + gap;
        let currentIndex = 0;

        galleryNext.addEventListener('click', () => {
            currentIndex = Math.min(currentIndex + 1, visibleItems.length - 1);
            const targetItem = visibleItems[currentIndex];
            if (targetItem) {
                targetItem.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
            }
        });

        galleryPrev.addEventListener('click', () => {
            currentIndex = Math.max(currentIndex - 1, 0);
            const targetItem = visibleItems[currentIndex];
            if (targetItem) {
                targetItem.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'end' });
            }
        });
    }

    // Lightbox Functionality
    function openLightbox(index) {
        if (!lightboxModal || !visibleItems || visibleItems.length === 0) return;
        
        currentLightboxIndex = index;
        const item = visibleItems[index];
        if (!item) return;

        const title = item.querySelector('.gallery-item-title')?.textContent || '';
        const location = item.querySelector('.gallery-item-location')?.textContent || '';
        
        // For now, use placeholder - replace with actual image src when images are added
        if (lightboxImage) {
            lightboxImage.src = '#'; // Placeholder
            lightboxImage.alt = title;
        }
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxLocation) lightboxLocation.textContent = location;
        if (currentImageSpan) currentImageSpan.textContent = index + 1;
        if (totalImagesSpan) totalImagesSpan.textContent = visibleItems.length;

        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightboxModal) {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    function navigateLightbox(direction) {
        if (!lightboxModal) return;
        if (direction === 'next') {
            currentLightboxIndex = (currentLightboxIndex + 1) % visibleItems.length;
        } else {
            currentLightboxIndex = (currentLightboxIndex - 1 + visibleItems.length) % visibleItems.length;
        }
        openLightbox(currentLightboxIndex);
    }

    // Open lightbox on gallery item click
    if (galleryItems && galleryItems.length > 0) {
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                const actualIndex = visibleItems.indexOf(item);
                if (actualIndex !== -1) {
                    openLightbox(actualIndex);
                }
            });
        });
    }

    // Lightbox controls
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => navigateLightbox('prev'));
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => navigateLightbox('next'));
    }

    // Close lightbox on background click
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });

        // Keyboard Navigation
        document.addEventListener('keydown', (e) => {
            if (lightboxModal.classList.contains('active')) {
                if (e.key === 'Escape') {
                    closeLightbox();
                } else if (e.key === 'ArrowRight') {
                    navigateLightbox('next');
                } else if (e.key === 'ArrowLeft') {
                    navigateLightbox('prev');
                }
            }
        });
    }

    // Gallery Section Animation
    const gallerySection = document.querySelector('.gallery-section');
    if (gallerySection) {
        const galleryObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateGalleryItems();
                    galleryObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        galleryObserver.observe(gallerySection);
    }

    // Touch/Swipe Support for Gallery
    if (galleryCarousel) {
        let isDown = false;
        let startX;
        let scrollLeft;

        galleryCarousel.addEventListener('mousedown', (e) => {
            isDown = true;
            galleryCarousel.style.cursor = 'grabbing';
            startX = e.pageX - galleryCarousel.offsetLeft;
            scrollLeft = galleryCarousel.scrollLeft;
        });

        galleryCarousel.addEventListener('mouseleave', () => {
            isDown = false;
            galleryCarousel.style.cursor = 'grab';
        });

        galleryCarousel.addEventListener('mouseup', () => {
            isDown = false;
            galleryCarousel.style.cursor = 'grab';
        });

        galleryCarousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - galleryCarousel.offsetLeft;
            const walk = (x - startX) * 2;
            galleryCarousel.scrollLeft = scrollLeft - walk;
        });
    }

    // Footer Particles Background
    function createParticles() {
        const particlesBg = document.getElementById('particlesBg');
        if (!particlesBg) return;

        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.5 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-particle ${Math.random() * 10 + 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesBg.appendChild(particle);
        }
    }

    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
                opacity: 0.6;
            }
            50% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8);
                opacity: 0.4;
            }
            75% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.1);
                opacity: 0.5;
            }
        }
    `;
    document.head.appendChild(style);

    createParticles();

    // Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Footer Columns Animation
    const footerColumns = document.querySelectorAll('.footer-column');
    const footerMain = document.querySelector('.footer-main');
    
    if (footerMain && footerColumns.length > 0) {
        const footerObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footerColumns.forEach((column, index) => {
                        setTimeout(() => {
                            column.classList.add('visible');
                        }, index * 150);
                    });
                    footerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        footerObserver.observe(footerMain);
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('.newsletter-input');
            const btn = newsletterForm.querySelector('.newsletter-btn');
            
            if (input.value) {
                // Animation feedback
                btn.innerHTML = '<i class="fas fa-check"></i>';
                btn.style.background = 'linear-gradient(135deg, #25d366 0%, #20ba5a 100%)';
                
                setTimeout(() => {
                    btn.innerHTML = '<span>اشترك</span><i class="fas fa-arrow-left"></i>';
                    btn.style.background = 'linear-gradient(135deg, #ff785e 0%, #ff9d8a 100%)';
                    input.value = '';
                }, 2000);
            }
        });
    }

    // Mobile Menu Toggle
    const burgerMenu = document.getElementById('burgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

    if (burgerMenu && mobileMenu) {
        burgerMenu.addEventListener('click', () => {
            burgerMenu.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = 'hidden';
        });

        if (mobileMenuClose) {
            mobileMenuClose.addEventListener('click', () => {
                closeMobileMenu();
            });
        }

        if (mobileMenuOverlay) {
            mobileMenuOverlay.addEventListener('click', () => {
                closeMobileMenu();
            });
        }

        // Close menu when clicking on a link
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }

    function closeMobileMenu() {
        if (burgerMenu) burgerMenu.classList.remove('active');
        if (mobileMenu) mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Close menu on window resize if screen becomes larger
    window.addEventListener('resize', () => {
        if (window.innerWidth > 968) {
            closeMobileMenu();
        }
    });
    } catch (error) {
        console.warn('Error in DOMContentLoaded:', error);
    }
});
})();

