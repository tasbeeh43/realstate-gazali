// Gallery Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Add more golden particles dynamically
    const particlesContainer = document.querySelector('.golden-particles');
    if (particlesContainer) {
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'gold-particle';
            particle.style.cssText = `
                position: absolute;
                width: 6px;
                height: 6px;
                background: rgba(255, 215, 0, 0.8);
                border-radius: 50%;
                box-shadow: 0 0 15px rgba(255, 215, 0, 0.6);
                top: ${Math.random() * 100}%;
                right: ${Math.random() * 100}%;
                animation: float-particle-gold ${15 + Math.random() * 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // Add more twinkling stars
    const starsContainer = document.querySelector('.twinkling-stars');
    if (starsContainer) {
        for (let i = 0; i < 8; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.cssText = `
                position: absolute;
                width: ${3 + Math.random() * 3}px;
                height: ${3 + Math.random() * 3}px;
                background: rgba(255, 215, 0, 0.8);
                border-radius: 50%;
                box-shadow: 0 0 10px rgba(255, 215, 0, 0.6);
                top: ${Math.random() * 100}%;
                right: ${Math.random() * 100}%;
                animation: twinkle ${2 + Math.random() * 2}s infinite ease-in-out;
                animation-delay: ${Math.random() * 2}s;
            `;
            starsContainer.appendChild(star);
        }
    }

    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('.gallery-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.5);
                left: ${x}px;
                top: ${y}px;
                transform: scale(0);
                animation: ripple-animation 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Gallery Carousel Functionality
    const carousel = document.getElementById('galleryCarousel');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const scrollbarThumb = document.querySelector('.scrollbar-thumb');

    if (carousel && prevBtn && nextBtn) {
        const itemWidth = 380 + 25; // width + gap
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;

        // Update scrollbar
        function updateScrollbar() {
            const scrollPercentage = (carousel.scrollLeft / maxScroll) * 100;
            const thumbWidth = (carousel.clientWidth / carousel.scrollWidth) * 100;
            scrollbarThumb.style.width = `${thumbWidth}%`;
            scrollbarThumb.style.right = `${scrollPercentage}%`;
        }

        // Navigation buttons
        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -itemWidth, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: itemWidth, behavior: 'smooth' });
        });

        // Scroll event
        carousel.addEventListener('scroll', updateScrollbar);
        updateScrollbar();

        // Touch/swipe support
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    }

    // Filter Buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    const categoryButtons = document.querySelectorAll('.filter-btn-secondary');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('filter-btn-active'));
            this.classList.add('filter-btn-active');
        });
    });

    categoryButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            categoryButtons.forEach(b => b.classList.remove('filter-btn-secondary-active'));
            this.classList.add('filter-btn-secondary-active');
        });
    });

    // View Toggle
    const viewButtons = document.querySelectorAll('.view-btn');
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            viewButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Favorite Button
    const favoriteButtons = document.querySelectorAll('.favorite-btn, .grid-favorite-btn');
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            if (this.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
            }
        });
    });

    // Lightbox functionality (basic)
    const galleryItems = document.querySelectorAll('.gallery-image-wrapper');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.gallery-image');
            if (img) {
                // Create lightbox
                const lightbox = document.createElement('div');
                lightbox.className = 'lightbox';
                lightbox.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.95);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                    animation: fadeIn 0.3s ease;
                `;

                const lightboxImg = document.createElement('img');
                lightboxImg.src = img.src;
                lightboxImg.style.cssText = `
                    max-width: 90%;
                    max-height: 90%;
                    object-fit: contain;
                    border-radius: 12px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                `;

                const closeBtn = document.createElement('button');
                closeBtn.innerHTML = '<i class="fas fa-times"></i>';
                closeBtn.style.cssText = `
                    position: absolute;
                    top: 20px;
                    right: 20px;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.2);
                    border: 2px solid white;
                    color: white;
                    font-size: 24px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                `;

                closeBtn.addEventListener('mouseenter', function() {
                    this.style.background = 'rgba(255, 215, 0, 0.3)';
                    this.style.borderColor = '#ff785e';
                });

                closeBtn.addEventListener('click', () => {
                    lightbox.style.animation = 'fadeOut 0.3s ease';
                    setTimeout(() => lightbox.remove(), 300);
                });

                lightbox.appendChild(lightboxImg);
                lightbox.appendChild(closeBtn);
                document.body.appendChild(lightbox);

                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox) {
                        lightbox.style.animation = 'fadeOut 0.3s ease';
                        setTimeout(() => lightbox.remove(), 300);
                    }
                });
            }
        });
    });

    // Add lightbox animations
    const lightboxStyle = document.createElement('style');
    lightboxStyle.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(lightboxStyle);
});

