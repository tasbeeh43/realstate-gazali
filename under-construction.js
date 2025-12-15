// Under Construction Page JavaScript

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
            }
        });
    }, observerOptions);

    // Observe all stat numbers
    const statNumbers = document.querySelectorAll('.construction-stat-item .stat-number');
    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });

    // Progress Bar Animation
    const progressBar = document.querySelector('.progress-bar-fill');
    if (progressBar) {
        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progress = parseInt(entry.target.getAttribute('data-progress'));
                    setTimeout(() => {
                        entry.target.style.width = progress + '%';
                    }, 500);
                }
            });
        }, observerOptions);
        
        progressObserver.observe(progressBar);
    }

    // Parallax Effect
    const heroBg = document.querySelector('.construction-hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            heroBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Particles Animation
    function createConstructionParticles() {
        const particlesContainer = document.querySelector('.construction-particles');
        if (!particlesContainer) return;

        const particleCount = 40;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'construction-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 5 + 2}px;
                height: ${Math.random() * 5 + 2}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.4 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-construction-particle ${Math.random() * 20 + 15}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }

        // Add particle animation CSS
        if (!document.getElementById('construction-particle-style')) {
            const style = document.createElement('style');
            style.id = 'construction-particle-style';
            style.textContent = `
                @keyframes float-construction-particle {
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

    createConstructionParticles();

    // Construction Projects Data
    const constructionProjectsData = [
        {
            id: 1,
            name: "مشروع النور",
            location: "حي الصفا",
            progress: 75,
            units: 20,
            status: "under-construction",
            price: 850000,
            completion: "2025 Q2"
        },
        {
            id: 2,
            name: "مشروع الأمل",
            location: "حي الريان",
            progress: 60,
            units: 15,
            status: "under-construction",
            price: 900000,
            completion: "2025 Q3"
        },
        {
            id: 3,
            name: "مشروع المستقبل",
            location: "حي السندس",
            progress: 45,
            units: 18,
            status: "under-construction",
            price: 800000,
            completion: "2025 Q4"
        }
    ];

    // Render Construction Projects
    function renderConstructionProjects() {
        const grid = document.getElementById('constructionProjectsGrid');
        if (!grid) return;

        grid.innerHTML = constructionProjectsData.map(project => `
            <div class="construction-project-card">
                <div class="project-card-image">
                    <div class="project-image-placeholder">
                        <i class="fas fa-building"></i>
                    </div>
                    <div class="project-progress-overlay">
                        <div class="overlay-progress-bar" style="width: ${project.progress}%"></div>
                    </div>
                </div>
                <div class="project-card-content">
                    <h3 class="project-name">${project.name}</h3>
                    <div class="project-info">
                        <div class="info-item">
                            <i class="fas fa-calendar"></i>
                            <span>${project.completion}</span>
                        </div>
                    </div>
                    <div class="project-actions">
                        <a href="contact.html" class="btn-view-project">احجز الآن</a>
                        <a href="tel:0509509022" class="btn-call-project">
                            <i class="fas fa-phone"></i>
                        </a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderConstructionProjects();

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
});

