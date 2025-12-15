// Blog Page JavaScript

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

    // Blog Search Functionality
    const blogSearchInput = document.getElementById('blogSearchInput');
    const articleCards = document.querySelectorAll('.blog-article-card, .featured-article-card');

    if (blogSearchInput) {
        blogSearchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase().trim();
            
            articleCards.forEach(card => {
                const title = card.querySelector('.blog-article-title, .featured-article-title')?.textContent.toLowerCase() || '';
                const excerpt = card.querySelector('.blog-article-excerpt, .featured-article-excerpt')?.textContent.toLowerCase() || '';
                
                if (title.includes(searchTerm) || excerpt.includes(searchTerm)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Category Filter
    const categoryItems = document.querySelectorAll('.blog-category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            categoryItems.forEach(cat => cat.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');
            
            const categoryName = item.querySelector('span:first-of-type').textContent;
            // Filter articles based on category
            filterArticlesByCategory(categoryName);
        });
    });

    function filterArticlesByCategory(category) {
        articleCards.forEach(card => {
            const badge = card.querySelector('.article-category-badge');
            if (badge) {
                const cardCategory = badge.textContent.trim();
                if (category === 'جميع المقالات' || cardCategory === category) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            
            if (email) {
                // Show success message
                alert('شكراً لك! تم الاشتراك بنجاح.');
                newsletterForm.reset();
            }
        });
    }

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

    // Add hover effects to article cards
    articleCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s ease';
        });
    });
});
