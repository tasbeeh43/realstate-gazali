// Districts Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Project Counter Animation
    const projectCounter = document.querySelector('.project-counter');
    if (projectCounter) {
        const target = parseInt(projectCounter.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const duration = 2000; // 2 seconds
        const stepTime = duration / 50;

        const counterInterval = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counterInterval);
            }
            projectCounter.textContent = Math.floor(current);
        }, stepTime);
    }

    // Add more particles dynamically
    const particlesContainer = document.querySelector('.districts-particles');
    if (particlesContainer) {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'gold-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255, 215, 0, 0.6);
                border-radius: 50%;
                box-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
                top: ${Math.random() * 100}%;
                right: ${Math.random() * 100}%;
                animation: float-particle ${10 + Math.random() * 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // Add map icon animation for strategic locations badge
    const strategicBadge = document.querySelector('.district-badge:first-child');
    if (strategicBadge) {
        const mapIcon = document.createElement('i');
        mapIcon.className = 'fas fa-map';
        mapIcon.style.cssText = `
            position: absolute;
            top: -15px;
            left: 20px;
            font-size: 24px;
            color: rgba(255, 215, 0, 0.6);
            animation: map-pulse 2s infinite;
            pointer-events: none;
        `;
        strategicBadge.appendChild(mapIcon);
    }

    // Add CSS for map pulse animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes map-pulse {
            0%, 100% {
                transform: scale(1);
                opacity: 0.6;
            }
            50% {
                transform: scale(1.2);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
});



