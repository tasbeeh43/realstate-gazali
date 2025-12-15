// Sold Projects Page JavaScript

document.addEventListener('DOMContentLoaded', () => {
    // Sticky Navbar
    const navbar = document.querySelector('.sticky-navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Animated Counters
    function animateCounter(element, target, suffix = '', duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current) + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
                // Add pulse effect when counter reaches target
                element.classList.add('counter-complete');
                setTimeout(() => {
                    element.classList.remove('counter-complete');
                }, 500);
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
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-target'));
                const suffix = entry.target.getAttribute('data-suffix') || '';
                animateCounter(entry.target, target, suffix);
                
                // Add confetti effect
                createConfetti(entry.target);
            }
        });
    }, observerOptions);

    // Observe all stat numbers
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });

    // Confetti Effect
    function createConfetti(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#ff785e', '#ff9d8a', '#fff', '#ff6b6b', '#4ecdc4'];
        const confettiCount = 20;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                pointer-events: none;
                z-index: 10000;
                border-radius: 50%;
                animation: confetti-fall ${1 + Math.random() * 2}s ease-out forwards;
            `;
            document.body.appendChild(confetti);

            setTimeout(() => {
                confetti.remove();
            }, 3000);
        }

        // Add CSS for confetti animation
        if (!document.getElementById('confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes confetti-fall {
                    0% {
                        transform: translate(0, 0) rotate(0deg);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${(Math.random() - 0.5) * 200}px, ${window.innerHeight}px) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Parallax Effect for Header
    const headerBg = document.querySelector('.sold-header-bg');
    if (headerBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            headerBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Particles Animation
    function createParticles() {
        const particlesContainer = document.querySelector('.sold-particles');
        if (!particlesContainer) return;

        const particleCount = 50;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.6 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-particle ${Math.random() * 20 + 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }

        // Add particle animation CSS
        if (!document.getElementById('particle-style')) {
            const style = document.createElement('style');
            style.id = 'particle-style';
            style.textContent = `
                @keyframes float-particle {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                        opacity: 0.3;
                    }
                    25% {
                        transform: translate(${Math.random() * 50}px, ${Math.random() * 50}px) scale(1.2);
                        opacity: 0.6;
                    }
                    50% {
                        transform: translate(${Math.random() * 100}px, ${Math.random() * 100}px) scale(0.8);
                        opacity: 0.4;
                    }
                    75% {
                        transform: translate(${Math.random() * 75}px, ${Math.random() * 75}px) scale(1.1);
                        opacity: 0.5;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createParticles();

    // Magnetic Effect for Cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            const rotateX = (y / rect.height) * 10;
            const rotateY = (x / rect.width) * -10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });


    // Progress Bar
    const progressBar = document.querySelector('.progress-fill');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    // Staggered Animation for Cards
    const cards = document.querySelectorAll('.stat-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Icon Particle Effects on Hover
    statCards.forEach(card => {
        const iconWrapper = card.querySelector('.stat-icon-wrapper');
        if (iconWrapper) {
            card.addEventListener('mouseenter', () => {
                createIconParticles(iconWrapper);
            });
        }
    });

    function createIconParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const particleCount = 10;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            const angle = (Math.PI * 2 * i) / particleCount;
            const distance = 30 + Math.random() * 20;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;

            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: rgba(255, 215, 0, 0.8);
                border-radius: 50%;
                left: ${centerX}px;
                top: ${centerY}px;
                pointer-events: none;
                z-index: 10000;
                animation: icon-particle-move 0.8s ease-out forwards;
            `;
            document.body.appendChild(particle);

            setTimeout(() => {
                particle.style.left = x + 'px';
                particle.style.top = y + 'px';
            }, 10);

            setTimeout(() => {
                particle.remove();
            }, 800);
        }

        // Add particle animation CSS
        if (!document.getElementById('icon-particle-style')) {
            const style = document.createElement('style');
            style.id = 'icon-particle-style';
            style.textContent = `
                @keyframes icon-particle-move {
                    0% {
                        transform: scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Number Morphing Effect
    function addNumberMorphing() {
        const numbers = document.querySelectorAll('.stat-number');
        numbers.forEach(number => {
            number.addEventListener('animationend', () => {
                number.style.animation = 'number-morph 0.3s ease-out';
                setTimeout(() => {
                    number.style.animation = '';
                }, 300);
            });
        });

        if (!document.getElementById('number-morph-style')) {
            const style = document.createElement('style');
            style.id = 'number-morph-style';
            style.textContent = `
                @keyframes number-morph {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.2);
                    }
                }
                .counter-complete {
                    animation: number-morph 0.3s ease-out;
                }
            `;
            document.head.appendChild(style);
        }
    }

    addNumberMorphing();

    // Text Reveal Animation
    function revealText() {
        const texts = document.querySelectorAll('.sold-header-description, .stat-label');
        texts.forEach((text, index) => {
            text.style.opacity = '0';
            text.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                text.style.transition = 'all 0.6s ease-out';
                text.style.opacity = '1';
                text.style.transform = 'translateY(0)';
            }, 800 + index * 100);
        });
    }

    revealText();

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

    // Sold Projects Data
    const soldProjectsData = [
        {
            id: 1,
            name: "مشروع كيان 130",
            location: "حي الزهراء",
            year: 2023,
            units: 14,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
            price: 780000,
            rooms: "2-4",
            area: "120-180"
        },
        {
            id: 2,
            name: "مشروع كيان 125",
            location: "حي السندس",
            year: 2023,
            units: 10,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
            price: 750000,
            rooms: "2-3",
            area: "100-150"
        },
        {
            id: 3,
            name: "مشروع كيان 120",
            location: "حي الصفا",
            year: 2024,
            units: 8,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
            price: 850000,
            rooms: "3-4",
            area: "150-200"
        },
        {
            id: 4,
            name: "مشروع كيان 115",
            location: "حي الريان",
            year: 2024,
            units: 12,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop",
            price: 800000,
            rooms: "2-4",
            area: "130-180"
        },
        {
            id: 5,
            name: "مشروع كيان 150",
            location: "حي الريان",
            year: 2021,
            units: 12,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&h=600&fit=crop",
            price: 720000,
            rooms: "2-3",
            area: "110-160"
        },
        {
            id: 6,
            name: "مشروع كيان 145",
            location: "حي البوادي",
            year: 2022,
            units: 10,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop",
            price: 760000,
            rooms: "2-4",
            area: "120-170"
        },
        {
            id: 7,
            name: "مشروع كيان 140",
            location: "حي السلامة",
            year: 2022,
            units: 16,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop",
            price: 780000,
            rooms: "3-5",
            area: "140-220"
        },
        {
            id: 8,
            name: "مشروع كيان 135",
            location: "حي النعيم",
            year: 2023,
            units: 6,
            status: "completed",
            image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop",
            price: 900000,
            rooms: "4-5",
            area: "180-250"
        }
    ];

    // Render Projects
    function renderProjects(projects = soldProjectsData) {
        const grid = document.getElementById('soldProjectsGrid');
        if (!grid) return;

        grid.innerHTML = projects.map(project => `
            <div class="sold-project-card" data-status="${project.status}" data-year="${project.year}" data-units="${project.units}">
                <div class="project-card-image-container">
                    <div class="project-image-wrapper">
                        <img src="${project.image}" alt="${project.name}" class="project-image" loading="lazy">
                        <div class="image-overlay-gradient"></div>
                    </div>
                    <div class="project-status-badge status-${project.status}">
                        <i class="fas fa-check-circle"></i>
                        <span>مكتمل</span>
                    </div>
                    <div class="project-sold-badge">
                        <i class="fas fa-trophy"></i>
                        <span>مباع</span>
                    </div>
                    <div class="project-quick-actions">
                        <button class="quick-action-btn favorite-btn" aria-label="إضافة للمفضلة">
                            <i class="far fa-heart"></i>
                        </button>
                        <button class="quick-action-btn share-btn" aria-label="مشاركة">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="project-card-content">
                    <h3 class="project-name">${project.name}</h3>
                    <div class="project-location">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${project.location}</span>
                    </div>
                    <div class="project-info-grid">
                        <div class="project-info-item">
                            <i class="fas fa-check-circle"></i>
                            <div class="info-content">
                                <span class="info-label">الحالة</span>
                                <span class="info-value">مكتمل ${project.year}</span>
                            </div>
                        </div>
                        <div class="project-info-item">
                            <i class="fas fa-home"></i>
                            <div class="info-content">
                                <span class="info-label">الوحدات</span>
                                <span class="info-value">${project.units} وحدة</span>
                            </div>
                        </div>
                    </div>
                    <div class="project-details">
                        <div class="detail-item">
                            <i class="fas fa-bed"></i>
                            <span>${project.rooms} غرف</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-ruler-combined"></i>
                            <span>${project.area} م²</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-coins"></i>
                            <span>يبدأ من ${project.price.toLocaleString()} ريال</span>
                        </div>
                    </div>
                    <div class="project-card-footer">
                        <a href="tel:0509509022" class="btn-call-now">
                            <i class="fas fa-phone"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');

        // Add event listeners
        attachCardEventListeners();
    }

    // Attach Event Listeners
    function attachCardEventListeners() {
        // Favorite buttons
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                btn.classList.toggle('active');
                const icon = btn.querySelector('i');
                icon.classList.toggle('far');
                icon.classList.toggle('fas');
            });
        });

        // Share buttons
        document.querySelectorAll('.share-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                // Share functionality
                if (navigator.share) {
                    navigator.share({
                        title: 'مشروع عقاري',
                        text: 'اكتشف هذا المشروع الرائع',
                        url: window.location.href
                    });
                }
            });
        });
    }

    // Filter Functionality
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', () => {
            filterChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            
            const filter = chip.getAttribute('data-filter');
            let filteredProjects = soldProjectsData;
            
            if (filter !== 'all') {
                filteredProjects = soldProjectsData.filter(p => p.status === filter);
            }
            
            renderProjects(filteredProjects);
        });
    });

    // Sort Functionality
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const sortValue = sortSelect.value;
            let sortedProjects = [...soldProjectsData];
            
            switch(sortValue) {
                case 'newest':
                    sortedProjects.sort((a, b) => b.year - a.year);
                    break;
                case 'oldest':
                    sortedProjects.sort((a, b) => a.year - b.year);
                    break;
                case 'units':
                    sortedProjects.sort((a, b) => b.units - a.units);
                    break;
            }
            
            renderProjects(sortedProjects);
        });
    }

    // Initial Render
    renderProjects();

    // Testimonials Data
    const testimonialsData = [
        {
            id: 1,
            name: "أبو عبدالله الزهراني",
            project: "مشروع 125",
            rating: 5,
            text: "الإفراغ الفوري وفر علي الكثير من الوقت والجهد. التعامل كان راقي ومحترف.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            verified: true,
            date: "منذ 6 أشهر",
            unit: "شقة 3 غرف"
        },
        {
            id: 2,
            name: "م. سارة العتيبي",
            project: "مشروع 120",
            rating: 5,
            text: "جودة البناء والتشطيبات فاقت توقعاتي. الموقع ممتاز والخدمات متكاملة. شكراً لفريق الغزالي.",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
            verified: true,
            date: "منذ 4 أشهر",
            unit: "شقة 4 غرف"
        },
        {
            id: 3,
            name: "أبو محمد الغامدي",
            project: "مشروع 115",
            rating: 5,
            text: "تجربة ممتازة من البداية للنهاية. الفريق محترف والتسليم كان في الموعد المحدد. أنصح الجميع بالتعامل مع الغزالي.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
            verified: true,
            date: "منذ 8 أشهر",
            unit: "شقة 2 غرف"
        },
        {
            id: 4,
            name: "أحمد السالم",
            project: "مشروع 130",
            rating: 5,
            text: "الخدمة كانت استثنائية من أول زيارة. فريق محترف ومتابعة ممتازة. الوحدة فاقت التوقعات.",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            verified: true,
            date: "منذ 3 أشهر",
            unit: "شقة 3 غرف"
        },
        {
            id: 5,
            name: "فاطمة القحطاني",
            project: "مشروع 140",
            rating: 5,
            text: "أفضل قرار اتخذته. الجودة عالية والسعر مناسب. التوصيل كان في الوقت المحدد تماماً.",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            verified: true,
            date: "منذ 5 أشهر",
            unit: "شقة 4 غرف"
        }
    ];

    // Render Testimonials
    function renderTestimonials() {
        const grid = document.getElementById('testimonialsGrid');
        if (!grid) return;

        // Show only first 3 testimonials in grid layout
        const displayedTestimonials = testimonialsData.slice(0, 3);

        grid.innerHTML = displayedTestimonials.map((testimonial, index) => `
            <div class="testimonial-card" data-index="${index}">
                <div class="testimonial-avatar-wrapper">
                    <div class="testimonial-avatar-placeholder">
                        <i class="fas fa-user"></i>
                    </div>
                </div>
                <div class="testimonial-rating">
                    ${Array(testimonial.rating).fill(0).map((_, i) => `<i class="fas fa-star star-filled" style="--star-index: ${i}"></i>`).join('')}
                </div>
                <div class="testimonial-text">
                    <p>"${testimonial.text}"</p>
                </div>
                <div class="testimonial-meta">
                    <div class="testimonial-name">${testimonial.name}</div>
                    <div class="testimonial-project">${testimonial.project}</div>
                </div>
            </div>
        `).join('');

        // Add stagger animation
        const cards = grid.querySelectorAll('.testimonial-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
        });
    }

    // Render testimonials on load
    renderTestimonials();

    // Create Testimonials Particles
    function createTestimonialsParticles() {
        const particlesContainer = document.querySelector('.testimonials-particles');
        if (!particlesContainer) return;

        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'testimonial-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 4 + 2}px;
                height: ${Math.random() * 4 + 2}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.4 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-testimonial-particle ${Math.random() * 20 + 15}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }

        // Add particle animation CSS
        if (!document.getElementById('testimonial-particle-style')) {
            const style = document.createElement('style');
            style.id = 'testimonial-particle-style';
            style.textContent = `
                @keyframes float-testimonial-particle {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                        opacity: 0.3;
                    }
                    25% {
                        transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2);
                        opacity: 0.5;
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
        }
    }

    createTestimonialsParticles();
});

