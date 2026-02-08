/**
 * AGENTIC PRO - Odoo Page Scripts
 * Version: 2.3.0 - Code Quality Enhanced
 * 
 * Features:
 * - IIFE pattern (no global pollution)
 * - Input sanitization
 * - Error handling with try-catch
 * - XSS prevention
 * - Memory leak prevention
 * - Debug mode for development
 * - Debounced/throttled handlers
 */

; (function (window, document) {
    'use strict';

    // ==========================================
    // CONFIGURATION
    // ==========================================
    const CONFIG = {
        // Feature flags
        debug: false, // Set to true for development logging
        animationEnabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,

        // Device detection
        isMobile: window.innerWidth < 768,
        isTablet: window.innerWidth >= 768 && window.innerWidth < 1024,

        // Animation settings
        particleCount: window.innerWidth < 768 ? 30 : 50,
        connectionDistance: 150,

        // Counter settings
        counterBaseValue: 14203,

        // Performance settings
        debounceDelay: 150,
        throttleDelay: 16 // ~60fps
    };

    // ==========================================
    // LOGGING UTILITY (Production Safe)
    // ==========================================
    const Logger = {
        log: function (message, data) {
            if (CONFIG.debug) {
                console.log('[AgenticPro]', message, data || '');
            }
        },
        warn: function (message, data) {
            if (CONFIG.debug) {
                console.warn('[AgenticPro]', message, data || '');
            }
        },
        error: function (message, error) {
            // Always log errors, but only with stack trace in debug mode
            if (CONFIG.debug) {
                console.error('[AgenticPro]', message, error);
            } else {
                console.error('[AgenticPro] Error:', message);
            }
        }
    };

    // ==========================================
    // UTILITY FUNCTIONS
    // ==========================================
    const Utils = {
        /**
         * Debounce function - delays execution until after wait ms
         * @param {Function} func - Function to debounce
         * @param {number} wait - Delay in ms
         * @returns {Function}
         */
        debounce: function (func, wait) {
            let timeout;
            return function executedFunction() {
                const context = this;
                const args = arguments;
                clearTimeout(timeout);
                timeout = setTimeout(function () {
                    func.apply(context, args);
                }, wait);
            };
        },

        /**
         * Throttle function - limits execution to once per wait ms
         * @param {Function} func - Function to throttle
         * @param {number} wait - Minimum time between calls
         * @returns {Function}
         */
        throttle: function (func, wait) {
            let lastTime = 0;
            return function executedFunction() {
                const now = Date.now();
                if (now - lastTime >= wait) {
                    lastTime = now;
                    func.apply(this, arguments);
                }
            };
        },

        /**
         * Check if element is in viewport
         * @param {HTMLElement} el - Element to check
         * @returns {boolean}
         */
        isInViewport: function (el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
                rect.bottom > 0 &&
                rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
                rect.right > 0
            );
        },

        /**
         * Generate unique ID
         * @param {string} prefix - Optional prefix
         * @returns {string}
         */
        generateId: function (prefix) {
            return (prefix || 'id') + '-' + Math.random().toString(36).substr(2, 9);
        }
    };

    // ==========================================
    // SECURITY UTILITIES
    // ==========================================
    const Security = {
        /**
         * Sanitize text to prevent XSS
         * @param {string} str - Input string
         * @returns {string} Sanitized string
         */
        sanitizeText: function (str) {
            if (typeof str !== 'string') return '';
            const temp = document.createElement('div');
            temp.textContent = str;
            return temp.innerHTML;
        },

        /**
         * Sanitize number input
         * @param {*} value - Input value
         * @param {number} min - Minimum allowed
         * @param {number} max - Maximum allowed
         * @param {number} defaultVal - Default value
         * @returns {number} Sanitized number
         */
        sanitizeNumber: function (value, min, max, defaultVal) {
            const num = parseFloat(value);
            if (isNaN(num)) return defaultVal;
            if (num < min) return min;
            if (num > max) return max;
            return num;
        },

        /**
         * Create element safely with text content (not innerHTML)
         * @param {string} tag - HTML tag name
         * @param {object} attributes - Attributes to set
         * @param {string} textContent - Text content
         * @returns {HTMLElement}
         */
        createElement: function (tag, attributes, textContent) {
            const el = document.createElement(tag);
            if (attributes) {
                Object.keys(attributes).forEach(function (key) {
                    if (key === 'class') {
                        el.className = attributes[key];
                    } else if (key === 'data') {
                        Object.keys(attributes[key]).forEach(function (dataKey) {
                            el.dataset[dataKey] = Security.sanitizeText(attributes[key][dataKey]);
                        });
                    } else {
                        el.setAttribute(key, Security.sanitizeText(attributes[key]));
                    }
                });
            }
            if (textContent) {
                el.textContent = textContent;
            }
            return el;
        }
    };

    // ==========================================
    // INITIALIZATION
    // ==========================================
    function init() {
        try {
            // Critical initializations (immediate)
            initWorkerTabs();
            initSmoothScroll();

            // Non-critical initializations (deferred)
            if ('requestIdleCallback' in window) {
                requestIdleCallback(function () {
                    initDeferredFeatures();
                }, { timeout: 300 });
            } else {
                setTimeout(initDeferredFeatures, 300);
            }
        } catch (error) {
            Logger.error('Initialization error', error);
        }
    }

    function initDeferredFeatures() {
        try {
            if (CONFIG.animationEnabled && !CONFIG.isMobile) {
                initNeuralMesh();
            }
            initTaskCounter();
            initBurnoutMeter();
            initIndustryExplorer();
            initROICalculator();
            initFAQAccordion();
            initScrollAnimations();
            initExternalLinks();
            initScrollProgress();
            initRevealAnimations();
        } catch (error) {
            Logger.error('Deferred init error', error);
        }
    }

    // ==========================================
    // SCROLL PROGRESS INDICATOR
    // ==========================================
    function initScrollProgress() {
        // Create scroll progress element if not exists
        let progressBar = document.querySelector('.scroll-progress');
        if (!progressBar) {
            progressBar = document.createElement('div');
            progressBar.className = 'scroll-progress';
            document.body.prepend(progressBar);
        }

        function updateProgress() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            progressBar.style.width = Math.min(progress, 100) + '%';
        }

        // Throttled scroll handler
        let ticking = false;
        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    updateProgress();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });

        updateProgress();
    }

    // ==========================================
    // ENHANCED REVEAL ANIMATIONS
    // ==========================================
    function initRevealAnimations() {
        if (!CONFIG.animationEnabled) return;

        const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale, .glass-card, .bento-card, .industry-card');

        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry, index) {
                if (entry.isIntersecting) {
                    // Add staggered delay based on sibling index
                    const siblings = entry.target.parentElement.children;
                    const siblingIndex = Array.prototype.indexOf.call(siblings, entry.target);
                    const delay = Math.min(siblingIndex * 0.1, 0.6);

                    entry.target.style.transitionDelay = delay + 's';
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -80px 0px'
        });

        revealElements.forEach(function (el) {
            if (!el.classList.contains('aos-init')) {
                revealObserver.observe(el);
            }
        });
    }

    // ==========================================
    // NEURAL MESH (Performance Optimized)
    // ==========================================
    function initNeuralMesh() {
        const container = document.getElementById('neuralMesh');
        if (!container || CONFIG.isMobile) return;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        container.appendChild(canvas);

        let particles = [];
        let animationId = null;
        let mouse = { x: null, y: null };

        function resize() {
            canvas.width = container.offsetWidth;
            canvas.height = container.offsetHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < CONFIG.particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1
                });
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];

                // Update position
                p.x += p.vx;
                p.y += p.vy;

                // Bounce off edges
                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                // Mouse interaction
                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        p.x -= dx * 0.02;
                        p.y -= dy * 0.02;
                    }
                }

                // Draw particle
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(14, 165, 165, 0.5)';
                ctx.fill();

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < CONFIG.connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = 'rgba(14, 165, 165, ' + (1 - dist / CONFIG.connectionDistance) + ')';
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
            }

            animationId = requestAnimationFrame(animate);
        }

        // Event listeners with cleanup
        function handleResize() {
            resize();
            createParticles();
        }

        function handleMouseMove(e) {
            const rect = container.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        }

        function handleMouseLeave() {
            mouse.x = null;
            mouse.y = null;
        }

        window.addEventListener('resize', handleResize);
        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseleave', handleMouseLeave);

        // Cleanup on page unload to prevent memory leaks
        window.addEventListener('beforeunload', function () {
            if (animationId) {
                cancelAnimationFrame(animationId);
            }
            window.removeEventListener('resize', handleResize);
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseLeave);
        });

        resize();
        createParticles();
        animate();
    }

    // ==========================================
    // SCROLL ANIMATIONS (IntersectionObserver)
    // ==========================================
    function initScrollAnimations() {
        if (!CONFIG.animationEnabled) return;

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('[data-aos]').forEach(function (el) {
            el.classList.add('aos-init');
            observer.observe(el);
        });
    }

    // ==========================================
    // INDUSTRY EXPLORER (Secure Implementation)
    // ==========================================
    const industryData = [
        { name: 'Real Estate', icon: '🏠', category: 'professional', desc: 'Property descriptions and lead management.', label: 'Professional Services' },
        { name: 'Legal', icon: '⚖️', category: 'professional', desc: 'Contract drafting and client intake.', label: 'Professional Services' },
        { name: 'Healthcare', icon: '🏥', category: 'services', desc: 'Patient scheduling and reminders.', label: 'Field Services' },
        { name: 'E-commerce', icon: '🛍️', category: 'commerce', desc: 'Inventory sync and order management.', label: 'Commerce & Retail' },
        { name: 'SaaS', icon: '☁️', category: 'tech', desc: 'Trial conversion and churn prevention.', label: 'Tech & SaaS' },
        { name: 'Manufacturing', icon: '🏭', category: 'industrial', desc: 'Production scheduling and QC.', label: 'Industrial' },
        { name: 'HVAC', icon: '❄️', category: 'services', desc: 'Service scheduling and quoting.', label: 'Field Services' },
        { name: 'Finance', icon: '💰', category: 'professional', desc: 'Invoice processing and compliance.', label: 'Professional Services' },
        { name: 'Logistics', icon: '🚚', category: 'industrial', desc: 'Route optimization and tracking.', label: 'Industrial' },
        { name: 'Education', icon: '🎓', category: 'services', desc: 'Enrollment and course management.', label: 'Field Services' },
        { name: 'Retail', icon: '🏪', category: 'commerce', desc: 'POS integration and loyalty.', label: 'Commerce & Retail' },
        { name: 'Consulting', icon: '💼', category: 'professional', desc: 'Proposal generation and tracking.', label: 'Professional Services' }
    ];

    function initIndustryExplorer() {
        const grid = document.getElementById('industryGrid');
        const categoryBtns = document.querySelectorAll('.category-btn');
        const searchInput = document.getElementById('industrySearch');

        if (!grid) return;

        let currentCategory = 'all';
        let searchTerm = '';

        function renderCards() {
            // Clear grid safely
            while (grid.firstChild) {
                grid.removeChild(grid.firstChild);
            }

            const filtered = industryData.filter(function (ind) {
                const matchesCategory = currentCategory === 'all' || ind.category === currentCategory;
                const matchesSearch = ind.name.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1 ||
                    ind.desc.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1;
                return matchesCategory && matchesSearch;
            });

            filtered.forEach(function (industry, index) {
                const card = Security.createElement('div', { 'class': 'industry-card' });
                card.style.animationDelay = (index * 0.1) + 's';

                // Build card content safely (using textContent, not innerHTML)
                const header = Security.createElement('div', { 'class': 'card-header' });

                const icon = Security.createElement('div', { 'class': 'card-icon' });
                icon.textContent = industry.icon;

                const titleWrap = Security.createElement('div', { 'class': 'card-title-wrap' });
                const title = Security.createElement('div', { 'class': 'card-title' });
                title.textContent = industry.name;
                const category = Security.createElement('div', { 'class': 'card-category' });
                category.textContent = industry.label;

                titleWrap.appendChild(title);
                titleWrap.appendChild(category);
                header.appendChild(icon);
                header.appendChild(titleWrap);

                const desc = Security.createElement('p', { 'class': 'card-description' });
                desc.textContent = industry.desc;

                const arrow = Security.createElement('div', { 'class': 'card-arrow' });
                arrow.textContent = 'Explore Use Cases →';

                card.appendChild(header);
                card.appendChild(desc);
                card.appendChild(arrow);

                card.addEventListener('click', function () {
                    // Safe scroll to CTA
                    const cta = document.getElementById('final-cta');
                    if (cta) {
                        cta.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });

                grid.appendChild(card);
            });
        }

        // Category filtering
        categoryBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                categoryBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                currentCategory = btn.dataset.category || 'all';
                renderCards();
            });
        });

        // Search with debounce
        let searchTimeout;
        if (searchInput) {
            searchInput.addEventListener('input', function (e) {
                clearTimeout(searchTimeout);
                searchTimeout = setTimeout(function () {
                    searchTerm = Security.sanitizeText(e.target.value);
                    renderCards();
                }, 300);
            });
        }

        renderCards();
    }

    // ==========================================
    // ROI CALCULATOR (Sanitized Inputs)
    // ==========================================
    function initROICalculator() {
        const staffInput = document.getElementById('staffCount');
        const wageInput = document.getElementById('hourlyWage');
        const percentSlider = document.getElementById('taskPercent');
        const percentValue = document.getElementById('taskPercentValue');
        const wasteDisplay = document.getElementById('annualWaste');
        const aiCostDisplay = document.getElementById('aiCost');
        const savingsDisplay = document.getElementById('firstYearSavings');

        if (!staffInput || !wageInput || !percentSlider) return;

        function calculate() {
            // Sanitize inputs with bounds
            const staff = Security.sanitizeNumber(staffInput.value, 1, 1000, 3);
            const wage = Security.sanitizeNumber(wageInput.value, 10, 500, 25);
            const percent = Security.sanitizeNumber(percentSlider.value, 0, 100, 60);

            // Update percent display
            if (percentValue) {
                percentValue.textContent = percent + '%';
            }

            // Calculate
            const weeklyHours = 40;
            const weeksPerYear = 52;
            const annualWaste = staff * wage * weeklyHours * weeksPerYear * (percent / 100);
            const aiCost = annualWaste * 0.15;
            const savings = annualWaste - aiCost;

            // Update displays safely
            if (wasteDisplay) {
                wasteDisplay.textContent = '$' + Math.round(annualWaste).toLocaleString();
            }
            if (aiCostDisplay) {
                aiCostDisplay.textContent = '~$' + Math.round(aiCost).toLocaleString();
            }
            if (savingsDisplay) {
                savingsDisplay.textContent = '$' + Math.round(savings).toLocaleString();
            }
        }

        staffInput.addEventListener('input', calculate);
        wageInput.addEventListener('input', calculate);
        percentSlider.addEventListener('input', calculate);

        calculate();
    }

    // ==========================================
    // WORKER TABS
    // ==========================================
    function initWorkerTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const cards = document.querySelectorAll('.worker-card');

        if (!tabs.length || !cards.length) return;

        tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                const target = tab.dataset.tab;

                tabs.forEach(function (t) { t.classList.remove('active'); });
                tab.classList.add('active');

                cards.forEach(function (card) {
                    card.classList.remove('active');
                    if (card.id === 'tab-' + target) {
                        card.classList.add('active');
                    }
                });
            });
        });
    }

    // ==========================================
    // FAQ ACCORDION
    // ==========================================
    function initFAQAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(function (item) {
            const question = item.querySelector('.faq-question');
            if (!question) return;

            question.addEventListener('click', function () {
                const isOpen = item.classList.contains('open');

                faqItems.forEach(function (i) {
                    i.classList.remove('open');
                    const q = i.querySelector('.faq-question');
                    if (q) q.setAttribute('aria-expanded', 'false');
                });

                if (!isOpen) {
                    item.classList.add('open');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }

    // ==========================================
    // TASK COUNTER
    // ==========================================
    function initTaskCounter() {
        const counter = document.getElementById('taskCounter');
        if (!counter) return;

        let baseCount = CONFIG.counterBaseValue;

        function updateCounter() {
            baseCount += Math.floor(Math.random() * 3);
            counter.textContent = baseCount.toLocaleString();
        }

        function scheduleUpdate() {
            const delay = 2000 + Math.random() * 3000;
            setTimeout(function () {
                updateCounter();
                scheduleUpdate();
            }, delay);
        }

        scheduleUpdate();
    }

    // ==========================================
    // BURNOUT METER
    // ==========================================
    function initBurnoutMeter() {
        const slider = document.getElementById('burnoutSlider');
        const fill = document.getElementById('meterFill');
        const status = document.getElementById('meterStatus');

        if (!slider || !fill || !status) return;

        const statusText = status.querySelector('.status-text');

        function updateMeter() {
            const value = Security.sanitizeNumber(slider.value, 0, 100, 30);
            fill.style.width = value + '%';

            if (!statusText) return;

            if (value < 30) {
                statusText.textContent = 'Sustainable';
                statusText.style.color = '#22c55e';
            } else if (value < 60) {
                statusText.textContent = 'Heavy Load';
                statusText.style.color = '#f59e0b';
            } else if (value < 80) {
                statusText.textContent = 'Burnout Risk';
                statusText.style.color = '#ef4444';
            } else {
                statusText.textContent = 'Critical Capacity!';
                statusText.style.color = '#ef4444';
            }
        }

        slider.addEventListener('input', updateMeter);
        updateMeter();
    }

    // ==========================================
    // SMOOTH SCROLL
    // ==========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // ==========================================
    // EXTERNAL LINKS SECURITY
    // ==========================================
    function initExternalLinks() {
        // Add rel="noopener noreferrer" to all external links
        document.querySelectorAll('a[href^="http"]').forEach(function (link) {
            if (!link.host.includes(window.location.host)) {
                link.setAttribute('rel', 'noopener noreferrer');
                link.setAttribute('target', '_blank');
            }
        });
    }

    // ==========================================
    // INIT ON DOM READY
    // ==========================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})(window, document);
