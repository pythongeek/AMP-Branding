/**
 * Agentic Pro - AI Automation Page Logic
 * File: assets/js/page-ai-automation.js
 * Version: 1.0.2 (Section 6 Dark Theme Fix)
 * Updated: 2026-01-11
 * Page-specific interactive features for the AI Automation service page
 */

// ============================================
// SECTION 6: DARK THEME INLINE STYLE OVERRIDE
// Fix invisible text caused by inline style="color: #0A1628 !important;"
// ============================================
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        const section6 = document.getElementById('how-it-works');
        if (!section6) return;

        // Fix all elements with inline dark color styles
        const allElements = section6.querySelectorAll('*');
        allElements.forEach(function (el) {
            const inlineColor = el.style.color;
            if (inlineColor && (inlineColor.includes('#0A1628') || inlineColor.includes('#0a1628') || inlineColor.includes('rgb(10, 22, 40)'))) {
                el.style.setProperty('color', '#ffffff', 'important');
            }
        });

        // Specifically fix the main h2
        const mainH2 = section6.querySelector('h2');
        if (mainH2 && mainH2.style.color) {
            mainH2.style.setProperty('color', '#ffffff', 'important');
        }

        // Fix any .text-navy-dark elements
        section6.querySelectorAll('.text-navy-dark, [class*="text-navy"]').forEach(function (el) {
            el.style.setProperty('color', '#ffffff', 'important');
        });

        // Fix bg-white containers to dark glass
        section6.querySelectorAll('.bg-white, .bg-\\[\\#F8F9FA\\]').forEach(function (el) {
            el.style.setProperty('background', 'rgba(10, 22, 40, 0.6)', 'important');
            el.style.setProperty('border-color', 'rgba(255, 255, 255, 0.1)', 'important');
        });

        // Make section background transparent
        section6.style.setProperty('background', 'transparent', 'important');
    });
})();

// ============================================
// SECTION 7: DARK THEME INLINE STYLE OVERRIDE
// ============================================
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        const section7 = document.getElementById('work-framework');
        if (!section7) return;

        // Fix all elements with inline dark color styles
        section7.querySelectorAll('*').forEach(function (el) {
            const inlineColor = el.style.color;
            if (inlineColor && (inlineColor.includes('#0A1628') || inlineColor.includes('#0a1628') || inlineColor.includes('rgb(10, 22, 40)'))) {
                el.style.setProperty('color', '#ffffff', 'important');
            }
        });

        // Specifically fix all headings
        section7.querySelectorAll('h2, h3, h4, h5').forEach(function (el) {
            if (el.style.color) {
                el.style.setProperty('color', '#ffffff', 'important');
            }
        });

        // Fix bg-white containers to dark glass
        section7.querySelectorAll('.bg-white').forEach(function (el) {
            el.style.setProperty('background', 'rgba(10, 22, 40, 0.6)', 'important');
            el.style.setProperty('border-color', 'rgba(255, 255, 255, 0.1)', 'important');
        });

        // Fix framework cards with light backgrounds
        section7.querySelectorAll('.framework-card, [class*="bg-green-50"], [class*="bg-amber-50"], [class*="bg-red-50"]').forEach(function (el) {
            el.style.setProperty('background', 'rgba(10, 22, 40, 0.6)', 'important');
        });

        // Fix colored text that becomes invisible
        section7.querySelectorAll('.text-green-900, .text-amber-900, .text-red-900').forEach(function (el) {
            el.style.setProperty('color', '#ffffff', 'important');
        });

        section7.querySelectorAll('[class*="-900/70"], [class*="-900/80"]').forEach(function (el) {
            el.style.setProperty('color', '#9ca3af', 'important');
        });

        // Make section background transparent
        section7.style.setProperty('background', 'transparent', 'important');
    });
})();

// ============================================
// SECTION 9: DARK THEME FIX & ACCORDION ENHANCEMENT
// ============================================
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        const section9 = document.getElementById('use-case-deep-dives');
        if (!section9) return;

        // Fix background
        section9.style.setProperty('background', 'transparent', 'important');

        // Fix light background containers
        section9.querySelectorAll('.bg-red-50, .bg-gray-50, .bg-green-50, .bg-blue-50').forEach(function (el) {
            el.style.setProperty('background', 'rgba(255, 255, 255, 0.05)', 'important');
        });

        // Fix dark text to be visible
        section9.querySelectorAll('.text-gray-700, .text-gray-600').forEach(function (el) {
            el.style.setProperty('color', '#9ca3af', 'important');
        });

        section9.querySelectorAll('.text-green-900, .text-blue-900, .text-red-900').forEach(function (el) {
            el.style.setProperty('color', '#ffffff', 'important');
        });

        section9.querySelectorAll('.text-green-600, .text-blue-600, .text-red-600').forEach(function (el) {
            // Keep accent colors but make them brighter
            const currentColor = window.getComputedStyle(el).color;
            if (currentColor.includes('22, 163, 74')) el.style.setProperty('color', '#4ade80', 'important');
            if (currentColor.includes('37, 99, 235')) el.style.setProperty('color', '#60a5fa', 'important');
            if (currentColor.includes('220, 38, 38')) el.style.setProperty('color', '#f87171', 'important');
        });

        // Fix bg-gray-100 code blocks
        section9.querySelectorAll('.bg-gray-100').forEach(function (el) {
            el.style.setProperty('background', 'rgba(0, 0, 0, 0.3)', 'important');
            el.style.setProperty('color', '#28CCCD', 'important');
        });

        // Fix stage-card and stage-header
        section9.querySelectorAll('.stage-card').forEach(function (el) {
            el.style.setProperty('background', 'rgba(10, 22, 40, 0.6)', 'important');
            el.style.setProperty('border-color', 'rgba(255, 255, 255, 0.1)', 'important');
        });

        section9.querySelectorAll('.stage-header').forEach(function (el) {
            el.style.setProperty('background', 'rgba(40, 204, 205, 0.2)', 'important');
            el.style.setProperty('color', '#28CCCD', 'important');
        });

        // Fix architecture-box
        section9.querySelectorAll('.architecture-box').forEach(function (el) {
            el.style.setProperty('background', 'rgba(10, 22, 40, 0.6)', 'important');
        });

        // Enhanced accordion toggle for old HTML
        window.toggleAccordion = function (button) {
            const item = button.closest('.accordion-item');
            if (!item) return;

            const content = item.querySelector('.accordion-content');
            const icon = button.querySelector('.toggle-icon');

            // Toggle visibility
            if (content.style.display === 'none' || content.style.display === '') {
                content.style.display = 'block';
                content.style.maxHeight = content.scrollHeight + 'px';
                if (icon) icon.style.transform = 'rotate(180deg)';
                item.classList.add('active');
            } else {
                content.style.display = 'none';
                content.style.maxHeight = '0';
                if (icon) icon.style.transform = 'rotate(0deg)';
                item.classList.remove('active');
            }
        };
    });
})();

// ============================================
// 1. FAQ & ACCORDION HELPERS (SEC-1, SEC-2, SEC-9)
// ============================================

window.toggleFaq = function (btn) {
    const container = btn.closest('.faq-item') || btn.parentElement;
    const content = container.querySelector('.faq-content') || btn.nextElementSibling;
    const icon = btn.querySelector('.material-symbols-outlined');

    if (!content) return;

    content.classList.toggle('hidden');

    if (icon) {
        icon.style.transform = content.classList.contains('hidden') ? 'rotate(0deg)' : 'rotate(180deg)';
    }
};

window.toggleAccordion = function (button) {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    if (!isActive) {
        item.classList.add('active');
    }
};

// ============================================
// 2. MODAL SYSTEM (GENERAL & NICHE)
// ============================================

window.openModal = function (id = 'niche-modal') {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
};

window.closeModal = function (id = 'niche-modal') {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    }
};

// ============================================
// 3. INTERACTIVE LAYERS (SEC-10)
// ============================================

window.toggleLayer = function (element) {
    const isActive = element.classList.contains('active');
    document.querySelectorAll('.stack-layer').forEach(layer => {
        layer.classList.remove('active');
    });
    if (!isActive) {
        element.classList.add('active');
    }
};

// ============================================
// 3b. INTERACTIVE JOURNEY STEPS (SEC-12)
// ============================================

window.toggleStep = function (element) {
    const isActive = element.classList.contains('active');

    // Close ALL step cards first (accordion behavior)
    document.querySelectorAll('.step-card').forEach(step => {
        step.classList.remove('active');
    });

    // If clicked step was not active, open it
    if (!isActive) {
        element.classList.add('active');
    }
};

// ============================================
// 3c. CASE STUDY FILTERS & MODAL (SEC-13)
// ============================================

// Active filters state
var activeFilters = {
    industry: 'all',
    outcome: 'all',
    size: 'all'
};

// Set filter and update cards
window.setFilter = function (filterType, value) {
    activeFilters[filterType] = value;

    // Update button states
    var filterContainer = document.getElementById(filterType + '-filter');
    if (filterContainer) {
        var buttons = filterContainer.querySelectorAll('.btn-filter');
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].classList.remove('active');
        }
        // Find the clicked button and add active
        var clickedBtn = filterContainer.querySelector('[onclick*="' + value + '"]');
        if (clickedBtn) {
            clickedBtn.classList.add('active');
        }
    }

    // Filter the cards
    filterCards();
};

function filterCards() {
    var cards = document.querySelectorAll('.case-card');
    var visibleCount = 0;

    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var industry = card.getAttribute('data-industry');
        var outcome = card.getAttribute('data-outcome');
        var size = card.getAttribute('data-size');

        var matchIndustry = activeFilters.industry === 'all' || industry === activeFilters.industry;
        var matchOutcome = activeFilters.outcome === 'all' || outcome === activeFilters.outcome;
        var matchSize = activeFilters.size === 'all' || size === activeFilters.size;

        if (matchIndustry && matchOutcome && matchSize) {
            card.classList.remove('hidden', 'fade-out');
            visibleCount++;
        } else {
            card.classList.add('fade-out');
            setTimeout(function (c) {
                c.classList.add('hidden');
            }, 300, card);
        }
    }

    // Update count display
    var countDisplay = document.getElementById('count-display');
    if (countDisplay) {
        countDisplay.innerText = visibleCount;
    }
}

// Case study data for modal
var caseStudies = {
    spark: {
        title: 'Spark Digital',
        content: '<div class="space-y-6"><h3 class="text-xl font-bold">The Challenge</h3><p class="text-gray-600">Spark Digital was drowning in manual reporting and content creation tasks, limiting their capacity to take on new clients.</p><h3 class="text-xl font-bold mt-6">The Solution</h3><p class="text-gray-600">Implemented AI-powered content drafting and automated reporting dashboards, freeing up 40+ hours per week.</p><h3 class="text-xl font-bold mt-6">The Results</h3><div class="grid grid-cols-2 gap-4 mt-4"><div class="p-6 bg-teal-50 rounded-2xl text-center"><p class="text-3xl font-black text-teal-600">2.5X</p><p class="text-xs text-gray-500 uppercase">Client Growth</p></div><div class="p-6 bg-purple-50 rounded-2xl text-center"><p class="text-3xl font-black text-purple-600">15X</p><p class="text-xs text-gray-500 uppercase">ROI in Year 1</p></div></div></div>'
    },
    bakery: {
        title: 'Sweet Crumb Bakery',
        content: '<div class="space-y-6"><h3 class="text-xl font-bold">The Challenge</h3><p class="text-gray-600">Owner Maria was spending 30 hours per week on social media, customer feedback, and administrative tasks instead of growing her business.</p><h3 class="text-xl font-bold mt-6">The Solution</h3><p class="text-gray-600">AI-powered social media scheduling, automated review responses, and customer feedback aggregation.</p><h3 class="text-xl font-bold mt-6">The Results</h3><div class="grid grid-cols-2 gap-4 mt-4"><div class="p-6 bg-teal-50 rounded-2xl text-center"><p class="text-3xl font-black text-teal-600">25hr</p><p class="text-xs text-gray-500 uppercase">Saved Weekly</p></div><div class="p-6 bg-green-50 rounded-2xl text-center"><p class="text-3xl font-black text-green-600">3rd</p><p class="text-xs text-gray-500 uppercase">Location Opened</p></div></div></div>'
    }
};

// Open case study modal
window.openStory = function (storyId) {
    var modal = document.getElementById('case-study-modal');
    var modalTitle = document.getElementById('modal-title');
    var modalBody = document.getElementById('modal-body');

    if (!modal || !caseStudies[storyId]) return;

    var study = caseStudies[storyId];
    if (modalTitle) modalTitle.innerText = study.title;
    if (modalBody) modalBody.innerHTML = study.content;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
};

// Close case study modal
window.closeStory = function () {
    var modal = document.getElementById('case-study-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
};

// Close modal on escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        window.closeStory();
    }
});

// ============================================
// 4. COST CALCULATOR LOGIC (SEC-10)
// ============================================

function initCostCalculator() {
    const slider = document.getElementById('cost-slider');
    const intensityVal = document.getElementById('intensity-val');
    const aiMonthly = document.getElementById('ai-monthly');
    const savingsVal = document.getElementById('savings-val');
    const aiStackPrice = document.getElementById('ai-stack-price');
    const aiBarWidth = document.getElementById('ai-bar-width');

    if (!slider) return;

    const pricing = {
        1: { label: 'Low', cost: 950, human: 5000 },
        2: { label: 'Medium', cost: 2270, human: 15000 },
        3: { label: 'High', cost: 5400, human: 45000 }
    };

    slider.addEventListener('input', () => {
        const val = pricing[slider.value];
        if (intensityVal) intensityVal.innerText = val.label;
        if (aiMonthly) aiMonthly.innerText = `$${val.cost.toLocaleString()}`;
        if (aiStackPrice) aiStackPrice.innerText = `$${val.cost.toLocaleString()}/mo`;
        if (savingsVal) savingsVal.innerText = `$${(val.human - val.cost).toLocaleString()}`;

        if (aiBarWidth) {
            const perc = (val.cost / val.human) * 100;
            aiBarWidth.style.width = `${perc}%`;
        }
    });
}

// ============================================
// 5. DECISION QUIZ (SEC-7)
// ============================================

window.nextStep = function (step) {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const nextStepEl = document.getElementById(`quiz-step-${step}`);
    if (nextStepEl) nextStepEl.classList.remove('hidden');
};

window.showResult = function (type) {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const result = document.getElementById('quiz-result');
    const title = document.getElementById('result-title');
    const desc = document.getElementById('result-desc');
    const icon = document.getElementById('result-icon');

    if (!result || !title || !desc || !icon) return;

    const config = {
        human: {
            t: "Keep It Human (Type 3)",
            d: "This task relies on intuition. Use AI only for logistical prep.",
            i: 'person'
        },
        augment: {
            t: "Augment with AI (Type 2)",
            d: "Leverage AI for 70% of the draft. Final 30% is human judgment.",
            i: 'bolt'
        },
        automate: {
            t: "Automate Fully (Type 1)",
            d: "Prime candidate for 100% automation. Free up your time today!",
            i: 'robot'
        }
    }[type] || { t: "Automate Fully", d: "Standard automation candidate.", i: 'robot' };

    title.innerText = config.t;
    desc.innerText = config.d;
    icon.innerHTML = `<span class="material-symbols-outlined text-brand-teal text-7xl">${config.i}</span>`;
    result.classList.remove('hidden');
};

window.resetQuiz = function () {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const firstStep = document.getElementById('quiz-step-1');
    if (firstStep) firstStep.classList.remove('hidden');
};

// =========================================================================
// 6. SECTION 3: INTERACTIVE NICHE EXPLORER (Advanced Physics-Based)
// =========================================================================

/**
 * ============================================
 * SECTION 3: INTERACTIVE NICHE EXPLORER
 * ============================================
 * 
 * Purpose: Create physics-based bubble universe (desktop)
 *          and filterable grid (mobile) for 40+ marketing niches
 * 
 * Dependencies: None (Vanilla JS)
 * Browser Support: Modern browsers (ES6+)
 */


; (function () {
    'use strict';

    // ============================================
    // SECTION 3: NICHE EXPLORER (Interactive)
    // ============================================

    const nicheData = {
        'digital_marketing': {
            name: 'Digital Marketing',
            icon: 'campaign',
            size: 'Large',
            color: '#4A90E2',
            painPoints: [
                { title: 'The Lead Response Lag', desc: 'Leads cool down after 5 minutes. If you respond in 2 hours, you have already lost 80% conversion probability.' },
                { title: 'Data Attribution Chaos', desc: 'Spending thousands on ads but not knowing which dollar actually turned into a customer.' },
                { title: 'Manual Reporting Hell', desc: 'Spending 10 hours a month building reports for yourself or clients that they barely read.' }
            ],
            automations: [
                { title: 'AI Lead Triage Engine', replaces: 'Junior Sales/SDR', impact: '100% leads contacted in <60s', desc: 'Instantly qualifies leads via AI chat/SMS and books them into your calendar based on intent.' },
                { title: 'Predictive ROI Dashboard', replaces: 'Manual Analytics', impact: 'Real-time budget allocation', desc: 'Syncs ad spend with CRM closed deals to tell you exactly which campaigns are profitable.' }
            ],
            transformation: { before: 'Manual follow-ups, guessed ROI, 60hr weeks.', after: 'Automated qualification, 3x higher ROAS, 20hrs reclaimed.' }
        },
        'seo': {
            name: 'SEO & Ranking',
            icon: 'query_stats',
            size: 'Medium',
            color: '#16A085',
            painPoints: [
                { title: 'The Algorithm Chase', desc: 'Google updates every week. Staying optimized manually is a full-time job that never ends.' },
                { title: 'Technical Debt', desc: 'Missing alt tags, broken links, and schema errors that sink your rankings silently.' }
            ],
            automations: [
                { title: 'Autonomous Technical Auditor', replaces: 'Manual SEO Audit', impact: 'Always-on health monitoring', desc: 'AI agent crawls your site daily, fixes meta-descriptions, and auto-generates internal link structures.' },
                { title: 'AEO Entity Builder', replaces: 'Keyword Stuffing', impact: 'Citation in AI Search (GPT/Perplexity)', desc: 'Automatically formats your data into Schema.org entities so AI Answer Engines cite you as the primary source.' }
            ],
            transformation: { before: 'Invisible to AI, declining rank, manual updates.', after: 'AI Search Authority, automated health, #1 local presence.' }
        },
        'content': {
            name: 'Content Marketing',
            icon: 'edit_note',
            size: 'Large',
            color: '#9B59B6',
            painPoints: [
                { title: 'The Content Treadmill', desc: 'One blog post takes 4 hours. You need 5 per week to stay relevant. The math doesn\'t add up.' },
                { title: 'Tone Inconsistency', desc: 'Hiring freelancers results in a brand voice that sounds like 5 different people.' }
            ],
            automations: [
                { title: 'AI Voice Cloning Engine', replaces: 'Ghostwriting Fees', impact: '10x content volume', desc: 'Trained on your past writing to produce articles, newsletters, and scripts that sound exactly like you.' },
                { title: 'Multimodal Repurposer', replaces: 'VAs/Editors', impact: '1 Blog → 15 Channel Assets', desc: 'Automatically turns one long blog into 5 Tweets, 3 LinkedIn posts, 1 Newsletter, and 2 Video scripts.' }
            ],
            transformation: { before: '1 post per month, burn out, generic voice.', after: 'Daily omnipresence, your voice, 15 mins review time.' }
        },
        'google_ads': {
            name: 'Google Ads / PPC',
            icon: 'ads_click',
            size: 'Medium',
            color: '#E67E22',
            painPoints: [
                { title: 'The Budget Burn', desc: 'Broad match keywords eating your budget on irrelevant clicks while you aren\'t looking.' },
                { title: 'Creative Fatigue', desc: 'Running the same ad for 3 months because you don\'t have time to test new headlines.' }
            ],
            automations: [
                { title: 'Intent-Based Bid Bot', replaces: 'Manual Bid Tweak', impact: '30% lower CPA', desc: 'Adjusts bids in real-time based on historical conversion weather, time, and user intent signals.' },
                { title: 'AI Copy Challenger', replaces: 'A/B Test Design', impact: 'Continuous CTR growth', desc: 'Generates and deploys 50 new headline variations weekly, killing losers and scaling winners automatically.' }
            ],
            transformation: { before: 'Set-and-forget waste, flat CTR, manual bidding.', after: 'Predictive scaling, 24/7 optimization, clear ROI.' }
        },
        'social_media': {
            name: 'Social Media',
            icon: 'share_reviews',
            size: 'Medium',
            color: '#E74C3C',
            painPoints: [
                { title: 'The Engagement Hole', desc: 'Comments and DMs sitting for days because you are too busy running the business.' },
                { title: 'Platform Context Gap', desc: 'Posting the same link on Twitter and Instagram and wondering why it fails.' }
            ],
            automations: [
                { title: 'AI Community Manager', replaces: 'Social Media Manager', impact: '100% engagement rate', desc: 'Responds to every comment and DM with your brand\'s specific knowledge base instantly.' },
                { title: 'Viral Trend Matcher', replaces: 'Doom-scrolling', impact: 'Real-time relevancy', desc: 'Monitors industry trends and drafts relevant "newsjack" posts for your approval every morning.' }
            ],
            transformation: { before: 'Silent comments, ghost town feed, manual posting.', after: 'Thriving community, instant DMs, 24/7 engagement.' }
        },
        'ranking': {
            name: 'Ranking (GEO/GEO)',
            icon: 'location_on',
            size: 'Small',
            color: '#F1C40F',
            painPoints: [
                { title: 'Local Invisibility', desc: 'Being 500 meters away from a customer but losing them to a competitor with more reviews.' },
                { title: 'Zero-Click Search', desc: 'People getting answers from AI Overviews and never visiting your site.' }
            ],
            automations: [
                { title: 'Review Loop Automator', replaces: 'Asking manually', impact: '4.9 Star Reputation', desc: 'Triggers personalized text/email requests exactly 1 hour after a positive service interaction.' },
                { title: 'GEO Map Dominator', replaces: 'Basic Local SEO', impact: 'Top 3 Map Pack Domination', desc: 'AI agent creates local landing pages for every micro-neighborhood you serve.' }
            ],
            transformation: { before: 'Hidden on Page 2, few reviews, low trust.', after: 'Map Pack dominance, automated reviews, 5-star brand.' }
        }
    };

    function initBubbleCloud() {
        const cloud = document.getElementById('bubble-cloud');
        if (!cloud || cloud.children.length > 0) return; // Prevent duplicate init/content

        Object.entries(nicheData).forEach(([key, data], index) => {
            const bubble = document.createElement('div');
            bubble.className = `bubble flex flex-col items-center justify-center rounded-full text-center p-6 border border-white/10 shadow-lg`;

            // Handle different sizes
            const sizeMap = { 'Small': '140px', 'Medium': '180px', 'Large': '220px' };
            bubble.style.width = sizeMap[data.size];
            bubble.style.height = sizeMap[data.size];
            bubble.style.background = `radial-gradient(circle at top left, ${data.color}44, transparent)`;
            bubble.style.animationDelay = `${index * 0.5}s`;

            bubble.innerHTML = `
                <span class="material-symbols-outlined text-4xl mb-2" style="color: ${data.color}">${data.icon}</span>
                <h3 class="font-bold text-sm md:text-base leading-tight">${data.name}</h3>
                <span class="text-[10px] uppercase tracking-widest mt-2 opacity-50">Explore &rarr;</span>
            `;

            bubble.onclick = () => openModal(key);
            cloud.appendChild(bubble);
        });
    }

    function openModal(key) {
        const modal = document.getElementById('niche-modal');
        const content = document.getElementById('modal-content');
        const data = nicheData[key];

        if (!modal || !content) return;

        if (!data) {
            content.innerHTML = `<h2 class="text-3xl font-black mb-6">Custom AI Automation Roadmap</h2><p>Your business is unique. We build custom n8n agents and AI workflows for any industry. Let's talk.</p>`;
        } else {
            content.innerHTML = `
                <div class="flex items-center gap-6 mb-10">
                    <div class="w-20 h-20 rounded-3xl flex items-center justify-center bg-white/5 border border-white/10" style="color: ${data.color}">
                        <span class="material-symbols-outlined text-5xl">${data.icon}</span>
                    </div>
                    <div>
                        <h2 class="text-4xl font-black text-white">${data.name}</h2>
                        <p class="text-gray-400 font-bold uppercase tracking-widest text-sm">Automation Readiness: ⭐⭐⭐⭐⭐</p>
                    </div>
                </div>

                <div class="grid md:grid-cols-2 gap-12">
                    <div>
                        <h3 class="text-xl font-black mb-6 flex items-center gap-2">
                            <span class="material-symbols-outlined text-red-500">trending_down</span>
                            What's Killing Your Growth
                        </h3>
                        <div class="space-y-6">
                            ${data.painPoints.map(p => `
                                <div class="border-l-4 border-red-500/20 pl-4">
                                    <h4 class="font-bold text-red-400">${p.title}</h4>
                                    <p class="text-gray-400 text-sm">${p.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div>
                        <h3 class="text-xl font-black mb-6 flex items-center gap-2">
                            <span class="material-symbols-outlined text-green-500">robot_2</span>
                            The AI Solution
                        </h3>
                        <div class="space-y-4">
                            ${data.automations.map(a => `
                                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 hover:border-[#28CCCD]/50 transition-colors">
                                    <div class="flex justify-between items-start mb-2">
                                        <h4 class="font-black text-sm uppercase text-gray-200">${a.title}</h4>
                                        <span class="text-[10px] bg-green-500/20 text-green-400 px-2 py-1 rounded-full font-bold">REPLACES: ${a.replaces}</span>
                                    </div>
                                    <p class="text-xs text-gray-400 mb-2">${a.desc}</p>
                                    <div class="text-xs font-bold text-[#28CCCD]">IMPACT: ${a.impact}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>

                <div class="mt-12 p-8 bg-[#0A1628] border border-white/10 rounded-[2rem] text-white">
                    <div class="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h4 class="text-2xl font-black mb-2 text-white">The Transformation</h4>
                            <div class="space-y-3 opacity-90">
                                <p class="text-sm text-gray-300"><span class="text-red-400 font-bold">BEFORE:</span> ${data.transformation.before}</p>
                                <p class="text-sm text-gray-300"><span class="text-green-400 font-bold">AFTER:</span> ${data.transformation.after}</p>
                            </div>
                        </div>
                        <div class="text-center">
                            <button class="bg-[#28CCCD] text-[#0A1628] px-8 py-4 rounded-xl font-black text-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(40,204,205,0.3)]" onclick="window.location.href='#contact'">
                                Book My ${data.name} Audit
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

        modal.classList.remove('hidden');
        document.body.classList.add('modal-active');
    }

    // Expose close function to window for onclick handlers
    window.closeModal = function () {
        const modal = document.getElementById('niche-modal');
        if (modal) modal.classList.add('hidden');
        document.body.classList.remove('modal-active');
    }

    // Expose open function to window (if needed)
    window.openModal = function (key) {
        openModal(key);
    };

    // Initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBubbleCloud);
    } else {
        initBubbleCloud();
    }

})();


// page-1,SEC 4. 
// ============================================

; (function () {
    // Calculator Logic
    const hrsInput = document.getElementById('hrs-input');
    if (!hrsInput) return;

    const hvInput = document.getElementById('hv-input');
    const functionChecks = document.querySelectorAll('.function-check');

    const hrsVal = document.getElementById('hrs-val');
    const hvVal = document.getElementById('hv-val');
    const prodHrs = document.getElementById('prod-hrs');
    const reqHrs = document.getElementById('req-hrs');
    const gapHrs = document.getElementById('gap-hrs');
    const gapHrsSummary = document.getElementById('gap-hrs-summary');
    const prodGauge = document.getElementById('prod-gauge');
    const reqGauge = document.getElementById('req-gauge');
    const burnoutWarning = document.getElementById('burnout-warning');

    function updateRangeBackground(input) {
        const value = ((input.value - input.min) / (input.max - input.min)) * 100;
        input.style.background = `linear-gradient(to right, #28CCCD ${value}%, #e5e7eb ${value}%)`;
    }

    function calculate() {
        if (!hrsInput || !hvInput) return;

        const hours = parseInt(hrsInput.value) || 0;
        const hvPercent = parseInt(hvInput.value) || 0;
        const checkedCount = Array.from(functionChecks).filter(cb => cb.checked).length;

        // Update display values
        if (hrsVal) hrsVal.textContent = hours;
        if (hvVal) hvVal.textContent = hvPercent;

        // Context Switching Tax: 5% penalty per concurrent function managed
        const contextTax = checkedCount * 0.05;
        const efficiency = Math.max(0.1, (hvPercent / 100) - contextTax);

        // Calculate REAL productive hours (Hours * Efficiency)
        const productive = (hours * efficiency).toFixed(1);
        if (prodHrs) prodHrs.textContent = productive + ' hrs';

        // Calculate required hours (10-15 hrs per function depending on complexity, simplify to 12)
        const required = checkedCount * 12;
        if (reqHrs) reqHrs.textContent = required + ' hrs';

        // Calculate gap
        const gap = Math.max(0, required - productive).toFixed(1);
        if (gapHrs) gapHrs.textContent = gap;
        if (gapHrsSummary) gapHrsSummary.textContent = gap;

        // Determine Burnout Risk
        if (burnoutWarning) {
            if (hours > 55 || gap > 40) {
                burnoutWarning.classList.remove('hidden');
                burnoutWarning.innerHTML = hours > 60 ? "⚠️ CRITICAL BURNOUT RISK" : "⚠️ HIGH BURNOUT RISK";
            } else {
                burnoutWarning.classList.add('hidden');
            }
        }

        // Update gauges
        // Max Reference: 140 hours (extreme case)
        const maxHrs = 140;

        if (prodGauge) {
            const prodWidth = Math.min(100, (productive / maxHrs) * 100);
            prodGauge.style.width = prodWidth + '%';
        }

        if (reqGauge) {
            const reqWidth = Math.min(100, (required / maxHrs) * 100);
            reqGauge.style.width = reqWidth + '%';

            // Color logic for required gauge
            if (required > 80) {
                reqGauge.className = 'h-full transition-all duration-700 ease-out bg-red-600';
            } else if (required > 50) {
                reqGauge.className = 'h-full transition-all duration-700 ease-out bg-orange-500';
            } else {
                reqGauge.className = 'h-full transition-all duration-700 ease-out bg-green-500';
            }
        }

        // Update range backgrounds
        updateRangeBackground(hrsInput);
        updateRangeBackground(hvInput);
    }

    hrsInput.addEventListener('input', calculate);
    hvInput.addEventListener('input', calculate);
    functionChecks.forEach(cb => cb.addEventListener('change', calculate));

    // Initialize
    calculate();
})();


// ============================================
// page-1,SEC 5. 
// ============================================


// Clone Metadata
const clones = [
    {
        title: "The Marketer",
        icon: "campaign",
        gradient: "from-[#28CCCD] to-purple-600",
        replaces: ["Content writer", "Copywriter", "SEO Coordinator"],
        automations: [
            "<b>Article Factory:</b> Researches and drafts 10 SEO blogs weekly.",
            "<b>Omni-Channel Distribution:</b> Turns 1 post into 15 social assets instantly.",
            "<b>Voice Cloning:</b> Maintains your exact tone across all channels.",
            "<b>Newsletter Engine:</b> Curates and formats weekly digests automatically."
        ],
        impact: "8-10x Output Increase | $50k+ Annual Salary Saved"
    },
    {
        title: "The Salesperson",
        icon: "handshake",
        gradient: "from-[#28CCCD] to-blue-600",
        replaces: ["Junior SDR", "Lead Qualifiers", "Admin Assistants"],
        automations: [
            "<b>Lead Triage:</b> Responds to every inquiry in <45 seconds.",
            "<b>Calendar Shield:</b> Only books calls with qualified leads meeting your criteria.",
            "<b>Follow-up Ghost:</b> Never forgets a prospect, following up 7+ times automatically."
        ],
        impact: "100% Response Rate | 3x More Sales Appointments"
    },
    {
        title: "The Support",
        icon: "support_agent",
        gradient: "from-[#28CCCD] to-green-600",
        replaces: ["Customer Support Rep", "Help Desk Admin"],
        automations: [
            "<b>Instant FAQ:</b> Resolves 80% of routine tickets instantly 24/7.",
            "<b>Knowledge Integration:</b> Searches your documentation to provide exact answers.",
            "<b>Warm Hand-off:</b> Escalates complex issues to you with full summaries."
        ],
        impact: "Zero Wait Time | 90% Ticket Automation"
    },
    {
        title: "The Analyst",
        icon: "analytics",
        gradient: "from-[#28CCCD] to-orange-600",
        replaces: ["Operations Manager", "Data Entry"],
        automations: [
            "<b>Profit Monitor:</b> Tracks ad spend vs revenue in real-time.",
            "<b>Early Warning System:</b> Alerts you when a key metric drops below threshold.",
            "<b>Auto-Reporting:</b> Generates executive summaries every Monday at 8 AM."
        ],
        impact: "Total Visibility | Spot Trends 4 Weeks Faster"
    },
    {
        title: "The Admin",
        icon: "admin_panel_settings",
        gradient: "from-[#28CCCD] to-pink-600",
        replaces: ["Admin Assistant", "Bookkeeper"],
        automations: [
            "<b>Invoice Automator:</b> Matches payments to project milestones.",
            "<b>File Architect:</b> Organizes assets, client files, and contracts.",
            "<b>Data Bridge:</b> Syncs info between your CRM, Gmail, and Slack."
        ],
        impact: "20+ Hours Freed/Week | Error-Free Operations"
    },
    {
        title: "The Social Manager",
        icon: "share",
        gradient: "from-[#28CCCD] to-red-600",
        replaces: ["Social Media Agency", "Community Manager"],
        automations: [
            "<b>Sentiment Sentry:</b> Replies to positive comments instantly.",
            "<b>Community Growth:</b> Engages with industry influencers automatically.",
            "<b>Trend Jumper:</b> Drafts content based on breaking news in your niche."
        ],
        impact: "5x Engagement | 24/7 Omnipresence"
    }
];

/**
 * Open the clone modal with specific data
 */
function openCloneModal(idx) {
    const data = clones[idx];
    const modalIcon = document.getElementById('modal-icon');
    const modalImgContainer = document.getElementById('modal-img-container');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    if (!modalIcon || !modalTitle || !modalBody) return;

    modalIcon.textContent = data.icon;
    modalImgContainer.className = `w-48 h-48 rounded-full mb-8 shadow-xl bg-gradient-to-br ${data.gradient} flex items-center justify-center`;
    modalTitle.innerText = data.title;

    let bodyHtml = `
            <div>
                <h5 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Replaces These Human Roles</h5>
                <div class="flex flex-wrap gap-2">
                    ${data.replaces.map(role => `<span class="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-bold">❌ ${role}</span>`).join('')}
                </div>
            </div>
            
            <div>
                <h5 class="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Specific Core Automations</h5>
                <ul class="space-y-4">
                ${data.automations.map(auto => `<li class="flex items-start gap-3 text-sm text-gray-600"><span class="material-symbols-outlined text-[#28CCCD] text-lg">bolt</span> <span>${auto}</span></li>`).join('')}
                </ul>
            </div>
            <div class="bg-[#28CCCD] p-6 rounded-2xl text-black">
                <p class="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">Bottom Line Impact</p>
                <p class="text-xl font-black tracking-tighter">${data.impact}</p>
            </div>
        `;

    modalBody.innerHTML = bodyHtml;

    const modal = document.getElementById('clone-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

/**
 * Close the clone modal
 */
function closeCloneModal() {
    const modal = document.getElementById('clone-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

/**
 * Initialize chart animation observer
 */
function initChartAnimation() {
    const chartSection = document.getElementById('chart-section');

    if (!chartSection) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.value-bar');
                bars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    if (width) {
                        bar.style.width = width;
                    }
                });
            }
        });
    }, { threshold: 0.5 });

    observer.observe(chartSection);
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChartAnimation);
} else {
    initChartAnimation();
}

// Close modal on escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeCloneModal();
    }
});


// ============================================
// page-1,SEC 6. 
// ============================================

// Scroll Animation Logic

document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const revealUpObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => revealUpObserver.observe(el));
});














// ============================================
// ============================================
// page-1,SEC 7. DECISION TREE QUIZ LOGIC
// ============================================

// Explicitly attach to window for inline HTML access
window.nextStep = function (step) {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById('quiz-step-' + step);
    if (target) target.classList.remove('hidden');
};

window.showResult = function (type) {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const result = document.getElementById('quiz-result');
    const title = document.getElementById('result-title');
    const desc = document.getElementById('result-desc');
    const icon = document.getElementById('result-icon');

    if (!result || !title || !desc || !icon) return;

    if (type === 'human') {
        title.innerText = "Keep It Human (Type 3)";
        desc.innerText = "This task relies on timing, intuition, or human connection. Do not automate, but let AI handle the logistical prep.";
        icon.innerHTML = '<span class="material-symbols-outlined text-red-500 text-7xl">person</span>';
    } else if (type === 'augment') {
        title.innerText = "Augment with AI (Type 2)";
        desc.innerText = "Leverage AI to create 70% of the draft. Spend your energy on the final 30% that requires your unique judgment.";
        icon.innerHTML = '<span class="material-symbols-outlined text-amber-500 text-7xl">bolt</span>';
    } else {
        title.innerText = "Automate Fully (Type 1)";
        desc.innerText = "This is a prime candidate for 100% automation. Free up your time today!";
        icon.innerHTML = '<span class="material-symbols-outlined text-green-500 text-7xl">robot</span>';
    }

    result.classList.remove('hidden');
};

window.resetQuiz = function () {
    document.querySelectorAll('.quiz-step').forEach(el => el.classList.add('hidden'));
    const step1 = document.getElementById('quiz-step-1');
    if (step1) step1.classList.remove('hidden');
};

// Initialize after DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.resetQuiz);
} else {
    // If already loaded, run immediately
    window.resetQuiz();
}

// ============================================
// page-1,SEC 8.
// ============================================

// Reveal animation logic (SEC 8 specific observer)
var sec8ObserverOptions = {
    threshold: 0.1
};

var sec8Observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, sec8ObserverOptions);

document.querySelectorAll('.reveal').forEach(function (el) {
    sec8Observer.observe(el);
});

// ============================================
// page-1,SEC 9.
// ============================================

// Accordion Logic
function toggleAccordion(button) {
    const item = button.parentElement;
    const isActive = item.classList.contains('active');

    // Close all others
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('active');
    });

    // If it wasn't active, open it
    if (!isActive) {
        item.classList.add('active');
    }
}





/// ============================================
// page-1, SEC 15: Investment Reality - ROI Calculator
// ============================================

// Section 15 ROI Calculator - Global function for inline handlers
window.sec15CalcROI = function () {
    var empSlider = document.getElementById('input-employees');
    var workSlider = document.getElementById('input-workflows');
    var toolSlider = document.getElementById('input-tools');

    var valEmp = document.getElementById('val-employees');
    var valWork = document.getElementById('val-workflows');
    var valTool = document.getElementById('val-tools');

    var dispSavings = document.getElementById('display-savings');
    var dispSetup = document.getElementById('display-setup');
    var dispMonthly = document.getElementById('display-monthly');
    var dispPayback = document.getElementById('display-payback');

    if (!empSlider || !workSlider || !toolSlider) return;

    var employees = parseInt(empSlider.value);
    var workflows = parseInt(workSlider.value);
    var tools = parseInt(toolSlider.value);

    // Update display values
    if (valEmp) valEmp.innerText = employees;
    if (valWork) valWork.innerText = workflows;
    if (valTool) valTool.innerText = tools;

    // Update slider backgrounds
    function updateSliderBg(slider) {
        if (!slider) return;
        var min = parseFloat(slider.min);
        var max = parseFloat(slider.max);
        var val = parseFloat(slider.value);
        var pct = ((val - min) / (max - min)) * 100;
        slider.style.background = 'linear-gradient(to right, #28CCCD 0%, #28CCCD ' + pct + '%, #e2e8f0 ' + pct + '%, #e2e8f0 100%)';
    }
    updateSliderBg(empSlider);
    updateSliderBg(workSlider);
    updateSliderBg(toolSlider);

    // Calculate costs and savings
    var setupCost = 5000 + (workflows * 1500) + (tools * 500);
    var monthlyCost = 800 + (employees * 50) + (workflows * 300);
    var hoursSaved = employees * workflows * 6;
    var annualSavings = hoursSaved * 50 * 12;
    var paybackMonths = Math.max(1, Math.round(setupCost / (annualSavings / 12)));

    // Update displays
    if (dispSavings) dispSavings.innerText = '$' + annualSavings.toLocaleString();
    if (dispSetup) dispSetup.innerText = '$' + setupCost.toLocaleString();
    if (dispMonthly) dispMonthly.innerText = '$' + monthlyCost.toLocaleString();
    if (dispPayback) dispPayback.innerText = paybackMonths;
};

// Initialize SEC 15 calculator and attach event listeners
(function initSec15Calculator() {
    var empSlider = document.getElementById('input-employees');
    var workSlider = document.getElementById('input-workflows');
    var toolSlider = document.getElementById('input-tools');

    if (empSlider) empSlider.addEventListener('input', window.sec15CalcROI);
    if (workSlider) workSlider.addEventListener('input', window.sec15CalcROI);
    if (toolSlider) toolSlider.addEventListener('input', window.sec15CalcROI);

    // Initialize on load
    window.sec15CalcROI();
})();




/// ============================================
// page-1, SEC 16: Comparison Matrix - Row Toggle
// ============================================

// Section 16 Row Toggle - Global function for inline onclick handlers
window.toggleRow = function (el) {
    var isActive = el.classList.contains('active');

    // Accordion mode - close other rows first
    var allRows = document.querySelectorAll('.row-parent');
    for (var i = 0; i < allRows.length; i++) {
        allRows[i].classList.remove('active');
    }

    // If clicked row was not active, open it
    if (!isActive) {
        el.classList.add('active');
    }
};

// Initialize SEC 16 - auto-expand first row
(function initSec16Matrix() {
    var firstRow = document.querySelector('.row-parent');
    if (firstRow && window.toggleRow) {
        window.toggleRow(firstRow);
    }
})();


/// ============================================
// page-1, SEC 17: Myth Busting - Accordion Toggle
// ============================================

// Section 17 Myth Toggle - Global function (accordion - one at a time)
window.toggleMyth = function (el) {
    var isActive = el.classList.contains('active');

    // Close all myths first (accordion behavior)
    var allMyths = document.querySelectorAll('.myth-card');
    for (var i = 0; i < allMyths.length; i++) {
        allMyths[i].classList.remove('active');
    }

    // If clicked myth was not active, open it
    if (!isActive) {
        el.classList.add('active');
    }
};

// Initialize SEC 17 - open first myth
(function initSec17Myths() {
    var firstMyth = document.querySelector('.myth-card');
    if (firstMyth && window.toggleMyth) {
        window.toggleMyth(firstMyth);
    }
})();



/// ============================================
// page-1, SEC 18: Competitive Landscape
// ============================================

// Industry data for interactive switcher
window.industryData = {
    marketing: {
        title: "Digital Marketing Agencies",
        items: [
            { title: "Instant Lead Response", desc: "90s avg vs your 4-8 hrs. Capturing 40% more deals at same CPL." },
            { title: "Client Reporting Automation", desc: "Delivered within 2 hrs of month-end. You're 5-7 days behind." },
            { title: "Content at Scale", desc: "40-60 client posts/mo vs your 10-15. Output is the differentiator." },
            { title: "24/7 Monitoring", desc: "AI catches campaign issues 12-18 hours faster than human teams." }
        ]
    },
    ecommerce: {
        title: "E-commerce (DTC)",
        items: [
            { title: "Inventory Prediction", desc: "AI-driven restock avoids capital lockup and overselling." },
            { title: "Hyper-Personalization", desc: "Conversion rates 3x higher using behavioral triggered campaigns." },
            { title: "Automated CS", desc: "Resolving 80% of tier-1 tickets instantly. No more lost carts." },
            { title: "Dynamic Pricing", desc: "Adjusting for competitor moves and demand in real-time." }
        ]
    },
    local: {
        title: "Local Services (Plumbing, Law, etc)",
        items: [
            { title: "Missed Call Text-Back", desc: "Every call you miss, they capture with AI text response." },
            { title: "Review Management", desc: "Automated requests and AI replies boosting map pack rankings." },
            { title: "Online Booking Sync", desc: "Reducing admin labor by 15 hours/week per technician." },
            { title: "Local SEO Dominance", desc: "Generating automated location pages for every suburb." }
        ]
    },
    realestate: {
        title: "Real Estate Brokerages",
        items: [
            { title: "Lead Qualification AI", desc: "No more chasing cold tire-kickers. Agents only talk to buyers." },
            { title: "Listing Distribution", desc: "AI-optimized copy and multi-channel posting in seconds." },
            { title: "Tenant Screening", desc: "Reducing vacancy time from 3 weeks to 4 days with automated vetting." },
            { title: "Market Reports", desc: "Personalized neighborhood trends sent to clients automatically." }
        ]
    }
};

// Update industry content - Global function for onclick
window.updateIndustry = function (key, btn) {
    // Get all buttons and remove active classes
    var buttons = document.querySelectorAll('.industry-btn');
    for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('border-[#28CCCD]', 'bg-[#28CCCD]/10');
        buttons[i].classList.add('border-white/10');
    }

    // Add active class to clicked button
    if (btn) {
        btn.classList.add('border-[#28CCCD]', 'bg-[#28CCCD]/10');
        btn.classList.remove('border-white/10');
    }

    var data = window.industryData[key];
    if (!data) return;

    var list = document.getElementById('ind-list');
    var title = document.getElementById('ind-title');
    var content = document.getElementById('industry-content');

    if (!list || !title) return;

    // Fade out
    if (content) content.style.opacity = '0.5';

    setTimeout(function () {
        title.textContent = data.title;

        var html = '';
        for (var i = 0; i < data.items.length; i++) {
            var item = data.items[i];
            html += '<li class="flex gap-4">' +
                '<div class="w-1.5 h-1.5 rounded-full bg-[#28CCCD] mt-2 flex-shrink-0"></div>' +
                '<div>' +
                '<span class="block font-bold text-white uppercase text-xs tracking-widest mb-1">' + item.title + '</span>' +
                '<span class="text-sm text-gray-400">' + item.desc + '</span>' +
                '</div>' +
                '</li>';
        }
        list.innerHTML = html;

        // Fade in
        if (content) content.style.opacity = '1';
    }, 200);
};

// Animate bars on scroll (no GSAP needed)
window.animateSec18Bars = function () {
    var bars = document.querySelectorAll('.bar-anim');

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var bar = entry.target;
                var val = bar.getAttribute('data-val');
                setTimeout(function () {
                    bar.style.width = val + '%';
                }, 100);
            }
        });
    }, { threshold: 0.1 });

    for (var i = 0; i < bars.length; i++) {
        observer.observe(bars[i]);
    }
};

// Initialize SEC 18
(function initSec18() {
    document.addEventListener('DOMContentLoaded', function () {
        // Animate bars
        if (window.animateSec18Bars) {
            window.animateSec18Bars();
        }

        // Set first industry active
        var firstBtn = document.querySelector('.industry-btn');
        if (firstBtn && window.updateIndustry) {
            window.updateIndustry('marketing', firstBtn);
        }
    });
})();




/// ============================================
// page-1, SEC 19: Industry Personalized
// ============================================

/**
 * ==========================================
 * DATA OBJECT: INDUSTRY SPECIFIC CONTENT
 * ==========================================
 * Contains all the text, metrics, and case studies 
 * requested in the prompt for various industries.
 */
// Using sec19Industries to avoid conflict with SEC-18's window.industryData
var sec19Industries = {
    "news-publishing": {
        title: "News Publishing & Local Media",
        overview: {
            profile: ["Size: 1-8 employees", "Revenue: $100k-$800k/year", "Primary challenge: Content volume vs. capacity", "Competitive pressure: National outlets, aggregators"],
            adoption: "51% (Above Average)",
            urgency: "HIGH",
            urgencyColor: "var(--accent-red)"
        },
        painPoints: [
            { title: "The Content Treadmill", desc: "Publishing 5-10 articles/day manually. Always behind breaking news while competitors publish 30-50/day." },
            { title: "Revenue Ceiling", desc: "Ad revenue plateaued. Can't grow traffic (no time for more content) or launch subscriptions (no bandwidth)." },
            { title: "Social Media Black Hole", desc: "Each article needs 5-10 social posts across 4-6 platforms. 25-40 hours/week wasted on distribution." },
            { title: "No Work-Life Balance", desc: "News breaks at 11 PM, competitors publish by 6 AM. You wake up behind every day." },
            { title: "Community Neglect", desc: "Comments go unanswered for days. Social media DMs ignored. Engagement declining." }
        ],
        automations: [
            {
                title: "24/7 News Aggregation Engine",
                badge: "Critical", badgeClass: "badge-critical",
                cost: "~$400/month", time: "35-40 hrs/wk saved",
                desc: "Monitors 200+ sources 24/7. Identifies breaking stories within 5 mins. Filters by relevance to your niche."
            },
            {
                title: "AI-Assisted Article Drafting",
                badge: "Critical", badgeClass: "badge-critical",
                cost: "~$600/month", time: "6-8x articles increase",
                desc: "Generates first drafts from source material. Maintains your publication's voice. Includes SEO optimization."
            },
            {
                title: "Multi-Platform Distribution",
                badge: "High", badgeClass: "badge-high",
                cost: "~$300/month", time: "10-15x reach multiplier",
                desc: "Converts 1 article into 15+ format variations (Threads, LinkedIn, Newsletter). Schedules at optimal times."
            },
            {
                title: "Breaking News Alerts",
                badge: "High", badgeClass: "badge-high",
                cost: "~$250/month", time: "First to publish",
                desc: "Alerts you via SMS/Slack instantly when a story breaks in your niche. Drafts outline while you research."
            },
            {
                title: "Automated Newsletter Creation",
                badge: "Medium", badgeClass: "badge-medium",
                cost: "~$300/month", time: "Weekly to Daily frequency",
                desc: "Curates top stories automatically. Designs responsive layout. Personalizes by subscriber interests."
            }
        ],
        metrics: [
            { label: "Content Output", val: "6-8x", sub: "5-10 &rarr; 35-50 articles/day" },
            { label: "Traffic Growth", val: "+340%", sub: "Average by Month 12" },
            { label: "Owner Hours", val: "65 &rarr; 40", sub: "Hours per week" },
            { label: "Breaking Response", val: "6 hrs &rarr; 8 min", sub: "Time to publish" }
        ],
        timeline: [
            { week: "Week 1", title: "Discovery", tasks: "Map news sources, document workflow, define voice." },
            { week: "Week 2-3", title: "Build", tasks: "Connect aggregation engine, train AI article generator, build social distributor." },
            { week: "Week 4", title: "Launch", tasks: "Aggregation goes live, first AI drafts reviewed, full system operational." }
        ],
        caseStudy: {
            name: "Local Ledger News (Richmond, VA)",
            before: "Solo journalist, 6 articles/day, $4,200/mo revenue, 70+ hrs/week, Burnout 9/10.",
            after: "52 articles/day, $18,900/mo revenue, 45 hrs/week, Burnout 2/10. Market share: 8% &rarr; 34%.",
            quote: "AI handles the commodity news---city council meetings, crime reports... I focus on investigations. The corporate paper can't compete anymore.",
            imageSeed: "ledger"
        },
        objections: [
            { q: "Will AI-written articles lose credibility?", a: "AI doesn't write final articles. It creates drafts you edit. You remain the journalist. Our clients maintain 4.5+ star credibility ratings." },
            { q: "What about fact-checking?", a: "YOU are still the fact-checker. Process: 1. AI drafts, 2. Flags uncertain claims, 3. YOU review/fact-check, 4. YOU approve." },
            { q: "Will this sound robotic?", a: "No. We train on 20-30 of your best articles. Blind tests show the hybrid approach (AI draft + human edit) scores HIGHER than pure human writing." }
        ]
    },
    "e-commerce": {
        title: "E-commerce & DTC Brands",
        overview: {
            profile: ["Size: 2-20 employees", "Revenue: $500k-$5M/year", "Primary challenge: Cart abandonment & volume", "Platform: Shopify, WooCommerce"],
            adoption: "48% (High)",
            urgency: "HIGH",
            urgencyColor: "var(--accent-red)"
        },
        painPoints: [
            { title: "Cart Abandonment", desc: "70% carts abandoned. Manual follow-up is inconsistent and too slow." },
            { title: "Product Description Fatigue", desc: "Writing unique SEO descriptions for 500+ SKUs is impossible manually." },
            { title: "Customer Service Overload", desc: "WISMO (Where is my order) queries consume 30+ hours/week." }
        ],
        automations: [
            { title: "Smart Cart Recovery", badge: "Revenue", badgeClass: "badge-revenue", cost: "~$300/mo", time: "15-25% recovery rate", desc: "Personalized SMS/Email sequences triggered by specific behavior." },
            { title: "Product Description Gen", badge: "High", badgeClass: "badge-high", cost: "~$500/mo", time: "500 products/mo", desc: "Generates SEO-optimized, engaging descriptions based on product attributes." },
            { title: "24/7 Support Bot", badge: "Critical", badgeClass: "badge-critical", cost: "~$400/mo", time: "90% auto-resolve", desc: "Handles tracking, returns, and FAQ instantly via chat." }
        ],
        metrics: [
            { label: "Cart Recovery", val: "+17%", sub: "Direct revenue lift" },
            { label: "Support Time", val: "-90%", sub: "Manual intervention" },
            { label: "New Products", val: "10x", sub: "Listing speed" }
        ],
        timeline: [
            { week: "Week 1", title: "Audit", tasks: "Analyze abandoned cart data, review current CS tickets." },
            { week: "Week 2", title: "Integration", tasks: "Connect to Shopify/Woo, train AI on brand voice." },
            { week: "Week 3", title: "Go-Live", tasks: "Launch SMS recovery, activate Support Bot." }
        ],
        caseStudy: {
            name: "CraftWell Home Goods",
            before: "$8.5k/mo revenue, 5% cart recovery, Owner handled all support.",
            after: "$31k/mo revenue, 22% cart recovery, 95% support automated.",
            quote: "We stopped leaving money on the table. The AI closes sales we used to sleep on.",
            imageSeed: "craft"
        },
        objections: [
            { q: "Will the bot annoy customers?", a: "No. It uses natural language and context. Customers actually appreciate the instant answers vs waiting 24h for email." }
        ]
    },
    "real-estate": {
        title: "Real Estate Brokerages",
        overview: {
            profile: ["Size: 1-50 agents", "Revenue: Commission based", "Primary challenge: Lead response time", "Tools: MLS, CRM"],
            adoption: "35% (Growing)",
            urgency: "MEDIUM",
            urgencyColor: "var(--accent-gold)"
        },
        painPoints: [
            { title: "Lead Ghosting", desc: "If you don't call in 5 mins, the lead is dead. Agents are showing houses and can't pick up." },
            { title: "Listing Drudgery", desc: "Writing listing descriptions, posting to Zillow/Socials takes hours per property." }
        ],
        automations: [
            { title: "Instant Lead Response AI", badge: "Critical", badgeClass: "badge-critical", cost: "~$450/mo", time: "Instant response", desc: "Qualifies leads via SMS/Appointment setting instantly." },
            { title: "Listing Multiplier", badge: "High", badgeClass: "badge-high", cost: "~$300/mo", time: "1 click everywhere", desc: "Enter data once -> Listing description, Social Posts, Flyers generated." }
        ],
        metrics: [
            { label: "Contact Rate", val: "+400%", sub: "vs. manual calling" },
            { label: "Appt Set", val: "+116%", sub: "More closed deals" }
        ],
        timeline: [
            { week: "Week 1", title: "Scripting", tasks: "Define qualification questions, write listing templates." },
            { week: "Week 2", title: "Training", tasks: "Train AI on property USPs." },
            { week: "Week 3", title: "Launch", tasks: "Connect to lead sources, go live." }
        ],
        caseStudy: {
            name: "Summit Property",
            before: "6 hr average lead response, losing 60% of internet leads.",
            after: "90 sec average response, closed deals up 116%.",
            quote: "We stopped competing on speed and started competing on service. The AI handles the speed.",
            imageSeed: "realestate"
        },
        objections: [
            { q: "Can AI really show a house?", a: "No, but it can pre-qualify the buyer so you only show houses to serious people. It doubles your effective hours." }
        ]
    }
};

// List of all industries for the search feature
const allIndustries = [
    { id: "news-publishing", name: "News Publishing & Media" },
    { id: "e-commerce", name: "E-commerce & DTC" },
    { id: "real-estate", name: "Real Estate" },
    { id: "agencies", name: "Digital Marketing Agencies" },
    { id: "saas", name: "SaaS Companies" },
    { id: "healthcare", name: "Healthcare & Clinics" },
    { id: "legal", name: "Law Firms" },
    { id: "fitness", name: "Fitness Studios" },
    { id: "restaurants", name: "Restaurants & Hospitality" },
    { id: "local-services", name: "Local Services (Plumbing, HVAC)" }
];

/**
 * ==========================================
 * INITIALIZATION & EVENT LISTENERS
 * ==========================================
 */
document.addEventListener('DOMContentLoaded', () => {
    initTags();
    renderIndustry('news-publishing'); // Default load

    // Search Listener
    const searchInput = document.getElementById('industry-search');
    searchInput.addEventListener('input', (e) => handleSearch(e.target.value));
});

function initTags() {
    const container = document.getElementById('popular-tags');
    const popularIds = ['news-publishing', 'e-commerce', 'real-estate', 'agencies', 'healthcare'];

    popularIds.forEach(id => {
        const industry = allIndustries.find(i => i.id === id);
        if (industry) {
            const btn = document.createElement('button');
            btn.className = 'tag-btn';
            btn.textContent = industry.name;
            btn.dataset.id = id;
            btn.onclick = () => selectIndustry(id, btn);
            if (id === 'news-publishing') btn.classList.add('active');
            container.appendChild(btn);
        }
    });
}

function handleSearch(query) {
    const container = document.getElementById('popular-tags');
    container.innerHTML = ''; // Clear current

    const lowerQuery = query.toLowerCase();
    const filtered = allIndustries.filter(i => i.name.toLowerCase().includes(lowerQuery));

    if (filtered.length === 0) {
        container.innerHTML = '<span style="color:var(--text-muted)">No industries found. <a href="#" style="color:var(--accent-blue)">Tell us your industry &rarr;</a></span>';
        return;
    }

    filtered.forEach(industry => {
        // Check if data exists for deep dive, else allow generic click
        var hasData = sec19Industries[industry.id];
        const btn = document.createElement('button');
        btn.className = 'tag-btn';
        btn.textContent = industry.name;
        if (hasData) {
            btn.dataset.id = industry.id;
            btn.onclick = () => selectIndustry(industry.id, btn);
        } else {
            // Generic handler for demo purposes
            btn.onclick = () => alert("Detailed data for this industry would be loaded here in the full production version. Please select 'News Publishing', 'E-commerce', or 'Real Estate' for the full demo experience.");
        }
        container.appendChild(btn);
    });
}

function selectIndustry(id, btnElement) {
    // Update active state
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    // Fade out current content
    const display = document.getElementById('industry-display');
    display.classList.add('fade-out');

    setTimeout(() => {
        renderIndustry(id);
        display.classList.remove('fade-out');
        // Scroll to content slightly for UX
        if (window.innerWidth < 768) {
            display.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 400);
}

/**
 * ==========================================
 * RENDER LOGIC
 * ==========================================
 */
window.renderIndustry = function (id) {
    var data = sec19Industries[id];
    if (!data) return;

    // Update Header
    document.getElementById('header-industry-name').textContent = data.title;

    const display = document.getElementById('industry-display');

    // Construct HTML strings for components
    const painPointsHTML = data.painPoints.map((p, i) => `
                <div class="info-card" style="border-left: 4px solid var(--accent-red)">
                    <h3>${i + 1}. ${p.title.toUpperCase()}</h3>
                    <p>${p.desc}</p>
                </div>
            `).join('');

    const automationsHTML = data.automations.map((auto, i) => `
                <div class="automation-item">
                    <div class="automation-header" onclick="toggleSec19Accordion(this)">
                        <div>
                            <span class="badge ${auto.badgeClass}">${auto.badge}</span>
                            <strong>Automation #${i + 1}: ${auto.title}</strong>
                        </div>
                        <span style="font-size:1.5rem">+</span>
                    </div>
                    <div class="automation-content">
                        <p><strong>Priority:</strong> ${auto.badge}</p>
                        <p><strong>Monthly Cost:</strong> ${auto.cost}</p>
                        <p><strong>Impact:</strong> ${auto.time}</p>
                        <p>${auto.desc}</p>
                    </div>
                </div>
            `).join('');

    const metricsHTML = data.metrics.map(m => `
                <div class="info-card" style="text-align:center">
                    <span class="stat-highlight" style="font-size:1.8rem">${m.val}</span>
                    <h4>${m.label}</h4>
                    <p>${m.sub}</p>
                </div>
            `).join('');

    const timelineHTML = data.timeline.map(t => `
                <div class="timeline-item">
                    <h3>${t.week}</h3>
                    <h4 style="color:var(--accent-blue)">${t.title}</h4>
                    <p>${t.tasks}</p>
                </div>
            `).join('');

    const objectionsHTML = data.objections.map(obj => `
                <div class="qa-item">
                    <span class="question">❓ "${obj.q}"</span>
                    <p>✅ <strong>Answer:</strong> ${obj.a}</p>
                </div>
            `).join('');

    // Full Injection
    display.innerHTML = `
                <!-- OVERVIEW -->
                <div class="info-card" style="margin-bottom:3rem; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center;">
                    <div style="flex:1; min-width:300px">
                        <h2 style="margin-top:0">Industry Overview</h2>
                        <ul style="color:var(--text-muted)">
                            ${data.overview.profile.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                    </div>
                    <div style="text-align:right; min-width:200px">
                        <div style="font-size:1.2rem; color:var(--text-muted)">AI Adoption Rate</div>
                        <div style="font-size:2rem; font-weight:bold; color:var(--accent-blue)">${data.overview.adoption}</div>
                        <div style="color:${data.overview.urgencyColor}; font-weight:bold; margin-top:0.5rem">URGENCY: ${data.overview.urgency}</div>
                    </div>
                </div>

                <!-- PAIN POINTS -->
                <h2>Your Specific Challenges</h2>
                <div class="card-grid">
                    ${painPointsHTML}
                </div>

                <!-- AUTOMATIONS -->
                <h2 style="margin-top:4rem">Automations Specifically for ${data.title.split('&')[0]}</h2>
                <p style="margin-bottom:2rem">Click to expand details</p>
                <div style="max-width:800px; margin:0 auto 4rem auto">
                    ${automationsHTML}
                </div>

                <!-- RECOMMENDED STARTER -->
                <div class="info-card" style="border: 1px solid var(--accent-green); text-align:center; margin-bottom:4rem">
                    <h3 style="color:var(--accent-green)">Recommended Starter Package</h3>
                    <p>Automations #1, #2, #3 included.</p>
                    <p><strong>Timeline:</strong> 4 weeks &nbsp;|&nbsp; <strong>Time Saved:</strong> 60-80 hours/week</p>
                </div>

                <!-- METRICS -->
                <h2>What ${data.title.split('&')[0]} Achieve</h2>
                <div class="card-grid" style="margin-top:2rem">
                    ${metricsHTML}
                </div>

                <!-- TIMELINE -->
                <h2 style="margin-top:4rem">30-Day Implementation Plan</h2>
                <div class="timeline">
                    ${timelineHTML}
                </div>

                <!-- CASE STUDY -->
                <article class="case-study">
                    <img src="https://picsum.photos/seed/${data.caseStudy.imageSeed}/200/200" alt="${data.caseStudy.name} Logo">
                    <h2>Case Study: ${data.caseStudy.name}</h2>
                    <p><strong>BEFORE:</strong> ${data.caseStudy.before}</p>
                    <p><strong>AFTER:</strong> ${data.caseStudy.after}</p>
                    <blockquote style="font-size:1.1rem; color:white; margin: 1.5rem 0; font-style:italic; border-left: 4px solid var(--accent-green); padding-left:1rem;">
                        "${data.caseStudy.quote}"
                    </blockquote>
                </article>

                <!-- OBJECTIONS -->
                <h2>Common Concerns for ${data.title.split('&')[0]}</h2>
                <div style="max-width:800px; margin-top:2rem">
                    ${objectionsHTML}
                </div>

                <!-- CTA -->
                <div style="background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple)); padding:3rem; border-radius:12px; text-align:center; margin-top:4rem;">
                    <h2>Ready to Transform Your Business?</h2>
                    <p style="color:white; margin-bottom:2rem">Book a call to see the system live.</p>
                    <div>
                        <button class="btn btn-primary" style="background:white; color:var(--accent-blue)">Book Discovery Call</button>
                        <button class="btn btn-secondary" style="border-color:white; color:white">Watch Demo</button>
                    </div>
                </div>
            `;
}

/**
 * ==========================================
 * UI INTERACTIONS
 * ==========================================
 */
window.toggleSec19Accordion = function (header) {
    const content = header.nextElementSibling;
    const isOpen = content.classList.contains('open');
    const icon = header.querySelector('span:last-child');

    // Close all others (optional - keeps it clean)
    document.querySelectorAll('.automation-content').forEach(el => {
        el.style.maxHeight = null;
        el.classList.remove('open');
    });
    document.querySelectorAll('.automation-header span:last-child').forEach(el => el.textContent = '+');

    if (!isOpen) {
        content.classList.add('open');
        content.style.maxHeight = content.scrollHeight + "px";
        icon.textContent = '-';
    }
}

function copySourceCode() {
    const htmlContent = document.documentElement.outerHTML;
    navigator.clipboard.writeText(htmlContent).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
        alert("Failed to copy source code.");
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}




/**
 * ==========================================
 * SECTION-20
 * ==========================================
 */



/**
* FAQ INTERACTION LOGIC
* Handles accordion toggling, category filtering, and search functionality.
*/
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Accordion Functionality ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (!question || !answer) return;

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items (Accordion style - optional, usually better for focus)
            // Comment out this block if you want multiple items open at once
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
                answer.style.maxHeight = null;
            } else {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });

    // --- 2. Category Filtering ---
    const catButtons = document.querySelectorAll('.cat-btn');
    const categoryGroups = document.querySelectorAll('.faq-category-group');

    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            catButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            // Clear search if a category is clicked
            document.getElementById('faq-search').value = '';

            if (category === 'all') {
                categoryGroups.forEach(group => {
                    group.style.display = 'block';
                });
            } else {
                categoryGroups.forEach(group => {
                    if (group.getAttribute('data-category') === category) {
                        group.style.display = 'block';
                    } else {
                        group.style.display = 'none';
                    }
                });
            }
        });
    });

    // --- 3. Search Functionality ---
    const searchInput = document.getElementById('faq-search');

    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase().trim();

        // If search is empty, reset to current category view
        if (term === '') {
            // Re-apply category filter
            const activeCatBtn = document.querySelector('.cat-btn.active');
            activeCatBtn.click();
            return;
        }

        // If searching, show all groups initially to avoid hiding results
        // But actually, we need to check individual items visibility

        categoryGroups.forEach(group => {
            group.style.display = 'block'; // Ensure group is visible so we can check items
            const itemsInGroup = group.querySelectorAll('.faq-item');
            let groupHasVisibleItems = false;

            itemsInGroup.forEach(item => {
                const questionText = item.querySelector('.faq-question').innerText.toLowerCase();
                const answerText = item.querySelector('.faq-answer').innerText.toLowerCase();
                // Also check data attributes for keywords
                const keywords = item.getAttribute('data-search-index') || '';

                if (questionText.includes(term) || answerText.includes(term) || keywords.includes(term)) {
                    item.style.display = 'block';
                    groupHasVisibleItems = true;
                } else {
                    item.style.display = 'none';
                }
            });

            // Hide group header if no items match in it
            if (!groupHasVisibleItems) {
                group.style.display = 'none';
            } else {
                group.style.display = 'block';
            }
        });
    });

    // --- 4. "Most Asked" Quick Links ---
    // Exposed globally for the onclick handlers in HTML
    window.expandQuestion = (id) => {
        const target = document.getElementById(id);
        if (target) {
            // Find which category it belongs to
            const group = target.closest('.faq-category-group');

            // Ensure category is visible
            const catType = group.getAttribute('data-category');

            // Set category filter
            const btn = document.querySelector(`.cat-btn[data-category="${catType}"]`);
            if (btn) btn.click();

            // Wait for display update then scroll
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // Expand the item if not already
                if (!target.classList.contains('active')) {
                    const questionBtn = target.querySelector('.faq-question');
                    questionBtn.click();
                }

                // Flash effect
                target.style.transition = 'background-color 0.3s';
                target.style.backgroundColor = '#e0f2fe'; // Light blue
                setTimeout(() => {
                    target.style.backgroundColor = '';
                }, 1000);

            }, 100);
        }
    };
});





/**
 * ==========================================
 * SECTION-21
 * ==========================================
 */

/**
 * DECISION FRAMEWORK LOGIC
 * Encapsulated to prevent global scope pollution (WordPress Compatibility).
 */
(function () {

    // Data Structure for the 10 Questions
    // Note: Points sum to 86 total based on provided values.
    const questions = [
        {
            id: 1,
            text: "How would you describe your current workload?",
            context: "Why this matters: Higher pain = higher urgency",
            options: [
                { label: "Manageable", desc: "I work 40-45 hours/week and feel in control.", points: 0 },
                { label: "Busy but sustainable", desc: "Working 50-55 hours/week. Handling it, but would love more capacity.", points: 3 },
                { label: "Overwhelmed", desc: "Working 60+ hours/week. Constantly behind. Drowning in tasks.", points: 5 },
                { label: "Unsustainable", desc: "Burning out. Can't keep this pace. Considering drastic changes.", points: 7 }
            ]
        },
        {
            id: 2,
            text: "What % of your time is spent on repetitive, predictable tasks?",
            context: "Why this matters: More repetition = higher automation ROI",
            options: [
                { label: "Less than 20%", desc: "Most of my work requires deep thinking and creativity.", points: 0 },
                { label: "20-40%", desc: "Some repetition, but lots of variety.", points: 3 },
                { label: "40-60%", desc: "Significant repetitive work mixed with strategic tasks.", points: 6 },
                { label: "60-80%+", desc: "Most days feel like Groundhog Day. Same tasks over and over.", points: 10 }
            ]
        },
        {
            id: 3,
            text: "What are your growth goals for the next 12 months?",
            context: "Why this matters: Higher ambition = more capacity needed",
            options: [
                { label: "Maintain current size", desc: "Happy where I am.", points: 0 },
                { label: "Modest growth (10-25%)", desc: "Steady improvement.", points: 2 },
                { label: "Significant growth (50-100%)", desc: "Ready to scale.", points: 5 },
                { label: "Aggressive growth (2x-5x)", desc: "Want to dominate market.", points: 8 }
            ]
        },
        {
            id: 4,
            text: "How do you feel about hiring employees?",
            context: "Why this matters: More hiring-averse = better AI fit",
            options: [
                { label: "Love it", desc: "Want to build a big team. Hiring is exciting.", points: 0 },
                { label: "Open to it, but expensive", desc: "Worried about costs and management.", points: 4 },
                { label: "Reluctant", desc: "Burned by bad hires or turnover before.", points: 7 },
                { label: "Absolutely not", desc: "Want to stay lean. Hate managing people.", points: 10 }
            ]
        },
        {
            id: 5,
            text: "How documented are your business processes?",
            context: "Why this matters: More structure = easier automation [Note: Even 'chaos' can be automated—we help document first]",
            options: [
                { label: "Fully documented", desc: "SOPs for everything. New hires can follow docs.", points: 8 },
                { label: "Partially documented", desc: "Some things written down, most in my head.", points: 6 },
                { label: "Barely documented", desc: "It's all in my head. I just 'do' things.", points: 3 },
                { label: "Total chaos", desc: "Every day is different. No consistent process.", points: 0 }
            ]
        },
        {
            id: 6,
            text: "How comfortable are you with technology?",
            context: "Why this matters: All levels work, but sets expectations",
            options: [
                { label: "Very comfortable", desc: "I'm technical. Love learning new tools.", points: 5 },
                { label: "Moderate", desc: "I can learn, but not naturally tech-savvy.", points: 4 },
                { label: "Low", desc: "Technology frustrates me. Prefer simple tools.", points: 3 },
                { label: "Technophobe", desc: "Barely use email. Hate computers.", points: 0 }
            ]
        },
        {
            id: 7,
            text: "Can you invest $30k-$75k in Year 1 for a tool that saves 60-100 hours/month?",
            context: "Why this matters: Budget constraints affect timing",
            options: [
                { label: "Absolutely", desc: "That's a no-brainer ROI.", points: 10 },
                { label: "Yes, but need to see ROI", desc: "Need clear ROI projections first.", points: 7 },
                { label: "Tight, but possible", desc: "Would need to finance or phase it.", points: 4 },
                { label: "No", desc: "That's beyond my current budget.", points: 0 }
            ]
        },
        {
            id: 8,
            text: "Can you dedicate 20-30 hours over 30 days for implementation?",
            context: "Why this matters: Implementation requires your involvement",
            options: [
                { label: "Yes", desc: "I'll make time. This is a priority.", points: 8 },
                { label: "Probably", desc: "It'll be tight, but I can carve out time.", points: 5 },
                { label: "Difficult", desc: "I'm slammed for the next 2-3 months.", points: 2 },
                { label: "Impossible", desc: "I have zero spare time.", points: 0 }
            ]
        },
        {
            id: 9,
            text: "Who needs to approve this decision?",
            context: "Why this matters: Decision speed affects timeline",
            options: [
                { label: "Just me", desc: "I own the business. I decide.", points: 10 },
                { label: "Me + business partner", desc: "We're aligned.", points: 7 },
                { label: "Me + board/investors", desc: "Need to build case.", points: 4 },
                { label: "Complex approval process", desc: "Many stakeholders.", points: 1 }
            ]
        },
        {
            id: 10,
            text: "How quickly are competitors moving in your industry?",
            context: "Why this matters: Competitive pressure = urgency",
            options: [
                { label: "Rapidly", desc: "I'm seeing competitors automate. Need to keep up.", points: 10 },
                { label: "Moderately", desc: "Some early adopters, but not widespread yet.", points: 6 },
                { label: "Slowly", desc: "My industry is traditional. Nobody's automating yet.", points: 3 },
                { label: "I don't have much competition", desc: "Niche market.", points: 1 }
            ]
        }
    ];

    // State Management
    let currentStep = 0;
    let userAnswers = new Array(questions.length).fill(null);
    let userScore = 0;

    // DOM Elements
    const quizContainer = document.getElementById('ai-quiz-container');
    const nextBtn = document.getElementById('ai-btn-next');
    const prevBtn = document.getElementById('ai-btn-prev');
    const progressBar = document.getElementById('ai-progress-bar');
    const resultsContainer = document.getElementById('ai-results');
    const scoreValue = document.getElementById('ai-score-value');
    const resultContent = document.getElementById('ai-result-content');

    // Initialize
    function init() {
        renderQuestion(currentStep);
        updateProgress();

        nextBtn.addEventListener('click', handleNext);
        prevBtn.addEventListener('click', handlePrev);
    }

    // Render specific question
    function renderQuestion(index) {
        const q = questions[index];

        // Build HTML for the question card
        const html = `
            <div class="ai-question-card active">
                <span class="ai-question-number">QUESTION ${index + 1} OF ${questions.length}</span>
                <h3 class="ai-question-text">${q.text}</h3>
                <div class="ai-options-list">
                    ${q.options.map((opt, i) => `
                        <div class="ai-option-item">
                            <input type="radio" 
                                   name="q${index}" 
                                   id="q${index}_opt${i}" 
                                   value="${opt.points}" 
                                   ${userAnswers[index] === opt.points ? 'checked' : ''}
                                   onchange="selectOption(${index}, ${opt.points})">
                            <label class="ai-option-label" for="q${index}_opt${i}">
                                <span class="ai-option-marker"></span>
                                <div class="ai-option-content">
                                    <span class="ai-option-title">${opt.label}</span>
                                    <span class="ai-option-desc">${opt.desc}</span>
                                </div>
                            </label>
                        </div>
                    `).join('')}
                </div>
                <div class="ai-context-box">
                    <strong>${q.context}</strong>
                </div>
            </div>
        `;

        quizContainer.innerHTML = html;

        // Update button state based on whether an answer exists
        updateNextButtonState();

        // Update Previous button visibility
        prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
    }

    // Handle Option Selection
    window.selectOption = function (qIndex, points) {
        userAnswers[qIndex] = points;
        updateNextButtonState();
    };

    function updateNextButtonState() {
        if (userAnswers[currentStep] !== null) {
            nextBtn.removeAttribute('disabled');
            nextBtn.classList.add('active');
            nextBtn.textContent = (currentStep === questions.length - 1) ? "Calculate My Score" : "Next Question";
        } else {
            nextBtn.setAttribute('disabled', 'true');
            nextBtn.classList.remove('active');
        }
    }

    function updateProgress() {
        const percentage = ((currentStep) / questions.length) * 100;
        progressBar.style.width = `${percentage}%`;
    }

    // Navigation Logic
    function handleNext() {
        if (userAnswers[currentStep] === null) return;

        if (currentStep < questions.length - 1) {
            currentStep++;
            renderQuestion(currentStep);
            updateProgress();
        } else {
            calculateAndShowResults();
        }
    }

    function handlePrev() {
        if (currentStep > 0) {
            currentStep--;
            renderQuestion(currentStep);
            updateProgress();
        }
    }

    // Scoring Logic
    function calculateAndShowResults() {
        // Calculate score
        userScore = userAnswers.reduce((a, b) => a + b, 0);

        // Hide Quiz & Buttons
        quizContainer.style.display = 'none';
        document.querySelector('.ai-nav-buttons').style.display = 'none';
        document.querySelector('.ai-progress-container').style.display = 'none';

        // Show Results
        resultsContainer.style.display = 'block';
        scoreValue.textContent = userScore;

        let resultHTML = '';

        // Logic based on prompt
        if (userScore <= 25) {
            resultHTML = `
                <div class="ai-result-card" style="border-top: 6px solid var(--ai-color-danger);">
                    <h3 class="ai-result-header" style="color: var(--ai-color-danger);">❌ AI AUTOMATION ISN'T RIGHT FOR YOU RIGHT NOW</h3>
                    <div class="ai-result-body">
                        <p>Based on your answers, AI automation probably isn't the best fit at this moment.</p>
                        <strong>LIKELY REASONS:</strong>
                        <ul>
                            <li>Pain level too low (you're managing fine)</li>
                            <li>Growth ambition minimal (happy where you are)</li>
                            <li>Budget constraints (can't invest right now)</li>
                            <li>Time unavailable (too busy for implementation)</li>
                        </ul>
                        <strong>OUR HONEST RECOMMENDATION:</strong>
                        <p>Don't force it. AI automation works best when you're ready, not when you're pressured.</p>
                        <strong>WHAT TO DO INSTEAD:</strong>
                        <ul>
                            <li>Keep optimizing manually</li>
                            <li>Document your processes (prepare for future)</li>
                            <li>Revisit in 6-12 months</li>
                            <li>Watch competitors (gauge urgency)</li>
                        </ul>
                        <strong>ALTERNATIVE SOLUTIONS:</strong>
                        <ul>
                            <li>Hire a VA for $1.5k-2.5k/month</li>
                            <li>Use simple tools like Zapier</li>
                            <li>Focus on time management</li>
                            <li>Hire part-time help</li>
                        </ul>
                        <p style="margin-top: 15px;">We'd love to work with you when timing is right. For now, this probably isn't it.</p>
                    </div>
                    <div class="ai-result-cta-group">
                        <a href="#" class="ai-cta-btn ai-cta-secondary">📧 Remind Me in 6 Months</a>
                        <a href="#" class="ai-cta-btn ai-cta-secondary">💬 Discuss My Situation</a>
                    </div>
                </div>
            `;
        } else if (userScore >= 26 && userScore <= 45) {
            resultHTML = `
                <div class="ai-result-card" style="border-top: 6px solid var(--ai-color-warning);">
                    <h3 class="ai-result-header" style="color: var(--ai-color-warning);">MAYBE READY (PILOT PHASE)</h3>
                    <div class="ai-result-body">
                        <p><strong>The Assessment:</strong> You have clear repetitive bottlenecks, but your processes may still be evolving.</p>
                        <p><strong>The Recommendation:</strong> Don't automate everything at once. Start with a Starter Package focusing on a single high-friction area (like Lead Response) to prove ROI.</p>
                    </div>
                    <div class="ai-result-cta-group">
                        <a href="#" class="ai-cta-btn ai-cta-primary">Book an Automation Audit Call</a>
                    </div>
                    <p style="margin-top: 15px; font-size: 0.9rem; color: var(--ai-color-secondary);">Next Step: Identify which 20% of your tasks will give you 80% of your time back.</p>
                </div>
            `;
        } else {
            resultHTML = `
                <div class="ai-result-card" style="border-top: 6px solid var(--ai-color-success);">
                    <h3 class="ai-result-header" style="color: var(--ai-color-success);">READY FOR MULTIPLICATION</h3>
                    <div class="ai-result-body">
                        <p><strong>The Assessment:</strong> You are currently the bottleneck in your own business. Every week you wait is costing you significant revenue and personal freedom.</p>
                        <p><strong>The Recommendation:</strong> Immediate move to the Growth Implementation. You have enough volume and documented process to see a 30-day transformation.</p>
                    </div>
                    <div class="ai-result-cta-group">
                        <a href="#" class="ai-cta-btn ai-cta-primary">Secure Your Implementation Slot</a>
                    </div>
                    <p style="margin-top: 15px; font-size: 0.9rem; color: var(--ai-color-secondary);">Next Step: Begin your 30-day journey.</p>
                </div>
            `;
        }

        resultContent.innerHTML = resultHTML;

        // Smooth scroll to top of results
        resultsContainer.scrollIntoView({ behavior: 'smooth' });
    }

    // Start App
    document.addEventListener('DOMContentLoaded', init);

})();



/**
 * ==========================================
 * SECTION-22,23
 * ==========================================
 */



// Modal Logic
function toggleCodeModal() {
    const modal = document.getElementById('code-modal');
    const content = document.getElementById('modal-content');
    const codeOutput = document.getElementById('code-output');

    if (modal.classList.contains('hidden')) {
        // Prepare code
        const fullSource = "<!DOCTYPE html>\n" + document.documentElement.outerHTML;
        codeOutput.textContent = fullSource;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            content.classList.remove('scale-95', 'opacity-0');
            content.classList.add('scale-100', 'opacity-100');
        }, 10);
        document.body.style.overflow = 'hidden';
    } else {
        content.classList.add('scale-95', 'opacity-0');
        content.classList.remove('scale-100', 'opacity-100');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
        document.body.style.overflow = 'auto';
    }
}

async function copyToClipboard() {
    const code = document.getElementById('code-output').textContent;
    const btn = document.getElementById('copy-action-btn');

    try {
        await navigator.clipboard.writeText(code);
        btn.innerHTML = '<span class="material-symbols-outlined text-sm">check</span> Copied!';
        btn.classList.add('bg-green-500');
        btn.classList.remove('bg-brand-teal');

        setTimeout(() => {
            btn.innerHTML = '<span class="material-symbols-outlined text-sm">content_copy</span> Copy Code';
            btn.classList.remove('bg-green-500');
            btn.classList.add('bg-brand-teal');
        }, 2000);
    } catch (err) {
        console.error('Failed to copy: ', err);
    }
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Animated scroll entry for steps
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('translate-y-0', 'opacity-100');
            entry.target.classList.remove('translate-y-10', 'opacity-0');
        }
    });
}, observerOptions);

document.querySelectorAll('.group.relative.z-10').forEach(el => {
    el.classList.add('translate-y-10', 'opacity-0', 'transition-all', 'duration-700');
    observer.observe(el);
});
;
