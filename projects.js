// Projects Page JavaScript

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

    // Parallax Effect
    const headerBg = document.querySelector('.projects-header-bg');
    if (headerBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxSpeed = 0.5;
            headerBg.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
        });
    }

    // Particles Animation
    function createHeaderParticles() {
        const particlesContainer = document.querySelector('.projects-particles');
        if (!particlesContainer) return;

        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'header-particle';
            particle.style.cssText = `
                position: absolute;
                width: ${Math.random() * 5 + 2}px;
                height: ${Math.random() * 5 + 2}px;
                background: rgba(255, 215, 0, ${Math.random() * 0.6 + 0.2});
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float-particle-header ${Math.random() * 15 + 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // Add particle animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-particle-header {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.3;
            }
            25% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1.3);
                opacity: 0.7;
            }
            50% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(0.9);
                opacity: 0.5;
            }
            75% {
                transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) scale(1.2);
                opacity: 0.6;
            }
        }
    `;
    document.head.appendChild(style);

    createHeaderParticles();

    // Counter Animation for Badge
    const badgeNumber = document.querySelector('.badge-number');
    if (badgeNumber) {
        const target = parseInt(badgeNumber.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                badgeNumber.textContent = target;
                clearInterval(timer);
            } else {
                badgeNumber.textContent = Math.floor(current);
            }
        }, 30);
    }

    // 3D Tilt Effect for Cards
    const featureCards = document.querySelectorAll('.project-feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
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

    // Countdown Timer
    function updateCountdown() {
        const countdownElement = document.getElementById('countdown');
        if (!countdownElement) return;

        let hours = 5;
        let minutes = 0;
        let seconds = 0;

        const timer = setInterval(() => {
            if (seconds > 0) {
                seconds--;
            } else if (minutes > 0) {
                minutes--;
                seconds = 59;
            } else if (hours > 0) {
                hours--;
                minutes = 59;
                seconds = 59;
            } else {
                clearInterval(timer);
            }

            const h = String(hours).padStart(2, '0');
            const m = String(minutes).padStart(2, '0');
            const s = String(seconds).padStart(2, '0');
            countdownElement.textContent = `${h}:${m}:${s}`;
        }, 1000);
    }

    updateCountdown();

    // Scroll to Content
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const contentSection = document.querySelector('.projects-content-section');
            if (contentSection) {
                contentSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Ripple Effect on Cards
    featureCards.forEach(card => {
        card.addEventListener('click', function(e) {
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
                background: rgba(255, 255, 255, 0.3);
                left: ${x}px;
                top: ${y}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Show cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    featureCards.forEach(card => {
        cardObserver.observe(card);
    });

    // Filters Functionality
    const filterDropdowns = document.querySelectorAll('.filter-dropdown-wrapper');
    const filterButtons = document.querySelectorAll('.filter-dropdown-btn');
    const filterOptions = document.querySelectorAll('.filter-option');
    const viewToggles = document.querySelectorAll('.view-toggle');
    const searchInput = document.getElementById('projectSearch');
    const voiceSearchBtn = document.querySelector('.voice-search-btn');
    const activeFiltersContainer = document.getElementById('activeFilters');
    const filterPillsContainer = document.getElementById('filterPills');
    const clearAllBtn = document.getElementById('clearAllFilters');
    const projectsCount = document.querySelector('.count-number');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    let activeFilters = {};
    let currentView = 'list';

    // Counter Animation
    if (projectsCount) {
        const target = parseInt(projectsCount.getAttribute('data-target'));
        let current = 0;
        const increment = target / 30;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                projectsCount.textContent = target;
                clearInterval(timer);
            } else {
                projectsCount.textContent = Math.floor(current);
            }
        }, 50);
    }

    // Price Range Slider
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', (e) => {
            const value = parseInt(e.target.value);
            priceValue.textContent = value.toLocaleString('ar-SA') + ' ريال';
        });
    }

    // Dropdown Toggle
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const wrapper = btn.closest('.filter-dropdown-wrapper');
            const menu = wrapper.querySelector('.filter-dropdown-menu');
            
            // Close other dropdowns
            filterDropdowns.forEach(d => {
                if (d !== wrapper) {
                    d.querySelector('.filter-dropdown-menu').classList.remove('active');
                    d.querySelector('.filter-dropdown-btn').classList.remove('active');
                }
            });

            // Toggle current dropdown
            menu.classList.toggle('active');
            btn.classList.toggle('active');
        });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.filter-dropdown-wrapper')) {
            filterDropdowns.forEach(d => {
                d.querySelector('.filter-dropdown-menu').classList.remove('active');
                d.querySelector('.filter-dropdown-btn').classList.remove('active');
            });
        }
    });

    // Filter Option Selection
    filterOptions.forEach(option => {
        option.addEventListener('click', function() {
            const wrapper = this.closest('.filter-dropdown-wrapper');
            const btn = wrapper.querySelector('.filter-dropdown-btn');
            const filterType = btn.getAttribute('data-filter');
            const value = this.getAttribute('data-value');
            const label = this.querySelector('span').textContent;

            // Remove active from siblings
            wrapper.querySelectorAll('.filter-option').forEach(opt => {
                opt.classList.remove('active');
            });

            // Add active to clicked
            this.classList.add('active');

            // Update button label
            btn.querySelector('.filter-label').textContent = label;

            // Store filter
            if (value && value !== 'all-prices' && value !== 'all-neighborhoods') {
                activeFilters[filterType] = { value, label };
            } else {
                delete activeFilters[filterType];
            }

            updateActiveFilters();
            updateFilterCount();
        });
    });

    // View Toggle
    viewToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            viewToggles.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentView = this.getAttribute('data-view');
            
            // Add animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Search Functionality
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            const query = e.target.value.trim();

            if (query.length > 0) {
                searchTimeout = setTimeout(() => {
                    showSearchSuggestions(query);
                }, 300);
            } else {
                hideSearchSuggestions();
            }
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim().length > 0) {
                showSearchSuggestions(searchInput.value.trim());
            }
        });
    }

    function showSearchSuggestions(query) {
        const suggestions = document.getElementById('searchSuggestions');
        if (!suggestions) return;

        // Mock suggestions - replace with actual data
        const mockSuggestions = [
            { text: 'مشروع GAZAL 178', type: 'project' },
            { text: 'حي الريان', type: 'neighborhood' },
            { text: 'مشروع النور', type: 'project' },
            { text: 'حي السندس', type: 'neighborhood' }
        ].filter(item => 
            item.text.toLowerCase().includes(query.toLowerCase())
        );

        suggestions.innerHTML = '';
        
        if (mockSuggestions.length > 0) {
            mockSuggestions.forEach(item => {
                const suggestion = document.createElement('div');
                suggestion.className = 'suggestion-item';
                suggestion.innerHTML = `
                    <i class="fas fa-${item.type === 'project' ? 'building' : 'map-marker-alt'}"></i>
                    <span>${item.text}</span>
                `;
                suggestion.addEventListener('click', () => {
                    searchInput.value = item.text;
                    hideSearchSuggestions();
                });
                suggestions.appendChild(suggestion);
            });
            suggestions.classList.add('active');
        } else {
            hideSearchSuggestions();
        }
    }

    function hideSearchSuggestions() {
        const suggestions = document.getElementById('searchSuggestions');
        if (suggestions) {
            suggestions.classList.remove('active');
        }
    }

    // Voice Search
    if (voiceSearchBtn) {
        voiceSearchBtn.addEventListener('click', function() {
            if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
                alert('المتصفح لا يدعم البحث الصوتي');
                return;
            }

            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.lang = 'ar-SA';
            recognition.continuous = false;
            recognition.interimResults = false;

            this.classList.add('recording');

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                searchInput.value = transcript;
                this.classList.remove('recording');
            };

            recognition.onerror = () => {
                this.classList.remove('recording');
            };

            recognition.onend = () => {
                this.classList.remove('recording');
            };

            recognition.start();
        });
    }

    // Update Active Filters Display
    function updateActiveFilters() {
        filterPillsContainer.innerHTML = '';
        const filterCount = Object.keys(activeFilters).length;

        if (filterCount > 0) {
            clearAllBtn.style.display = 'flex';
            document.querySelector('.filter-count-badge').textContent = filterCount;

            Object.entries(activeFilters).forEach(([type, data]) => {
                const pill = document.createElement('div');
                pill.className = 'filter-pill';
                pill.innerHTML = `
                    <i class="fas fa-${getFilterIcon(type)}"></i>
                    <span>${data.label}</span>
                    <button class="filter-pill-remove" data-filter="${type}">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                pill.querySelector('.filter-pill-remove').addEventListener('click', () => {
                    removeFilter(type);
                });

                filterPillsContainer.appendChild(pill);
            });
        } else {
            clearAllBtn.style.display = 'none';
            document.querySelector('.filter-count-badge').textContent = '0';
        }
    }

    function getFilterIcon(type) {
        const icons = {
            sort: 'sort-amount-up',
            price: 'wallet',
            neighborhood: 'map-marker-alt'
        };
        return icons[type] || 'filter';
    }

    function removeFilter(type) {
        delete activeFilters[type];
        
        // Reset dropdown
        const wrapper = document.querySelector(`[data-filter="${type}"]`).closest('.filter-dropdown-wrapper');
        const btn = wrapper.querySelector('.filter-dropdown-btn');
        const defaultOption = wrapper.querySelector('.filter-option[data-value*="all"]') || 
                             wrapper.querySelector('.filter-option').firstElementChild;
        
        if (defaultOption) {
            wrapper.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('active'));
            defaultOption.classList.add('active');
            btn.querySelector('.filter-label').textContent = defaultOption.querySelector('span').textContent;
        }

        updateActiveFilters();
        updateFilterCount();
    }

    // Clear All Filters
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            activeFilters = {};
            
            // Reset all dropdowns
            filterDropdowns.forEach(wrapper => {
                const btn = wrapper.querySelector('.filter-dropdown-btn');
                const defaultOption = wrapper.querySelector('.filter-option[data-value*="all"]') || 
                                     wrapper.querySelector('.filter-option');
                
                if (defaultOption) {
                    wrapper.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('active'));
                    defaultOption.classList.add('active');
                    btn.querySelector('.filter-label').textContent = defaultOption.querySelector('span').textContent;
                }
            });

            updateActiveFilters();
            updateFilterCount();
        });
    }

    function updateFilterCount() {
        const count = Object.keys(activeFilters).length;
        document.querySelector('.filter-count-badge').textContent = count;
    }

    // Ripple Effect on Buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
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
                background: rgba(255, 255, 255, 0.3);
                left: ${x}px;
                top: ${y}px;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Projects Grid Functionality
    const projectCards = document.querySelectorAll('.project-card-item');
    const projectsGrid = document.getElementById('projectsGrid');

    // Staggered Animation for Cards
    if (projectsGrid && projectCards.length > 0) {
        const gridObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    projectCards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('visible');
                        }, index * 50);
                    });
                    gridObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        gridObserver.observe(projectsGrid);
    }

    // Favorite Button
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const icon = this.querySelector('i');
            
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                icon.classList.remove('fas');
                icon.classList.add('far');
                
                // Animation
                this.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            } else {
                this.classList.add('active');
                icon.classList.remove('far');
                icon.classList.add('fas');
                
                // Celebration animation
                this.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 300);
            }
        });
    });

    // Share Button
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Share functionality
            if (navigator.share) {
                navigator.share({
                    title: 'مشروع عقاري - شركة الغزالي',
                    text: 'اكتشف هذا المشروع الرائع',
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(window.location.href);
                this.style.background = '#25d366';
                this.style.color = 'white';
                setTimeout(() => {
                    this.style.background = '';
                    this.style.color = '';
                }, 2000);
            }
        });
    });

    // Compare Button
    const compareButtons = document.querySelectorAll('.compare-btn');
    let comparedProjects = [];

    compareButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.project-card-item');
            const projectName = card.querySelector('.project-name').textContent;
            
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                comparedProjects = comparedProjects.filter(p => p !== projectName);
            } else {
                if (comparedProjects.length < 3) {
                    this.classList.add('active');
                    comparedProjects.push(projectName);
                } else {
                    alert('يمكنك مقارنة 3 مشاريع كحد أقصى');
                }
            }
        });
    });

    // Price Counter Animation
    const priceValues = document.querySelectorAll('.price-value');
    priceValues.forEach(priceEl => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(priceEl.getAttribute('data-price'));
                    let current = 0;
                    const increment = target / 30;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            priceEl.textContent = target.toLocaleString('ar-SA');
                            clearInterval(timer);
                        } else {
                            priceEl.textContent = Math.floor(current).toLocaleString('ar-SA');
                        }
                    }, 30);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(priceEl);
    });

    // Card Click - Navigate to Details
    projectCards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.quick-action-btn') && !e.target.closest('.project-details-btn')) {
                const detailsBtn = this.querySelector('.project-details-btn');
                if (detailsBtn) {
                    detailsBtn.click();
                }
            }
        });
    });

    // Image Zoom on Hover
    projectCards.forEach(card => {
        const imageWrapper = card.querySelector('.project-card-image-wrapper');
        if (imageWrapper) {
            card.addEventListener('mousemove', function(e) {
                const rect = imageWrapper.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                
                // Could add zoom effect here if image exists
            });
        }
    });
});

