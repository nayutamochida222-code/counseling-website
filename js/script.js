// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigation();
    initializeScrollAnimations();
    initializeFAQ();
    initializeContactForm();
    initializeSubscriptionModal();
    initializeScrollToTop();
    
    // Add loading states
    document.body.classList.remove('loading');
});

// ===== Navigation Functionality =====
function initializeNavigation() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger
            const bars = mobileMenu.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) bar.style.opacity = '0';
                    if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    bar.style.transform = 'none';
                    bar.style.opacity = '1';
                }
            });
        });
    }

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            
            // Reset hamburger animation
            const bars = mobileMenu.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// ===== Scroll Animations =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Add animation classes and observe elements
    const animateElements = document.querySelectorAll(
        '.about-card, .feature-item, .pricing-card, .faq-item, .contact-item'
    );
    
    animateElements.forEach((element, index) => {
        element.classList.add('animate-on-scroll');
        element.style.animationDelay = `${index * 0.1}s`;
        observer.observe(element);
    });

    // Counter animation for pricing
    const priceElements = document.querySelectorAll('.amount');
    priceElements.forEach(element => {
        observer.observe(element);
        element.addEventListener('animationstart', function() {
            animateCounter(element);
        });
    });
}

function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/,/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString('ja-JP');
    }, 16);
}

// ===== FAQ Functionality =====
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
            
            // Animate the answer
            if (!isActive) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0px';
            }
        });
    });
}

// ===== Contact Form =====
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(contactForm);
            const formObject = Object.fromEntries(formData);
            
            // Validate form
            if (validateContactForm(formObject)) {
                submitContactForm(formObject);
            }
        });
    }

    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea, select');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(input);
        });
        
        input.addEventListener('input', function() {
            clearValidationError(input);
        });
    });
}

function validateContactForm(data) {
    let isValid = true;
    const errors = {};

    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        errors.name = 'お名前は2文字以上で入力してください';
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailPattern.test(data.email)) {
        errors.email = '正しいメールアドレスを入力してください';
        isValid = false;
    }

    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        errors.message = 'メッセージは10文字以上で入力してください';
        isValid = false;
    }

    // Privacy checkbox validation
    if (!data.privacy) {
        errors.privacy = 'プライバシーポリシーに同意してください';
        isValid = false;
    }

    // Display errors
    Object.keys(errors).forEach(field => {
        showValidationError(field, errors[field]);
    });

    return isValid;
}

function validateField(input) {
    const value = input.value.trim();
    const fieldName = input.name;
    let error = '';

    switch (fieldName) {
        case 'name':
            if (value.length < 2) {
                error = 'お名前は2文字以上で入力してください';
            }
            break;
        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(value)) {
                error = '正しいメールアドレスを入力してください';
            }
            break;
        case 'message':
            if (value.length < 10) {
                error = 'メッセージは10文字以上で入力してください';
            }
            break;
    }

    if (error) {
        showValidationError(fieldName, error);
        return false;
    } else {
        clearValidationError(input);
        return true;
    }
}

function showValidationError(fieldName, message) {
    const field = document.querySelector(`[name="${fieldName}"]`);
    const formGroup = field.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add new error
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = 'var(--danger-color)';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.5rem';
    errorElement.textContent = message;
    
    formGroup.appendChild(errorElement);
    field.style.borderColor = 'var(--danger-color)';
}

function clearValidationError(input) {
    const formGroup = input.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    if (errorElement) {
        errorElement.remove();
    }
    
    input.style.borderColor = 'var(--border-color)';
}

function submitContactForm(data) {
    const submitButton = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送信中...';
    submitButton.disabled = true;
    submitButton.classList.add('loading');

    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitButton.innerHTML = '<i class="fas fa-check"></i> 送信完了';
        submitButton.classList.remove('loading');
        
        // Show success message
        showNotification('お問い合わせありがとうございます。3営業日以内にご返信いたします。', 'success');
        
        // Reset form
        document.getElementById('contactForm').reset();
        
        // Reset button after delay
        setTimeout(() => {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 3000);
    }, 2000);
}

// ===== Subscription Modal =====
function initializeSubscriptionModal() {
    const modal = document.getElementById('subscriptionModal');
    const subscriptionForm = document.getElementById('subscriptionForm');
    const closeButton = modal.querySelector('.close');

    // Close modal events
    closeButton.addEventListener('click', closeSubscriptionModal);
    
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeSubscriptionModal();
        }
    });

    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeSubscriptionModal();
        }
    });

    // Form submission
    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(subscriptionForm);
            const formObject = Object.fromEntries(formData);
            
            if (validateSubscriptionForm(formObject)) {
                processSubscription(formObject);
            }
        });
    }

    // Card number formatting
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
            e.target.value = formattedValue;
        });
    }

    // Expiry date formatting
    const expiryInput = document.getElementById('expiry');
    if (expiryInput) {
        expiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }

    // CVV validation
    const cvvInput = document.getElementById('cvv');
    if (cvvInput) {
        cvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
        });
    }
}

function openSubscriptionModal() {
    const modal = document.getElementById('subscriptionModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        const firstInput = modal.querySelector('input');
        if (firstInput) {
            firstInput.focus();
        }
    }, 300);
}

function closeSubscriptionModal() {
    const modal = document.getElementById('subscriptionModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function validateSubscriptionForm(data) {
    let isValid = true;
    const errors = {};

    // Name validation
    if (!data.firstName || data.firstName.trim().length < 1) {
        errors.firstName = '姓を入力してください';
        isValid = false;
    }

    if (!data.lastName || data.lastName.trim().length < 1) {
        errors.lastName = '名を入力してください';
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailPattern.test(data.email)) {
        errors.subEmail = '正しいメールアドレスを入力してください';
        isValid = false;
    }

    // Card validation
    const cardNumber = data.cardNumber.replace(/\s/g, '');
    if (!cardNumber || cardNumber.length < 13) {
        errors.cardNumber = '正しいカード番号を入力してください';
        isValid = false;
    }

    // Expiry validation
    const expiryPattern = /^\d{2}\/\d{2}$/;
    if (!data.expiry || !expiryPattern.test(data.expiry)) {
        errors.expiry = '有効期限を正しい形式で入力してください（MM/YY）';
        isValid = false;
    }

    // CVV validation
    if (!data.cvv || data.cvv.length < 3) {
        errors.cvv = 'CVVを入力してください';
        isValid = false;
    }

    // Card name validation
    if (!data.cardName || data.cardName.trim().length < 2) {
        errors.cardName = 'カード名義を入力してください';
        isValid = false;
    }

    // Terms validation
    if (!data.terms) {
        errors.terms = '利用規約に同意してください';
        isValid = false;
    }

    // Display errors in modal
    Object.keys(errors).forEach(field => {
        showModalValidationError(field, errors[field]);
    });

    return isValid;
}

function showModalValidationError(fieldName, message) {
    const field = document.querySelector(`#${fieldName}`);
    if (!field) return;
    
    const formGroup = field.closest('.form-group');
    
    // Remove existing error
    const existingError = formGroup.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }

    // Add new error
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = 'var(--danger-color)';
    errorElement.style.fontSize = '0.9rem';
    errorElement.style.marginTop = '0.5rem';
    errorElement.textContent = message;
    
    formGroup.appendChild(errorElement);
    field.style.borderColor = 'var(--danger-color)';
}

function processSubscription(data) {
    const submitButton = document.querySelector('#subscriptionForm button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    // Show loading state
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 処理中...';
    submitButton.disabled = true;
    submitButton.classList.add('loading');

    // Simulate payment processing
    setTimeout(() => {
        // Show success
        showNotification(
            'サブスクリプション登録が完了しました！2週間の無料トライアルを開始いたします。',
            'success'
        );
        
        closeSubscriptionModal();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
        
        // Reset form
        document.getElementById('subscriptionForm').reset();
        
        // Redirect to success page (in real app)
        // window.location.href = '/dashboard';
        
    }, 3000);
}

// ===== Utility Functions =====
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Notification styles
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        zIndex: '3000',
        maxWidth: '400px',
        padding: '1rem',
        borderRadius: 'var(--border-radius)',
        boxShadow: 'var(--shadow-lg)',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        backgroundColor: type === 'success' ? 'var(--success-color)' : 
                        type === 'error' ? 'var(--danger-color)' : 
                        'var(--primary-color)',
        color: 'white'
    });

    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.75rem;
    `;

    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0.25rem;
        margin-left: auto;
        opacity: 0.8;
        transition: opacity 0.2s ease;
    `;

    // Add to DOM and animate in
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        closeNotification(notification);
    });

    // Auto close after 5 seconds
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function closeNotification(notification) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

function initializeScrollToTop() {
    // Create scroll to top button
    const scrollTopButton = document.createElement('button');
    scrollTopButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopButton.className = 'scroll-to-top';
    
    // Button styles
    Object.assign(scrollTopButton.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '50px',
        height: '50px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
        color: 'white',
        border: 'none',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-lg)',
        opacity: '0',
        visibility: 'hidden',
        transition: 'all 0.3s ease',
        zIndex: '1000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    });

    document.body.appendChild(scrollTopButton);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollTopButton.style.opacity = '1';
            scrollTopButton.style.visibility = 'visible';
        } else {
            scrollTopButton.style.opacity = '0';
            scrollTopButton.style.visibility = 'hidden';
        }
    });

    // Scroll to top functionality
    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effect
    scrollTopButton.addEventListener('mouseenter', () => {
        scrollTopButton.style.transform = 'translateY(-2px)';
    });

    scrollTopButton.addEventListener('mouseleave', () => {
        scrollTopButton.style.transform = 'translateY(0)';
    });
}

// ===== Analytics and Tracking (Placeholder) =====
function trackEvent(eventName, properties = {}) {
    // Placeholder for analytics tracking
    console.log('Analytics Event:', eventName, properties);
    
    // In a real application, you would integrate with services like:
    // - Google Analytics 4
    // - Mixpanel
    // - Adobe Analytics
    // - Facebook Pixel
    
    // Example: gtag('event', eventName, properties);
}

// Track important user interactions
document.addEventListener('click', function(e) {
    const target = e.target.closest('a, button');
    if (!target) return;

    // Track CTA clicks
    if (target.classList.contains('btn-primary')) {
        trackEvent('cta_click', {
            button_text: target.textContent.trim(),
            page_location: window.location.href
        });
    }

    // Track navigation
    if (target.classList.contains('nav-link')) {
        trackEvent('navigation_click', {
            link_text: target.textContent.trim(),
            target_section: target.getAttribute('href')
        });
    }
});

// Track form interactions
document.addEventListener('submit', function(e) {
    if (e.target.id === 'contactForm') {
        trackEvent('contact_form_submit');
    } else if (e.target.id === 'subscriptionForm') {
        trackEvent('subscription_form_submit');
    }
});

// Track scroll depth
let maxScrollDepth = 0;
window.addEventListener('scroll', throttle(() => {
    const scrollDepth = Math.round((window.scrollY + window.innerHeight) / document.body.scrollHeight * 100);
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        
        // Track scroll milestones
        if (maxScrollDepth >= 25 && maxScrollDepth < 50) {
            trackEvent('scroll_depth_25');
        } else if (maxScrollDepth >= 50 && maxScrollDepth < 75) {
            trackEvent('scroll_depth_50');
        } else if (maxScrollDepth >= 75 && maxScrollDepth < 100) {
            trackEvent('scroll_depth_75');
        } else if (maxScrollDepth >= 100) {
            trackEvent('scroll_depth_100');
        }
    }
}, 1000));

// Throttle function for performance
function throttle(func, delay) {
    let timeoutId;
    let lastExecTime = 0;
    
    return function (...args) {
        const currentTime = Date.now();
        
        if (currentTime - lastExecTime > delay) {
            func.apply(this, args);
            lastExecTime = currentTime;
        } else {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
                lastExecTime = Date.now();
            }, delay - (currentTime - lastExecTime));
        }
    };
}

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    
    // In production, you might want to send errors to a logging service
    // trackEvent('javascript_error', {
    //     message: e.error.message,
    //     stack: e.error.stack,
    //     filename: e.filename,
    //     lineno: e.lineno
    // });
});

// ===== Service Worker Registration (PWA Support) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(function(registration) {
        //         console.log('ServiceWorker registration successful');
        //     })
        //     .catch(function(err) {
        //         console.log('ServiceWorker registration failed');
        //     });
    });
}

// ===== Accessibility Enhancements =====
function enhanceAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'メインコンテンツにスキップ';
    skipLink.className = 'skip-link sr-only';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 0 0 4px 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0px';
        this.classList.remove('sr-only');
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
        this.classList.add('sr-only');
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main landmark if not present
    const heroSection = document.querySelector('.hero');
    if (heroSection && !document.querySelector('main')) {
        heroSection.setAttribute('role', 'main');
        heroSection.id = 'main';
    }

    // Enhanced keyboard navigation for modal
    const modal = document.getElementById('subscriptionModal');
    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    function trapFocus(e) {
        if (modal.style.display !== 'block') return;
        
        const focusableElements = modal.querySelectorAll(focusableSelectors);
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                }
            } else {
                if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                }
            }
        }
    }
    
    document.addEventListener('keydown', trapFocus);

    // Announce dynamic content changes
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.textContent = message;
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }

    // Make announcements available globally
    window.announceToScreenReader = announceToScreenReader;
}

// Initialize accessibility enhancements
enhanceAccessibility();

// ===== Performance Monitoring =====
function initializePerformanceMonitoring() {
    // Monitor Core Web Vitals
    if ('PerformanceObserver' in window) {
        // Largest Contentful Paint
        const lcpObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                trackEvent('lcp', { value: entry.startTime });
            }
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

        // First Input Delay
        const fidObserver = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                trackEvent('fid', { value: entry.processingStart - entry.startTime });
            }
        });
        fidObserver.observe({ entryTypes: ['first-input'] });

        // Cumulative Layout Shift
        const clsObserver = new PerformanceObserver((list) => {
            let clsValue = 0;
            for (const entry of list.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            }
            trackEvent('cls', { value: clsValue });
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
    }

    // Page load time
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            trackEvent('page_load_time', {
                dom_content_loaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
                load_complete: perfData.loadEventEnd - perfData.loadEventStart
            });
        }, 0);
    });
}

initializePerformanceMonitoring();