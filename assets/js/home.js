document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. HERO BUBBLE UNIVERSE (Physics Simulation)
       ========================================= */
    const canvas = document.getElementById('bubble-cloud');
    if (canvas) {
        const bubbles = [];
        const numBubbles = window.innerWidth < 768 ? 5 : 12; // Fewer on mobile
        const container = document.getElementById('bubble-universe');

        const topics = [
            { text: "Lead Gen", size: 90, color: "#28CCCD" },
            { text: "SEO", size: 80, color: "#6AFADF" },
            { text: "Content", size: 100, color: "#9ca3af" },
            { text: "Support", size: 85, color: "#3b82f6" },
            { text: "Sales", size: 95, color: "#8b5cf6" },
            { text: "Analytics", size: 75, color: "#f43f5e" },
            { text: "Ops", size: 70, color: "#10b981" },
            { text: "CRM", size: 80, color: "#f59e0b" },
            { text: "Email", size: 75, color: "#6366f1" },
            { text: "Social", size: 85, color: "#ec4899" },
            { text: "PPC", size: 70, color: "#ef4444" },
            { text: "Data", size: 60, color: "#14b8a6" }
        ];

        // Create Bubbles
        topics.slice(0, numBubbles).forEach((topic, i) => {
            const el = document.createElement('div');
            el.className = 'bubble absolute flex items-center justify-center text-center font-bold text-sm select-none shadow-lg backdrop-blur-md border border-white/10';
            el.style.width = topic.size + 'px';
            el.style.height = topic.size + 'px';
            el.style.backgroundColor = topic.color + '20'; // 20% opacity
            el.style.borderColor = topic.color + '40';
            el.innerText = topic.text;
            el.style.color = 'white';

            // Random Initial Position
            const x = Math.random() * (container.offsetWidth - topic.size);
            const y = Math.random() * (container.offsetHeight - topic.size);

            // Random Velocity
            const vx = (Math.random() - 0.5) * 1.5;
            const vy = (Math.random() - 0.5) * 1.5;

            bubbles.push({ el, x, y, vx, vy, size: topic.size, mass: topic.size });
            canvas.appendChild(el);
        });

        // Animation Loop
        function animate() {
            const width = container.offsetWidth;
            const height = container.offsetHeight;

            bubbles.forEach(b => {
                // Update Position
                b.x += b.vx;
                b.y += b.vy;

                // Wall Collision
                if (b.x <= 0 || b.x + b.size >= width) b.vx *= -1;
                if (b.y <= 0 || b.y + b.size >= height) b.vy *= -1;

                // Keep inside bounds
                b.x = Math.max(0, Math.min(width - b.size, b.x));
                b.y = Math.max(0, Math.min(height - b.size, b.y));

                // Apply to DOM
                b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
            });

            requestAnimationFrame(animate);
        }

        animate();
    }

    /* =========================================
       2. ROI CALCULATOR
       ========================================= */
    const empInput = document.getElementById('input-employees');
    const workInput = document.getElementById('input-workflows');
    const valEmp = document.getElementById('val-employees');
    const valWork = document.getElementById('val-workflows');
    const dispSavings = document.getElementById('display-savings');
    const dispPayback = document.getElementById('display-payback');

    function updateROI() {
        if (!empInput || !workInput) return;

        const employees = parseInt(empInput.value);
        const workflows = parseInt(workInput.value);

        // Update Labels
        valEmp.innerText = employees;
        valWork.innerText = workflows;

        // Logic:
        // Avg employee cost: $50k/yr ($25/hr)
        // Avg time saved per workflow per employee: 5 hrs/week
        // Total Hours Saved/Yr = Employees * Workflows * 5 * 52
        // Total Savings = Hours * $25

        const hoursSavedPerWeek = employees * workflows * 4; // Conservative estimate
        const annualHours = hoursSavedPerWeek * 50; // 50 weeks
        const hourlyRate = 30; // Blended rate
        const savings = annualHours * hourlyRate;

        // Payback Logic (Cost approx $1k/workflow setup + $500/mo)
        const setupCost = workflows * 1500;
        const monthlyCost = workflows * 500;
        const totalFirstYearCost = setupCost + (monthlyCost * 12);

        // Months to breakeven
        const monthlySavings = savings / 12;
        let paybackMonths = Math.ceil(setupCost / (monthlySavings - monthlyCost));
        if (paybackMonths < 1) paybackMonths = "Instant";
        if (paybackMonths > 12) paybackMonths = "12+";

        // Display
        dispSavings.innerText = '$' + savings.toLocaleString();
        dispPayback.innerText = paybackMonths;

        // Update Slider Backgrounds
        [empInput, workInput].forEach(slider => {
            const val = ((slider.value - slider.min) / (slider.max - slider.min)) * 100;
            slider.style.background = `linear-gradient(to right, #28CCCD 0%, #28CCCD ${val}%, #e5e7eb ${val}%, #e5e7eb 100%)`;
        });
    }

    if (empInput && workInput) {
        empInput.addEventListener('input', updateROI);
        workInput.addEventListener('input', updateROI);
        updateROI(); // Init
    }

    /* =========================================
       3. NICHE EXPLORER (INDUSTRY DATA)
       ========================================= */
    const industries = {
        'real-estate': {
            title: "Real Estate Brokerages",
            pain: "Lost leads due to slow response times while agents are showing homes.",
            solution: "AI Lead Triage instantly qualifies buyers via SMS, booking only serious prospects into your calendar.",
            stat: "300% Increase in Appts"
        },
        'e-commerce': {
            title: "E-commerce & DTC",
            pain: "70% Cart Abandonment and endless customer support tickets.",
            solution: "AI Recovery Agents send personalized SMS sequences, while Support Bots handle 'Where is my order?' queries.",
            stat: "17% Revenue Lift"
        },
        'agency': {
            title: "Marketing Agencies",
            pain: "Client reporting takes 20 hours/month and content creation is a bottleneck.",
            solution: "Automated Reporting Dashboards and AI Content Factories that produce SEO blogs at scale.",
            stat: "40 hrs/wk Saved"
        },
        'news': {
            title: "News Publishing",
            pain: "Breaking news happens 24/7. Manual writing is too slow.",
            solution: "AI Aggregators monitor 1000s of sources and draft articles for human review in seconds.",
            stat: "10x Content Output"
        },
        'legal': {
            title: "Law Firms",
            pain: "Intake staff overwhelmed by unqualified callers.",
            solution: "AI Intake Agents screen potential clients against your criteria before transferring calls.",
            stat: "Zero Unqualified Calls"
        }
    };

    const tagContainer = document.getElementById('popular-tags');
    const displayContainer = document.getElementById('industry-display');

    function renderIndustry(key) {
        const data = industries[key];
        if (!data) return;

        // Fade Out
        displayContainer.style.opacity = 0;

        setTimeout(() => {
            displayContainer.innerHTML = `
                <div class="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                        <h3 class="font-heading font-bold text-3xl text-brand-navy mb-4">${data.title}</h3>
                        <div class="mb-6">
                            <h4 class="text-red-500 font-bold uppercase text-xs tracking-widest mb-1">The Pain</h4>
                            <p class="text-gray-600">${data.pain}</p>
                        </div>
                        <div class="mb-6">
                            <h4 class="text-brand-teal font-bold uppercase text-xs tracking-widest mb-1">The AI Solution</h4>
                            <p class="text-gray-800 font-medium">${data.solution}</p>
                        </div>
                        <a href="#contact" class="inline-flex items-center text-brand-cta font-bold hover:underline">
                            Get ${data.title} Roadmap <span class="material-symbols-outlined ml-1">arrow_forward</span>
                        </a>
                    </div>
                    <div class="bg-brand-navy rounded-2xl p-8 text-center text-white relative overflow-hidden">
                        <div class="absolute inset-0 bg-brand-teal/10 animate-pulse"></div>
                        <div class="relative z-10">
                            <p class="text-5xl font-mono font-bold text-brand-mint mb-2">${data.stat.split(' ')[0]}</p>
                            <p class="text-sm uppercase tracking-widest opacity-80">${data.stat.substring(data.stat.indexOf(' ')+1)}</p>
                        </div>
                    </div>
                </div>
            `;
            // Fade In
            displayContainer.style.opacity = 1;
        }, 300);
    }

    if (tagContainer) {
        Object.keys(industries).forEach((key, index) => {
            const btn = document.createElement('button');
            btn.className = `px-4 py-2 rounded-full border text-sm font-bold transition-all ${index === 0 ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-gray-500 border-gray-200 hover:border-brand-teal hover:text-brand-teal'}`;
            btn.innerText = industries[key].title;
            btn.onclick = () => {
                // Update Buttons
                document.querySelectorAll('#popular-tags button').forEach(b => {
                    b.className = 'px-4 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-500 bg-white hover:border-brand-teal hover:text-brand-teal transition-all';
                });
                btn.className = 'px-4 py-2 rounded-full border border-brand-navy text-sm font-bold text-white bg-brand-navy transition-all shadow-lg';
                renderIndustry(key);
            };
            tagContainer.appendChild(btn);
        });

        // Initial Render
        renderIndustry('real-estate');
    }

    /* =========================================
       4. DECISION QUIZ
       ========================================= */
    const quizQuestions = [
        {
            q: "How many hours per week do you spend on repetitive tasks?",
            options: [
                { text: "< 5 Hours", score: 0 },
                { text: "5 - 15 Hours", score: 5 },
                { text: "15 - 30 Hours", score: 10 },
                { text: "30+ Hours (Drowning)", score: 20 }
            ]
        },
        {
            q: "Are your business processes documented?",
            options: [
                { text: "No, it's all in my head", score: 0 },
                { text: "Some SOPs exist", score: 5 },
                { text: "Yes, fully documented", score: 10 }
            ]
        },
        {
            q: "What is your primary goal?",
            options: [
                { text: "Save Time", score: 5 },
                { text: "Scale Revenue", score: 10 },
                { text: "Reduce Headcount Costs", score: 10 }
            ]
        }
    ];

    let currentQ = 0;
    let quizScore = 0;
    const quizContainer = document.getElementById('ai-quiz-container');
    const nextBtn = document.getElementById('ai-btn-next');
    const prevBtn = document.getElementById('ai-btn-prev');
    const progressBar = document.getElementById('ai-progress-bar');
    const resultDiv = document.getElementById('ai-results');
    const quizNav = document.getElementById('quiz-nav');
    const progressContainer = document.getElementById('ai-progress-container');

    function renderQuestion(idx) {
        if (!quizContainer) return;

        const q = quizQuestions[idx];
        quizContainer.innerHTML = `
            <div class="reveal-up active">
                <span class="text-brand-teal font-bold text-xs tracking-widest uppercase mb-4 block">Question ${idx + 1} of ${quizQuestions.length}</span>
                <h3 class="font-heading font-bold text-2xl text-brand-navy mb-8">${q.q}</h3>
                <div class="grid gap-4">
                    ${q.options.map((opt, i) => `
                        <button class="quiz-option w-full text-left p-4 rounded-xl border border-gray-200 hover:border-brand-teal hover:bg-brand-teal/5 transition-all flex items-center group" onclick="selectOption(this, ${opt.score})">
                            <div class="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-brand-teal mr-4 flex items-center justify-center">
                                <div class="w-3 h-3 rounded-full bg-brand-teal opacity-0 transform scale-0 transition-all checkmark"></div>
                            </div>
                            <span class="font-medium text-gray-700 group-hover:text-brand-navy">${opt.text}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;

        // Update Nav
        prevBtn.style.visibility = idx === 0 ? 'hidden' : 'visible';
        nextBtn.innerText = idx === quizQuestions.length - 1 ? 'See Results' : 'Next Question';
        nextBtn.disabled = true;
        nextBtn.classList.add('opacity-50', 'cursor-not-allowed');

        // Show UI elements
        quizNav.classList.remove('hidden');
        progressContainer.classList.remove('hidden');

        // Update Progress
        progressBar.style.width = `${((idx + 1) / quizQuestions.length) * 100}%`;
    }

    window.selectOption = function(btn, score) {
        // Deselect others
        const buttons = quizContainer.querySelectorAll('button');
        buttons.forEach(b => {
            b.classList.remove('selected', 'border-brand-teal', 'bg-brand-teal/5');
            b.querySelector('.checkmark').classList.add('opacity-0', 'scale-0');
        });

        // Select clicked
        btn.classList.add('selected', 'border-brand-teal', 'bg-brand-teal/5');
        btn.querySelector('.checkmark').classList.remove('opacity-0', 'scale-0');

        // Store score (simplified: add to total, in real app store array)
        btn.setAttribute('data-score', score);

        // Enable Next
        nextBtn.disabled = false;
        nextBtn.classList.remove('opacity-50', 'cursor-not-allowed');
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            // Add score
            const selected = quizContainer.querySelector('.selected');
            if (selected) {
                quizScore += parseInt(selected.getAttribute('data-score'));
            }

            if (currentQ < quizQuestions.length - 1) {
                currentQ++;
                renderQuestion(currentQ);
            } else {
                showResults();
            }
        });
    }

    function showResults() {
        quizContainer.classList.add('hidden');
        quizNav.classList.add('hidden');
        progressContainer.classList.add('hidden');
        resultDiv.classList.remove('hidden');

        const scoreEl = document.getElementById('ai-score-value');
        const contentEl = document.getElementById('ai-result-content');

        // Calculate % (arbitrary mapping for demo)
        const finalPercent = Math.min(100, Math.round((quizScore / 40) * 100));
        scoreEl.innerText = finalPercent;

        if (finalPercent > 70) {
            contentEl.innerHTML = `
                <h3 class="text-2xl font-bold text-green-600 mb-4">High Automation Potential</h3>
                <p class="text-gray-600 mb-6">Your business is a prime candidate for AI agents. You could reclaim 20+ hours immediately.</p>
                <a href="#contact" class="inline-block px-8 py-3 bg-brand-cta text-white font-bold rounded-xl hover:bg-brand-teal transition-colors">Book Strategy Call</a>
            `;
        } else if (finalPercent > 30) {
             contentEl.innerHTML = `
                <h3 class="text-2xl font-bold text-orange-500 mb-4">Moderate Potential</h3>
                <p class="text-gray-600 mb-6">You have some processes ready for automation, but may need to document more first.</p>
                <a href="#contact" class="inline-block px-8 py-3 bg-brand-navy text-white font-bold rounded-xl hover:bg-brand-teal transition-colors">Get Documentation Guide</a>
            `;
        } else {
             contentEl.innerHTML = `
                <h3 class="text-2xl font-bold text-gray-500 mb-4">Not Ready Yet</h3>
                <p class="text-gray-600 mb-6">You might need to scale manually a bit more before AI becomes cost-effective.</p>
            `;
        }
    }

    // Init Quiz
    if (quizContainer) renderQuestion(0);


    /* =========================================
       5. MODAL LOGIC (CLONES)
       ========================================= */
    const cloneData = [
        {
            title: "The Marketer",
            icon: "campaign",
            desc: "Your always-on content engine.",
            features: ["Drafts 10 SEO blogs/week", "Repurposes content for social", "Monitors trending topics"],
            impact: "10x Content Output"
        },
        {
            title: "The Salesperson",
            icon: "handshake",
            desc: "Never miss a lead again.",
            features: ["Instant lead qualification", "24/7 Appointment booking", "Follow-up sequences"],
            impact: "3x More Meetings"
        },
        {
            title: "The Support",
            icon: "support_agent",
            desc: "Instant answers, happy customers.",
            features: ["Resolves FAQs instantly", "Escalates complex issues", "Multilingual support"],
            impact: "0 Wait Time"
        }
    ];

    window.openCloneModal = function(idx) {
        const modal = document.getElementById('clone-modal');
        const data = cloneData[idx];

        document.getElementById('modal-icon').innerText = data.icon;
        document.getElementById('modal-title').innerText = data.title;
        document.getElementById('modal-body').innerHTML = `
            <p class="text-lg text-gray-600 mb-6">${data.desc}</p>
            <div class="bg-gray-50 rounded-xl p-6 mb-6">
                <h4 class="font-bold text-brand-navy mb-4">Core Capabilities</h4>
                <ul class="space-y-3">
                    ${data.features.map(f => `<li class="flex items-center text-gray-600"><span class="material-symbols-outlined text-brand-teal mr-2 text-sm">check_circle</span>${f}</li>`).join('')}
                </ul>
            </div>
            <div class="text-center">
                <p class="text-sm uppercase tracking-widest text-gray-400 mb-1">Business Impact</p>
                <p class="text-3xl font-black text-brand-teal">${data.impact}</p>
            </div>
        `;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
    };

    window.closeCloneModal = function() {
        const modal = document.getElementById('clone-modal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    };

    window.closeModal = function() { // Niche Modal
         const modal = document.getElementById('niche-modal');
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    /* =========================================
       6. FAQ ACCORDION
       ========================================= */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const answer = btn.nextElementSibling;
            const icon = btn.querySelector('.material-symbols-outlined');

            // Toggle
            if (answer.classList.contains('hidden')) {
                answer.classList.remove('hidden');
                icon.style.transform = 'rotate(180deg)';
            } else {
                answer.classList.add('hidden');
                icon.style.transform = 'rotate(0deg)';
            }
        });
    });

    /* =========================================
       7. SCROLL ANIMATIONS (Reveal Up)
       ========================================= */
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
});
