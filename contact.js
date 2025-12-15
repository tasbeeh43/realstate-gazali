// Contact Page JavaScript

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

    // Video Play Button
    const playBtn = document.querySelector('.contact-play-btn');
    const videoWrapper = document.querySelector('.contact-video-wrapper');
    
    if (playBtn && videoWrapper) {
        playBtn.addEventListener('click', () => {
            // يمكن إضافة منطق لتشغيل الفيديو هنا
            // على سبيل المثال: فتح modal أو تشغيل فيديو
            console.log('Play video clicked');
        });
    }

    // Favorite Button
    const favoriteBtn = document.querySelector('.contact-favorite-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const icon = favoriteBtn.querySelector('i');
            if (icon.classList.contains('fas')) {
                icon.classList.remove('fas');
                icon.classList.add('far');
            } else {
                icon.classList.remove('far');
                icon.classList.add('fas');
            }
        });
    }

    // Form Type Toggle
    const bookingToggle = document.getElementById('bookingToggle');
    const inquiryToggle = document.getElementById('inquiryToggle');
    const bookingForm = document.getElementById('bookingForm');
    const inquiryForm = document.getElementById('inquiryForm');

    if (bookingToggle && inquiryToggle) {
        bookingToggle.addEventListener('click', () => {
            bookingToggle.classList.add('active');
            inquiryToggle.classList.remove('active');
            bookingForm.style.display = 'flex';
            inquiryForm.style.display = 'none';
        });

        inquiryToggle.addEventListener('click', () => {
            inquiryToggle.classList.add('active');
            bookingToggle.classList.remove('active');
            inquiryForm.style.display = 'flex';
            bookingForm.style.display = 'none';
        });
    }

    // Booking Form Validation and Submission
    const bookingFormEl = document.getElementById('bookingForm');
    if (bookingFormEl) {
        bookingFormEl.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('bookingName').value,
                phone: document.getElementById('bookingPhone').value,
                email: document.getElementById('bookingEmail').value,
                project: document.getElementById('bookingProject').value,
                notes: document.getElementById('bookingNotes').value
            };

            // Validate required fields
            if (!formData.name.trim()) {
                alert('يرجى إدخال الاسم الكامل');
                return;
            }

            // Validate phone number (Saudi format)
            const phoneRegex = /^(05|5)[0-9]{8}$/;
            if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
                alert('يرجى إدخال رقم جوال صحيح (مثال: 0509509022)');
                return;
            }

            // Validate email if provided
            if (formData.email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(formData.email)) {
                    alert('يرجى إدخال بريد إلكتروني صحيح');
                    return;
                }
            }

            // Show loading state
            const submitBtn = bookingFormEl.querySelector('.form-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>جاري الإرسال...</span>';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Reset form
                bookingFormEl.reset();
                
                // Show success message
                alert('شكراً لك! تم إرسال طلب الحجز بنجاح. سنتواصل معك قريباً.');
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Inquiry Form Validation and Submission
    const inquiryFormEl = document.getElementById('inquiryForm');
    if (inquiryFormEl) {
        inquiryFormEl.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('inquiryName').value,
                phone: document.getElementById('inquiryPhone').value,
                email: document.getElementById('inquiryEmail').value,
                subject: document.getElementById('inquirySubject').value,
                message: document.getElementById('inquiryMessage').value
            };

            // Validate required fields
            if (!formData.name.trim()) {
                alert('يرجى إدخال الاسم الكامل');
                return;
            }

            // Validate phone number (Saudi format)
            const phoneRegex = /^(05|5)[0-9]{8}$/;
            if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
                alert('يرجى إدخال رقم جوال صحيح (مثال: 0509509022)');
                return;
            }

            // Validate message
            if (!formData.message.trim()) {
                alert('يرجى إدخال الرسالة');
                return;
            }

            // Validate email if provided
            if (formData.email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(formData.email)) {
                    alert('يرجى إدخال بريد إلكتروني صحيح');
                    return;
                }
            }

            // Show loading state
            const submitBtn = inquiryFormEl.querySelector('.form-submit-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>جاري الإرسال...</span>';
            submitBtn.disabled = true;

            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Reset form
                inquiryFormEl.reset();
                
                // Show success message
                alert('شكراً لك! تم إرسال استفسارك بنجاح. سنتواصل معك قريباً.');
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Real-time validation for both forms
    const allForms = [bookingFormEl, inquiryFormEl].filter(form => form);
    allForms.forEach(form => {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });

            input.addEventListener('input', () => {
                if (input.classList.contains('error')) {
                    validateField(input);
                }
            });
        });
    });

    // Field validation function
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove previous error styling
        field.classList.remove('error');
        const existingError = field.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }

        // Validate based on field type
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'هذا الحقل مطلوب';
        } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
            }
        } else if (field.type === 'tel' && value) {
            const phoneRegex = /^(05|5)[0-9]{8}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'يرجى إدخال رقم جوال صحيح (مثال: 0509509022)';
            }
        }

        // Show error if invalid
        if (!isValid) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = 'color: #ef4444; font-size: 14px; margin-top: 5px;';
            errorDiv.textContent = errorMessage;
            field.parentElement.appendChild(errorDiv);
        }

        return isValid;
    }

    // Phone number formatting for all phone inputs
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(phoneInput => {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0 && !value.startsWith('0') && !value.startsWith('5')) {
                value = '0' + value;
            }
            e.target.value = value;
        });
    });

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

    // Add error styles to CSS dynamically
    const style = document.createElement('style');
    style.textContent = `
        .form-group input.error,
        .form-group textarea.error {
            border-color: #ef4444;
            background: #fef2f2;
        }
    `;
    document.head.appendChild(style);
});
