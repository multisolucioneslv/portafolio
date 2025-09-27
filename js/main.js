/* ========================================
   MAIN JAVASCRIPT - PORTFOLIO JUAN CARLOS TORRES
======================================== */

// Global variables
let navbar = null;
let backToTopBtn = null;
let skillProgressBars = null;
let observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

// ========================================
// DOCUMENT READY
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializeNavigation();
    initializeScrollEffects();
    initializeSkillsSection();
    initializePortfolio();
    initializeContactForm();
    initializeBlogFeed();
    initializeAnimations();
    initializeModals();
    initializeTypingEffect();
});

// ========================================
// ELEMENT INITIALIZATION
// ========================================
function initializeElements() {
    navbar = document.getElementById('navbar');
    backToTopBtn = document.getElementById('back-to-top');
    skillProgressBars = document.querySelectorAll('.skill-progress');
}

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation highlighting
    updateActiveNavigation();
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// ========================================
// SCROLL EFFECTS
// ========================================
function initializeScrollEffects() {
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        handleBackToTopButton();
    });

    // Initialize scroll indicator
    initializeScrollIndicator();
}

function handleNavbarScroll() {
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
}

function handleBackToTopButton() {
    if (backToTopBtn) {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    }
}

function initializeScrollIndicator() {
    const scrollLink = document.querySelector('.scroll-link');
    if (scrollLink) {
        scrollLink.addEventListener('click', function(e) {
            e.preventDefault();
            const targetSection = document.querySelector(this.getAttribute('href'));
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ========================================
// SKILLS SECTION
// ========================================
function initializeSkillsSection() {
    const categories = document.querySelectorAll('.category');
    const skillCategories = document.querySelectorAll('.skill-category');

    // Category switching
    categories.forEach(category => {
        category.addEventListener('click', function() {
            const targetCategory = this.getAttribute('data-category');

            // Update active category
            categories.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');

            // Show/hide skill categories
            skillCategories.forEach(skillCat => {
                if (skillCat.getAttribute('data-category') === targetCategory) {
                    skillCat.style.display = 'flex';
                    animateSkillBars(skillCat);
                } else {
                    skillCat.style.display = 'none';
                }
            });
        });
    });

    // Initialize skill bars animation on scroll
    initializeSkillBarsObserver();
}

function animateSkillBars(container) {
    const progressBars = container.querySelectorAll('.skill-progress');

    progressBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = width + '%';
        }, 200);
    });
}

function initializeSkillBarsObserver() {
    const skillsSection = document.getElementById('skills');

    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const activeCategory = document.querySelector('.skill-category[style*="flex"]') ||
                                         document.querySelector('.skill-category[data-category="backend"]');
                    if (activeCategory) {
                        animateSkillBars(activeCategory);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        observer.observe(skillsSection);
    }
}

// ========================================
// PORTFOLIO SECTION
// ========================================
function initializePortfolio() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    // Portfolio filtering
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active filter button
            filterBtns.forEach(filterBtn => filterBtn.classList.remove('active'));
            this.classList.add('active');

            // Filter portfolio items
            portfolioItems.forEach(item => {
                const categories = item.getAttribute('data-category').split(' ');

                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Portfolio modal functionality
    initializePortfolioModals();
}

function initializePortfolioModals() {
    const portfolioLinks = document.querySelectorAll('.portfolio-link[data-project]');
    const modal = document.getElementById('portfolio-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.modal-close');

    portfolioLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project');
            showProjectModal(projectId, modal, modalBody);
        });
    });

    if (closeModal && modal) {
        closeModal.addEventListener('click', function() {
            modal.classList.remove('active');
        });

        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }
}

function showProjectModal(projectId, modal, modalBody) {
    const projectData = getProjectData(projectId);

    if (projectData && modalBody) {
        modalBody.innerHTML = `
            <div class="project-details">
                <div class="project-header">
                    <h2>${projectData.title}</h2>
                    <div class="project-meta">
                        <span class="project-date">${projectData.date}</span>
                        <span class="project-client">${projectData.client}</span>
                    </div>
                </div>

                <div class="project-image">
                    <div class="portfolio-placeholder">
                        <i class="${projectData.icon}"></i>
                    </div>
                </div>

                <div class="project-description">
                    <h3>Descripción del Proyecto</h3>
                    <p>${projectData.description}</p>
                </div>

                <div class="project-features">
                    <h3>Características Principales</h3>
                    <ul>
                        ${projectData.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>

                <div class="project-tech">
                    <h3>Tecnologías Utilizadas</h3>
                    <div class="tech-stack">
                        ${projectData.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                </div>

                <div class="project-links">
                    <a href="${projectData.liveUrl}" target="_blank" class="btn btn-primary">
                        <i class="fas fa-external-link-alt"></i>
                        Ver Proyecto en Vivo
                    </a>
                    <a href="${projectData.codeUrl}" target="_blank" class="btn btn-secondary">
                        <i class="fab fa-github"></i>
                        Ver Código
                    </a>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }
}

function getProjectData(projectId) {
    const projects = {
        'ecommerce': {
            title: 'Plataforma E-commerce Multi-vendor',
            date: '2023',
            client: 'TechCommerce Solutions',
            description: 'Sistema completo de comercio electrónico con soporte para múltiples vendedores, gestión avanzada de inventarios, sistema de pagos integrado con Stripe y PayPal, y panel administrativo completo. La plataforma maneja más de 10,000 productos y procesa cientos de transacciones diarias.',
            features: [
                'Sistema multi-vendor con comisiones automáticas',
                'Integración con pasarelas de pago múltiples',
                'Gestión avanzada de inventarios y stock',
                'Panel administrativo con analytics en tiempo real',
                'Sistema de reviews y calificaciones',
                'Notificaciones push y email automatizadas',
                'Optimización para SEO y performance'
            ],
            technologies: ['Laravel 10', 'Vue 3', 'MySQL', 'Redis', 'Stripe API', 'AWS S3', 'Elasticsearch'],
            icon: 'fas fa-shopping-cart',
            liveUrl: '#',
            codeUrl: '#'
        },
        'dashboard': {
            title: 'Dashboard Analítico Empresarial',
            date: '2023',
            client: 'DataInsights Corp',
            description: 'Plataforma de inteligencia de negocios que procesa y visualiza datos de múltiples fuentes, ofreciendo insights en tiempo real para la toma de decisiones estratégicas. Incluye reportes personalizables y alertas automáticas.',
            features: [
                'Visualizaciones interactivas con Chart.js y D3.js',
                'Procesamiento de datos en tiempo real',
                'Reportes personalizables y exportables',
                'Sistema de alertas y notificaciones',
                'Integración con múltiples APIs externas',
                'Dashboard responsivo para móviles',
                'Control de acceso basado en roles'
            ],
            technologies: ['Laravel 9', 'Vue 3', 'PostgreSQL', 'Chart.js', 'Redis', 'Queue Jobs'],
            icon: 'fas fa-chart-line',
            liveUrl: '#',
            codeUrl: '#'
        },
        'crm': {
            title: 'Sistema CRM Personalizado',
            date: '2022',
            client: 'SalesForce Local',
            description: 'Sistema completo de gestión de relaciones con clientes que incluye seguimiento de leads, automatización de marketing, gestión de pipeline de ventas y reportes detallados de rendimiento.',
            features: [
                'Gestión completa del pipeline de ventas',
                'Automatización de campañas de email marketing',
                'Seguimiento de leads y conversiones',
                'Integración con redes sociales',
                'Reportes y analytics avanzados',
                'Sistema de tareas y recordatorios',
                'Integración con WhatsApp Business API'
            ],
            technologies: ['Laravel 10', 'FilamentPHP', 'MySQL', 'API REST', 'Queue Jobs'],
            icon: 'fas fa-users',
            liveUrl: '#',
            codeUrl: '#'
        },
        'lms': {
            title: 'Plataforma de Aprendizaje Online',
            date: '2022',
            client: 'EduTech Solutions',
            description: 'Sistema de gestión de aprendizaje (LMS) completo con soporte para videoconferencias, evaluaciones automáticas, seguimiento del progreso estudiantil y certificaciones digitales.',
            features: [
                'Videoconferencias integradas con WebRTC',
                'Sistema de evaluaciones automáticas',
                'Seguimiento detallado del progreso',
                'Certificaciones digitales verificables',
                'Foros de discusión y chat en vivo',
                'Contenido multimedia adaptativo',
                'Gamificación con puntos y badges'
            ],
            technologies: ['Laravel 9', 'Vue 3', 'WebRTC', 'MongoDB', 'Socket.io', 'FFmpeg'],
            icon: 'fas fa-graduation-cap',
            liveUrl: '#',
            codeUrl: '#'
        },
        'booking': {
            title: 'Sistema de Reservas Hoteleras',
            date: '2021',
            client: 'HotelChain International',
            description: 'Plataforma completa de gestión hotelera con sistema de reservas online, check-in digital, gestión de habitaciones y servicios, y panel administrativo para múltiples propiedades.',
            features: [
                'Sistema de reservas en tiempo real',
                'Check-in y check-out digital',
                'Gestión de tarifas dinámicas',
                'Integración con canales de distribución (OTAs)',
                'Panel de control para múltiples hoteles',
                'Sistema de facturación automática',
                'App móvil para huéspedes'
            ],
            technologies: ['Laravel 10', 'Livewire', 'MySQL', 'Stripe', 'Google Maps API'],
            icon: 'fas fa-calendar-alt',
            liveUrl: '#',
            codeUrl: '#'
        },
        'api': {
            title: 'API REST para Aplicación Móvil',
            date: '2021',
            client: 'DeliveryApp Solutions',
            description: 'Backend robusto para aplicación móvil de delivery que maneja pedidos en tiempo real, geolocalización, pagos seguros y notificaciones push para una experiencia de usuario fluida.',
            features: [
                'API REST con documentación completa',
                'Autenticación JWT con Laravel Sanctum',
                'Geolocalización y rutas optimizadas',
                'Procesamiento de pagos en tiempo real',
                'Notificaciones push multiplataforma',
                'Sistema de ratings y reviews',
                'Optimización para alta concurrencia'
            ],
            technologies: ['Laravel 10', 'Sanctum', 'Redis', 'Socket.io', 'Google Maps API', 'FCM'],
            icon: 'fas fa-mobile-alt',
            liveUrl: '#',
            codeUrl: '#'
        }
    };

    return projects[projectId] || null;
}

// ========================================
// CONTACT FORM
// ========================================
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactFormSubmission(this, formMessage);
        });

        // Form validation
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateFormField(this);
            });
        });
    }
}

function handleContactFormSubmission(form, messageElement) {
    const formData = new FormData(form);
    const submitBtn = form.querySelector('button[type="submit"]');

    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        showFormMessage(messageElement, 'success',
            '¡Mensaje enviado exitosamente! Te contactaré pronto para discutir tu proyecto.');

        form.reset();
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar Mensaje';
        submitBtn.disabled = false;
    }, 2000);
}

function validateFormField(field) {
    const value = field.value.trim();
    const isRequired = field.hasAttribute('required');
    const fieldType = field.type;

    // Remove existing validation classes
    field.classList.remove('error', 'success');

    if (isRequired && !value) {
        field.classList.add('error');
        return false;
    }

    if (fieldType === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('error');
            return false;
        }
    }

    if (value) {
        field.classList.add('success');
    }

    return true;
}

function showFormMessage(element, type, message) {
    if (element) {
        element.className = `form-message ${type}`;
        element.textContent = message;
        element.style.display = 'block';

        // Auto-hide after 5 seconds
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
}

// ========================================
// BLOG FEED INTEGRATION
// ========================================
function initializeBlogFeed() {
    const blogGrid = document.getElementById('blog-posts');

    if (blogGrid) {
        // Simulate loading blog posts (replace with actual RSS feed integration)
        setTimeout(() => {
            loadBlogPosts(blogGrid);
        }, 1000);
    }
}

function loadBlogPosts(container) {
    // Mock blog posts data (replace with actual RSS parser)
    const blogPosts = [
        {
            title: 'Laravel 10: Nuevas Características y Mejoras',
            excerpt: 'Explora las últimas funcionalidades de Laravel 10 y cómo pueden mejorar tu desarrollo web.',
            date: '2024-01-15',
            url: 'https://www.itsolutionstuff.com/post/laravel-10-new-features'
        },
        {
            title: 'Vue 3 Composition API: Guía Completa',
            excerpt: 'Domina la Composition API de Vue 3 con ejemplos prácticos y mejores prácticas.',
            date: '2024-01-10',
            url: 'https://www.itsolutionstuff.com/post/vue-3-composition-api-guide'
        },
        {
            title: 'Optimización de Performance en Laravel',
            excerpt: 'Técnicas avanzadas para mejorar el rendimiento de tus aplicaciones Laravel.',
            date: '2024-01-05',
            url: 'https://www.itsolutionstuff.com/post/laravel-performance-optimization'
        }
    ];

    const blogPostsHTML = blogPosts.map(post => `
        <article class="blog-post">
            <div class="blog-post-content">
                <div class="blog-post-date">${formatDate(post.date)}</div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="${post.url}" target="_blank" class="blog-post-link">
                    Leer más <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');

    container.innerHTML = blogPostsHTML;

    // Add fade-in animation
    const posts = container.querySelectorAll('.blog-post');
    posts.forEach((post, index) => {
        setTimeout(() => {
            post.classList.add('fade-in-up');
        }, index * 200);
    });
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

// ========================================
// ANIMATIONS AND SCROLL EFFECTS
// ========================================
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.service-card, .portfolio-item, .testimonial-card, .timeline-item, .stat-item'
    );

    animatedElements.forEach(el => observer.observe(el));

    // Initialize counter animations
    initializeCounterAnimations();
}

function initializeCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (element, target) => {
        const increment = target / 100;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            element.textContent = Math.floor(current) + (target >= 10 ? '+' : '');

            if (current >= target) {
                element.textContent = target + (target >= 10 ? '+' : '');
                clearInterval(timer);
            }
        }, 20);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const number = parseInt(text.replace(/[^0-9]/g, ''));
                animateCounter(entry.target, number);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

// ========================================
// TYPING EFFECT
// ========================================
function initializeTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        typeText(subtitle, text, 50);
    }
}

function typeText(element, text, speed) {
    let i = 0;
    const timer = setInterval(() => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(timer);
        }
    }, speed);
}

// ========================================
// MODAL FUNCTIONALITY
// ========================================
function initializeModals() {
    // Generic modal functionality
    const modals = document.querySelectorAll('.modal');

    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }
    });
}

// ========================================
// UTILITY FUNCTIONS
// ========================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// PERFORMANCE OPTIMIZATIONS
// ========================================
// Optimize scroll events with throttling
window.addEventListener('scroll', throttle(function() {
    handleNavbarScroll();
    handleBackToTopButton();
}, 16));

// Lazy loading for images (if needed)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// ========================================
// ERROR HANDLING
// ========================================
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // Log error to analytics service if needed
});

// ========================================
// ACCESSIBILITY IMPROVEMENTS
// ========================================
function initializeAccessibility() {
    // Focus management for mobile menu
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }

    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'sr-only';
    skipLink.addEventListener('focus', function() {
        this.classList.remove('sr-only');
    });
    skipLink.addEventListener('blur', function() {
        this.classList.add('sr-only');
    });

    document.body.insertBefore(skipLink, document.body.firstChild);
}

// Initialize accessibility features
document.addEventListener('DOMContentLoaded', initializeAccessibility);

// ========================================
// THEME SUPPORT (OPTIONAL)
// ========================================
function initializeThemeToggle() {
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const theme = savedTheme || systemTheme;

    document.documentElement.setAttribute('data-theme', theme);

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
        }
    });
}

// ========================================
// SOCIAL SHARING (OPTIONAL)
// ========================================
function initializeSocialSharing() {
    const shareButtons = document.querySelectorAll('[data-share]');

    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.dataset.share;
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);

            let shareUrl = '';

            switch(platform) {
                case 'twitter':
                    shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
                    break;
                case 'linkedin':
                    shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                    break;
                case 'facebook':
                    shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                    break;
            }

            if (shareUrl) {
                window.open(shareUrl, '_blank', 'width=600,height=400');
            }
        });
    });
}

// ========================================
// ANALYTICS INTEGRATION (PLACEHOLDER)
// ========================================
function trackEvent(category, action, label) {
    // Integrate with Google Analytics, Mixpanel, etc.
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }

    console.log('Event tracked:', { category, action, label });
}

// Track important interactions
document.addEventListener('click', function(e) {
    const target = e.target.closest('a, button');
    if (target) {
        if (target.classList.contains('btn-primary')) {
            trackEvent('CTA', 'click', target.textContent.trim());
        }
        if (target.classList.contains('portfolio-link')) {
            trackEvent('Portfolio', 'view', target.closest('.portfolio-item')?.querySelector('h3')?.textContent);
        }
    }
});

console.log('🚀 Portfolio JavaScript initialized successfully!');