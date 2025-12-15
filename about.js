// About Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Animate statistics counter
    const statNumbers = document.querySelectorAll('.about-stat-number');
    
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    };

    // Intersection Observer for statistics
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const aboutStatsSection = document.querySelector('.about-stats-section');
    if (aboutStatsSection) {
        statsObserver.observe(aboutStatsSection);
    }

    // Video Play Button
    const playBtn = document.querySelector('.about-play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', function() {
            // يمكن إضافة رابط فيديو هنا
            alert('سيتم فتح الفيديو قريباً');
        });
    }

    // Favorite Button
    const favoriteBtn = document.querySelector('.rating-favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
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
    }
});

