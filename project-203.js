// Project 204 JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Counter Animation
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }

    // Intersection Observer for Counters
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                if (target && !element.classList.contains('counted')) {
                    element.classList.add('counted');
                    animateCounter(element, target);
                }
            }
        });
    }, observerOptions);

    // Observe all stat numbers
    const statNumbers = document.querySelectorAll('.stat-number[data-target]');
    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    // Distance values counter
    const distanceValues = document.querySelectorAll('.distance-value[data-target]');
    distanceValues.forEach(distance => {
        counterObserver.observe(distance);
        distance.addEventListener('animationend', () => {
            const target = parseInt(distance.getAttribute('data-target'));
            if (target && !distance.classList.contains('counted')) {
                distance.classList.add('counted');
                animateCounter(distance, target);
                distance.textContent = target;
            }
        });
    });

    // Scroll Indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const featuresSection = document.getElementById('features');
            if (featuresSection) {
                featuresSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Gallery Carousel
    const galleryCarousel = document.querySelector('.gallery-carousel');
    const galleryPrev = document.querySelector('.gallery-prev');
    const galleryNext = document.querySelector('.gallery-next');

    if (galleryCarousel) {
        const items = galleryCarousel.querySelectorAll('.gallery-item');
        const itemWidth = items[0]?.offsetWidth + 20; // Card width + gap
        let currentIndex = 0;

        function scrollToItem(index) {
            currentIndex = index;
            galleryCarousel.scrollTo({
                left: index * itemWidth,
                behavior: 'smooth'
            });
        }

        if (galleryNext) {
            galleryNext.addEventListener('click', () => {
                if (currentIndex < items.length - 1) {
                    scrollToItem(currentIndex + 1);
                } else {
                    scrollToItem(0);
                }
            });
        }

        if (galleryPrev) {
            galleryPrev.addEventListener('click', () => {
                if (currentIndex > 0) {
                    scrollToItem(currentIndex - 1);
                } else {
                    scrollToItem(items.length - 1);
                }
            });
        }
    }

    // Testimonials Carousel
    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    const testimonialPrev = document.querySelector('.testimonial-prev');
    const testimonialNext = document.querySelector('.testimonial-next');
    const paginationDots = document.querySelector('.pagination-dots');

    if (testimonialsCarousel) {
        const cards = testimonialsCarousel.querySelectorAll('.testimonial-card');
        const cardWidth = cards[0]?.offsetWidth + 30; // Card width + gap
        let currentIndex = 0;
        let autoPlayInterval;

        // Create pagination dots
        if (paginationDots && cards.length > 1) {
            cards.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.className = 'pagination-dot';
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                paginationDots.appendChild(dot);
            });
        }

        function goToSlide(index) {
            currentIndex = index;
            testimonialsCarousel.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth'
            });
            updatePagination();
            resetAutoPlay();
        }

        function updatePagination() {
            const dots = paginationDots.querySelectorAll('.pagination-dot');
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }

        function nextSlide() {
            currentIndex = (currentIndex + 1) % cards.length;
            goToSlide(currentIndex);
        }

        function prevSlide() {
            currentIndex = (currentIndex - 1 + cards.length) % cards.length;
            goToSlide(currentIndex);
        }

        if (testimonialNext) {
            testimonialNext.addEventListener('click', nextSlide);
        }

        if (testimonialPrev) {
            testimonialPrev.addEventListener('click', prevSlide);
        }

        function startAutoPlay() {
            autoPlayInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        }

        if (cards.length > 1) {
            startAutoPlay();
            testimonialsCarousel.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
            testimonialsCarousel.addEventListener('mouseleave', startAutoPlay);
        }
    }

    // Finance Calculator
    const propertyValueInput = document.getElementById('propertyValue');
    const downPaymentPercentInput = document.getElementById('downPaymentPercent');
    const loanDurationInput = document.getElementById('loanDuration');
    const profitRateInput = document.getElementById('profitRate');
    
    const propertyValueDisplay = document.getElementById('propertyValueDisplay');
    const downPaymentPercentDisplay = document.getElementById('downPaymentPercentDisplay');
    const downPaymentAmountDisplay = document.getElementById('downPaymentAmount');
    const loanDurationDisplay = document.getElementById('loanDurationDisplay');
    const profitRateDisplay = document.getElementById('profitRateDisplay');
    
    const monthlyInstallmentDisplay = document.getElementById('monthlyInstallment');
    const totalInstallmentsDisplay = document.getElementById('totalInstallments');
    const loanAmountDisplay = document.getElementById('loanAmount');
    const totalPaymentsDisplay = document.getElementById('totalPayments');
    const totalProfitDisplay = document.getElementById('totalProfit');
    
    // Bank Selection
    const bankCards = document.querySelectorAll('.bank-card');
    let selectedBankRate = 5.5;

    if (bankCards.length > 0) {
        bankCards.forEach(card => {
            card.addEventListener('click', function() {
                bankCards.forEach(c => c.classList.remove('selected'));
                this.classList.add('selected');
                selectedBankRate = parseFloat(this.getAttribute('data-rate'));
                if (profitRateInput) {
                    profitRateInput.value = selectedBankRate;
                    if (profitRateDisplay) {
                        profitRateDisplay.textContent = selectedBankRate.toFixed(2) + '%';
                    }
                }
                calculateLoan();
            });
        });
    }

    // Format number with Arabic formatting
    function formatNumber(num) {
        return new Intl.NumberFormat('ar-SA').format(num);
    }

    // Calculate loan
    function calculateLoan() {
        if (!propertyValueInput || !downPaymentPercentInput || !loanDurationInput || !profitRateInput) return;
        
        const propertyValue = parseFloat(propertyValueInput.value);
        const downPaymentPercent = parseFloat(downPaymentPercentInput.value);
        const loanDuration = parseFloat(loanDurationInput.value);
        const profitRate = parseFloat(profitRateInput.value);

        // Calculate down payment
        const downPayment = (propertyValue * downPaymentPercent) / 100;
        const loanAmount = propertyValue - downPayment;

        // Calculate monthly installment using Islamic finance formula
        // Monthly rate
        const monthlyRate = profitRate / 100 / 12;
        // Number of months
        const numberOfMonths = loanDuration * 12;

        // Calculate monthly installment
        let monthlyInstallment = 0;
        if (monthlyRate > 0) {
            monthlyInstallment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) / (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
        } else {
            monthlyInstallment = loanAmount / numberOfMonths;
        }

        // Calculate total payments
        const totalPayments = monthlyInstallment * numberOfMonths;
        const totalProfit = totalPayments - loanAmount;

        // Update displays
        if (propertyValueDisplay) propertyValueDisplay.textContent = formatNumber(propertyValue) + ' ريال';
        if (downPaymentPercentDisplay) downPaymentPercentDisplay.textContent = downPaymentPercent + '%';
        if (downPaymentAmountDisplay) downPaymentAmountDisplay.textContent = formatNumber(Math.round(downPayment)) + ' ريال';
        if (loanDurationDisplay) loanDurationDisplay.textContent = loanDuration + ' سنة';
        if (profitRateDisplay) profitRateDisplay.textContent = profitRate.toFixed(2) + '%';

        if (monthlyInstallmentDisplay) monthlyInstallmentDisplay.textContent = formatNumber(Math.round(monthlyInstallment));
        if (totalInstallmentsDisplay) totalInstallmentsDisplay.textContent = numberOfMonths;
        if (loanAmountDisplay) loanAmountDisplay.textContent = formatNumber(Math.round(loanAmount));
        if (totalPaymentsDisplay) totalPaymentsDisplay.textContent = formatNumber(Math.round(totalPayments));
        if (totalProfitDisplay) totalProfitDisplay.textContent = formatNumber(Math.round(totalProfit));
    }

    // Event listeners
    if (propertyValueInput) propertyValueInput.addEventListener('input', calculateLoan);
    if (downPaymentPercentInput) downPaymentPercentInput.addEventListener('input', calculateLoan);
    if (loanDurationInput) loanDurationInput.addEventListener('input', calculateLoan);
    if (profitRateInput) profitRateInput.addEventListener('input', calculateLoan);

    // Initial calculation
    calculateLoan();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add particles to header
    const particlesContainer = document.querySelector('.project-particles');
    if (particlesContainer) {
        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(212, 175, 55, 0.6);
                border-radius: 50%;
                box-shadow: 0 0 10px rgba(212, 175, 55, 0.5);
                top: ${Math.random() * 100}%;
                right: ${Math.random() * 100}%;
                animation: float-particle ${10 + Math.random() * 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }
});

