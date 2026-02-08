/**
 * N8N AI Agent Development & Automation - Page Scripts
 * Enhanced n8n Workflow Visualization with Live Automation Feel
 * Performance: requestAnimationFrame, ResizeObserver, IntersectionObserver
 * Supports reduced motion preferences
 */

// ============================================
// SECTION 1: ENHANCED N8N WORKFLOW CANVAS
// Live Automation Visualization
// ============================================

(function () {
    'use strict';

    const canvas = document.getElementById('workflow-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let animationId = null;
    let isVisible = true;
    let mouseX = 0.5;
    let mouseY = 0.5;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Enhanced node types for realistic n8n workflow
    const nodeTypes = {
        webhook: { color: '#FF6D5A', icon: 'webhook', label: 'Webhook' },
        trigger: { color: '#FF6D5A', icon: 'bolt', label: 'Trigger' },
        http: { color: '#4082BC', icon: 'http', label: 'HTTP Request' },
        ai: { color: '#A855F7', icon: 'psychology', label: 'AI Agent' },
        code: { color: '#50C878', icon: 'code', label: 'Code' },
        filter: { color: '#F59E0B', icon: 'filter_alt', label: 'Filter' },
        split: { color: '#EC4899', icon: 'call_split', label: 'Switch' },
        merge: { color: '#06B6D4', icon: 'merge', label: 'Merge' },
        slack: { color: '#4A154B', icon: 'chat', label: 'Slack' },
        email: { color: '#EA4335', icon: 'mail', label: 'Email' },
        sheets: { color: '#34A853', icon: 'table_chart', label: 'Google Sheets' },
        database: { color: '#3B82F6', icon: 'database', label: 'Database' },
        openai: { color: '#10A37F', icon: 'auto_awesome', label: 'OpenAI' }
    };

    // Node and connection data
    let nodes = [];
    let connections = [];
    const packets = [];
    const pulseEffects = [];

    // Theme-aligned colors
    const colors = {
        wire: 'rgba(255, 255, 255, 0.06)',
        wireActive: 'rgba(40, 204, 205, 0.25)',
        packet: '#28CCCD',
        packetGlow: 'rgba(40, 204, 205, 0.5)',
        nodeBackground: '#0f172a',
        nodeBorder: 'rgba(255, 255, 255, 0.08)',
        nodeHover: 'rgba(255, 255, 255, 0.12)',
        labelText: 'rgba(255, 255, 255, 0.5)',
        successPulse: 'rgba(80, 200, 120, 0.6)'
    };

    /**
     * Initialize workflow nodes - Enhanced n8n layout
     */
    function initWorkflow() {
        nodes = [];
        connections = [];
        packets.length = 0;

        const isMobile = width < 500;
        const nodeSize = isMobile ? 32 : 42;

        // Create a more complex, realistic n8n workflow
        // Layer 1: Entry points
        nodes.push({
            id: 0, x: 0.08, y: 0.35,
            type: 'webhook', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 1, x: 0.08, y: 0.65,
            type: 'trigger', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Layer 2: Processing
        nodes.push({
            id: 2, x: 0.25, y: 0.5,
            type: 'split', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Layer 3: Parallel processing (AI, Code, HTTP)
        nodes.push({
            id: 3, x: 0.42, y: 0.2,
            type: 'openai', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 4, x: 0.42, y: 0.5,
            type: 'http', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 5, x: 0.42, y: 0.8,
            type: 'database', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Layer 4: AI Processing
        nodes.push({
            id: 6, x: 0.58, y: 0.2,
            type: 'ai', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 7, x: 0.58, y: 0.65,
            type: 'code', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Layer 5: Filter/Merge
        nodes.push({
            id: 8, x: 0.72, y: 0.4,
            type: 'filter', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 9, x: 0.72, y: 0.7,
            type: 'merge', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Layer 6: Outputs
        nodes.push({
            id: 10, x: 0.88, y: 0.3,
            type: 'slack', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 11, x: 0.88, y: 0.55,
            type: 'email', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });
        nodes.push({
            id: 12, x: 0.88, y: 0.8,
            type: 'sheets', size: nodeSize,
            offsetY: 0, offsetPhase: Math.random() * Math.PI * 2
        });

        // Convert percentages to actual coordinates
        nodes.forEach(node => {
            node.px = node.x * width;
            node.py = node.y * height;
            node.pulse = 0;
            node.isProcessing = false;
        });

        // Define connections (from node id -> to node id)
        connections = [
            // Entry to Switch
            { from: 0, to: 2 },
            { from: 1, to: 2 },
            // Switch to parallel processing
            { from: 2, to: 3 },
            { from: 2, to: 4 },
            { from: 2, to: 5 },
            // Parallel to AI processing
            { from: 3, to: 6 },
            { from: 4, to: 7 },
            { from: 5, to: 7 },
            // AI to filter/merge
            { from: 6, to: 8 },
            { from: 7, to: 9 },
            // Filter/Merge to outputs
            { from: 8, to: 10 },
            { from: 8, to: 11 },
            { from: 9, to: 11 },
            { from: 9, to: 12 }
        ];

        // Calculate connection paths
        connections.forEach(conn => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            conn.fromNode = fromNode;
            conn.toNode = toNode;
            conn.activity = 0;
        });
    }

    /**
     * Draw a smooth bezier curve between two points
     */
    function drawConnection(fromX, fromY, toX, toY, activity = 0) {
        const dx = toX - fromX;
        const controlOffset = Math.abs(dx) * 0.4;

        ctx.beginPath();
        ctx.moveTo(fromX, fromY);
        ctx.bezierCurveTo(
            fromX + controlOffset, fromY,
            toX - controlOffset, toY,
            toX, toY
        );

        // Base wire
        ctx.strokeStyle = activity > 0
            ? `rgba(40, 204, 205, ${0.08 + activity * 0.2})`
            : colors.wire;
        ctx.lineWidth = activity > 0 ? 2 : 1.5;
        ctx.stroke();
    }

    /**
     * Draw a node with n8n-style appearance
     */
    function drawNode(node, time) {
        const typeInfo = nodeTypes[node.type];
        const size = node.size;
        const halfSize = size / 2;

        // Floating animation
        if (!prefersReducedMotion) {
            node.offsetY = Math.sin(time * 0.001 + node.offsetPhase) * 3;
        }

        const x = node.px;
        const y = node.py + node.offsetY;

        // Pulse effect when data arrives
        if (node.pulse > 0) {
            const pulseRadius = halfSize + (1 - node.pulse) * 20;
            ctx.beginPath();
            ctx.arc(x, y, pulseRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(40, 204, 205, ${node.pulse * 0.5})`;
            ctx.lineWidth = 2;
            ctx.stroke();
            node.pulse -= 0.025;
        }

        // Processing indicator (rotating glow)
        if (node.isProcessing) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(time * 0.003);
            const gradient = ctx.createLinearGradient(-halfSize, 0, halfSize, 0);
            gradient.addColorStop(0, 'rgba(40, 204, 205, 0)');
            gradient.addColorStop(0.5, 'rgba(40, 204, 205, 0.3)');
            gradient.addColorStop(1, 'rgba(40, 204, 205, 0)');
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(0, 0, halfSize + 5, 0, Math.PI);
            ctx.stroke();
            ctx.restore();
        }

        // Node shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetY = 8;

        // Node background
        ctx.beginPath();
        roundRect(ctx, x - halfSize, y - halfSize, size, size, 10);
        ctx.fillStyle = colors.nodeBackground;
        ctx.fill();

        // Reset shadow
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Node border with type color accent
        ctx.strokeStyle = node.isProcessing ? typeInfo.color : colors.nodeBorder;
        ctx.lineWidth = node.isProcessing ? 2 : 1;
        ctx.stroke();

        // Top accent bar
        ctx.beginPath();
        ctx.moveTo(x - halfSize + 10, y - halfSize);
        ctx.lineTo(x + halfSize - 10, y - halfSize);
        ctx.strokeStyle = typeInfo.color;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Icon (Material Symbol)
        ctx.fillStyle = typeInfo.color;
        ctx.font = `${size * 0.45}px "Material Symbols Outlined"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(typeInfo.icon, x, y);
    }

    /**
     * Helper: Draw rounded rectangle
     */
    function roundRect(ctx, x, y, width, height, radius) {
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.lineTo(x + width - radius, y);
        ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        ctx.lineTo(x + width, y + height - radius);
        ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        ctx.lineTo(x + radius, y + height);
        ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        ctx.lineTo(x, y + radius);
        ctx.quadraticCurveTo(x, y, x + radius, y);
        ctx.closePath();
    }

    /**
     * Calculate point on bezier curve
     */
    function bezierPoint(t, p0, c1, c2, p1) {
        const invT = 1 - t;
        return invT * invT * invT * p0 +
            3 * invT * invT * t * c1 +
            3 * invT * t * t * c2 +
            t * t * t * p1;
    }

    /**
     * Spawn a new data packet from entry nodes
     */
    function spawnPacket() {
        // Randomly choose entry point (webhook or trigger)
        const entryNode = Math.random() > 0.5 ? 0 : 1;
        const node = nodes.find(n => n.id === entryNode);
        if (!node) return;

        // Find connections from this node
        const outConnections = connections.filter(c => c.from === entryNode);
        if (outConnections.length === 0) return;

        node.pulse = 1;
        node.isProcessing = true;

        // Create packet for each output
        outConnections.forEach(conn => {
            packets.push({
                connection: conn,
                t: 0,
                speed: 0.006 + Math.random() * 0.004,
                color: colors.packet,
                size: 4
            });
        });

        // Reset processing state after short delay
        setTimeout(() => { node.isProcessing = false; }, 300);
    }

    /**
     * Main animation loop
     */
    function animate(time) {
        if (!isVisible && !prefersReducedMotion) {
            animationId = requestAnimationFrame(animate);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        // Update node positions based on percentage coordinates
        nodes.forEach(node => {
            node.px = node.x * width;
            node.py = node.y * height;
        });

        // 1. Draw connections
        connections.forEach(conn => {
            const from = conn.fromNode;
            const to = conn.toNode;
            if (!from || !to) return;

            drawConnection(
                from.px, from.py + from.offsetY,
                to.px, to.py + to.offsetY,
                conn.activity
            );

            // Decay activity
            if (conn.activity > 0) conn.activity -= 0.02;
        });

        // 2. Spawn packets periodically
        if (!prefersReducedMotion && Math.random() < 0.012) {
            spawnPacket();
        }

        // 3. Update and draw packets
        if (!prefersReducedMotion) {
            for (let i = packets.length - 1; i >= 0; i--) {
                const p = packets[i];
                p.t += p.speed;

                const conn = p.connection;
                const from = conn.fromNode;
                const to = conn.toNode;

                if (p.t >= 1) {
                    // Packet arrived at destination
                    to.pulse = 1;
                    to.isProcessing = true;
                    conn.activity = 1;

                    // Propagate to next connections
                    const nextConns = connections.filter(c => c.from === to.id);
                    if (nextConns.length > 0) {
                        setTimeout(() => {
                            to.isProcessing = false;
                            nextConns.forEach(nc => {
                                packets.push({
                                    connection: nc,
                                    t: 0,
                                    speed: p.speed * (0.9 + Math.random() * 0.2),
                                    color: colors.packet,
                                    size: 4
                                });
                            });
                        }, 100 + Math.random() * 200);
                    } else {
                        // End node - show success pulse
                        setTimeout(() => { to.isProcessing = false; }, 400);
                    }

                    packets.splice(i, 1);
                    continue;
                }

                // Calculate packet position along bezier
                const dx = to.px - from.px;
                const controlOffset = Math.abs(dx) * 0.4;

                const px = bezierPoint(p.t,
                    from.px,
                    from.px + controlOffset,
                    to.px - controlOffset,
                    to.px
                );
                const py = bezierPoint(p.t,
                    from.py + from.offsetY,
                    from.py + from.offsetY,
                    to.py + to.offsetY,
                    to.py + to.offsetY
                );

                // Draw packet with glow
                ctx.beginPath();
                ctx.arc(px, py, p.size, 0, Math.PI * 2);

                // Glow effect
                ctx.shadowColor = colors.packetGlow;
                ctx.shadowBlur = 12;
                ctx.fillStyle = p.color;
                ctx.fill();

                // Inner bright core
                ctx.beginPath();
                ctx.arc(px, py, p.size * 0.5, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.fill();

                ctx.shadowBlur = 0;
            }
        }

        // 4. Draw nodes (on top)
        nodes.forEach(node => drawNode(node, time));

        animationId = requestAnimationFrame(animate);
    }

    /**
     * Handle canvas resize
     */
    function handleResize(entries) {
        for (const entry of entries) {
            const rect = entry.contentRect;
            const dpr = window.devicePixelRatio || 1;

            width = rect.width;
            height = rect.height;

            canvas.width = width * dpr;
            canvas.height = height * dpr;
            canvas.style.width = width + 'px';
            canvas.style.height = height + 'px';

            ctx.scale(dpr, dpr);
            initWorkflow();
        }
    }

    /**
     * Handle visibility changes for performance
     */
    function handleVisibility(entries) {
        entries.forEach(entry => {
            isVisible = entry.isIntersecting;
        });
    }

    // Mouse tracking for potential parallax effects (Optimized)
    let parentRect = canvas.parentElement.getBoundingClientRect();

    const updateWorkflowMouse = (e) => {
        mouseX = (e.clientX - parentRect.left) / parentRect.width;
        mouseY = (e.clientY - parentRect.top) / parentRect.height;
    };

    canvas.parentElement.addEventListener('mouseenter', () => {
        parentRect = canvas.parentElement.getBoundingClientRect();
    });

    canvas.parentElement.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => updateWorkflowMouse(e));
    });

    window.addEventListener('scroll', () => {
        parentRect = canvas.parentElement.getBoundingClientRect();
    }, { passive: true });

    // Initialize ResizeObserver
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas.parentElement);

    // Initialize IntersectionObserver
    const visibilityObserver = new IntersectionObserver(handleVisibility, {
        threshold: 0.1
    });
    visibilityObserver.observe(canvas);

    // Node interactions
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Find clicked node
        const clickedNode = nodes.find(node => {
            const dx = node.px - x;
            const dy = (node.py + node.offsetY) - y;
            return Math.sqrt(dx * dx + dy * dy) < node.size;
        });

        if (clickedNode && window.showNodeDetails) {
            window.showNodeDetails(clickedNode.type);
        }
    });

    // Cursor pointer on hover
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const hovered = nodes.some(node => {
            const dx = node.px - x;
            const dy = (node.py + node.offsetY) - y;
            return Math.sqrt(dx * dx + dy * dy) < node.size;
        });

        canvas.style.cursor = hovered ? 'pointer' : 'default';

        mouseX = x / rect.width;
        mouseY = y / rect.height;
    });

    // Start animation
    animate(0);

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        if (animationId) cancelAnimationFrame(animationId);
        resizeObserver.disconnect();
        visibilityObserver.disconnect();
    });

})();


// ============================================
// SECTION 2: OPERATIONAL CHAOS
// ENHANCED: Impressive effects & interactions
// ============================================

(function () {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---- ANIMATED COUNTER FUNCTION ----
    function animateValue(element, start, end, duration, formatter) {
        if (!element) return;

        const startTime = performance.now();
        const diff = end - start;

        element.classList.add('updating');

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function (easeOutExpo)
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(start + diff * easeProgress);

            element.textContent = formatter ? formatter(current) : current;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.classList.remove('updating');
            }
        }

        requestAnimationFrame(update);
    }

    // Currency formatter
    const currencyFormatter = (val) => new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);

    // ---- ENHANCED COST CALCULATOR ----
    const slider = document.getElementById('client-slider');
    if (slider) {
        const clientDisplay = document.getElementById('client-count-display');
        const headcountDisplay = document.getElementById('headcount-display');
        const costDisplay = document.getElementById('cost-display');
        const timeDisplay = document.getElementById('time-display');
        const interviewsDisplay = document.getElementById('interviews-display');
        const recruitingDisplay = document.getElementById('recruiting-cost-display');

        // State tracking for animations
        let previousValues = {
            clients: 30,
            headcount: 10,
            cost: 1145900,
            interviews: 50,
            recruiting: 40000
        };

        // Agency scaling constants
        const employeePerClientRatio = 3.33;
        const fullyLoadedCostPerEmployee = 114590;
        const interviewsPerHire = 5;
        const recruitingCostPerHire = 4000;

        function updateCalculator(animate = true) {
            const clients = parseInt(slider.value);

            // Calculate metrics
            const headcount = Math.ceil(clients / employeePerClientRatio);
            const totalCost = Math.round(headcount * fullyLoadedCostPerEmployee);
            const interviews = Math.round(headcount * interviewsPerHire);
            const recruitingCost = headcount * recruitingCostPerHire;

            // Time to scale
            let timeText = '3-6 Months';
            if (clients > 35) timeText = '6-9 Months';
            if (clients > 50) timeText = '9-12 Months';

            // Animate or direct update
            if (animate && !prefersReducedMotion) {
                if (clientDisplay) animateValue(clientDisplay, previousValues.clients, clients, 300, (v) => `${v} Clients`);
                if (headcountDisplay) animateValue(headcountDisplay, previousValues.headcount, headcount, 400, (v) => `${v} Employees`);
                if (costDisplay) animateValue(costDisplay, previousValues.cost, totalCost, 500, currencyFormatter);
                if (interviewsDisplay) animateValue(interviewsDisplay, previousValues.interviews, interviews, 350, (v) => `${v}+`);
                if (recruitingDisplay) animateValue(recruitingDisplay, previousValues.recruiting, recruitingCost, 400, currencyFormatter);
            } else {
                if (clientDisplay) clientDisplay.textContent = `${clients} Clients`;
                if (headcountDisplay) headcountDisplay.textContent = `${headcount} Employees`;
                if (costDisplay) costDisplay.textContent = currencyFormatter(totalCost);
                if (interviewsDisplay) interviewsDisplay.textContent = `${interviews}+`;
                if (recruitingDisplay) recruitingDisplay.textContent = currencyFormatter(recruitingCost);
            }

            if (timeDisplay) {
                timeDisplay.textContent = timeText;
                // Flash effect for time change
                if (animate) {
                    timeDisplay.style.transform = 'scale(1.1)';
                    setTimeout(() => { timeDisplay.style.transform = 'scale(1)'; }, 200);
                }
            }

            // Store previous values
            previousValues = { clients, headcount, cost: totalCost, interviews, recruiting: recruitingCost };

            // Enhanced slider track with gradient glow
            const percent = ((clients - 10) / (60 - 10)) * 100;
            slider.style.background = `linear-gradient(90deg, 
                #FF6D5A 0%, 
                #DC2626 ${percent * 0.8}%, 
                #FF6D5A ${percent}%, 
                #353B5B ${percent}%, 
                #353B5B 100%)`;

            // Add subtle glow effect based on value
            slider.style.boxShadow = `0 0 ${15 + percent * 0.3}px rgba(255, 109, 90, ${0.2 + percent * 0.005})`;
        }

        slider.addEventListener('input', () => updateCalculator(true));
        updateCalculator(false); // Initialize without animation

        // Add drag haptic feedback
        slider.addEventListener('mousedown', () => slider.style.cursor = 'grabbing');
        slider.addEventListener('mouseup', () => slider.style.cursor = 'grab');
    }

    // ---- ENHANCED CHAOS CANVAS WITH PARTICLES ----
    const chaosCanvas = document.getElementById('chaos-canvas');
    if (chaosCanvas && !prefersReducedMotion) {
        const ctx = chaosCanvas.getContext('2d');
        let w = 0, h = 0;
        let animationId = null;
        let isVisible = true;
        let mouseX = 0.5, mouseY = 0.5;

        const lines = [];
        const particles = [];
        const sparks = [];

        function resize() {
            const parent = chaosCanvas.parentElement;
            if (!parent) return;

            const dpr = window.devicePixelRatio || 1;
            w = parent.offsetWidth;
            h = parent.offsetHeight;

            chaosCanvas.width = w * dpr;
            chaosCanvas.height = h * dpr;
            chaosCanvas.style.width = w + 'px';
            chaosCanvas.style.height = h + 'px';

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);
            initChaos();
        }

        function initChaos() {
            lines.length = 0;
            particles.length = 0;

            // Chaos lines
            const lineCount = Math.min(18, Math.floor(w / 80) + 6);
            for (let i = 0; i < lineCount; i++) {
                lines.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: (Math.random() - 0.5) * 0.6,
                    length: 80 + Math.random() * 180,
                    angle: Math.random() * Math.PI * 2,
                    angleSpeed: 0.001 + Math.random() * 0.003,
                    color: Math.random() > 0.5 ? 'rgba(255, 109, 90,' : 'rgba(220, 38, 38,'
                });
            }

            // Floating particles (representing chaos/cost)
            const particleCount = Math.min(40, Math.floor(w / 40));
            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * w,
                    y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    size: 1 + Math.random() * 2,
                    opacity: 0.3 + Math.random() * 0.4,
                    pulse: Math.random() * Math.PI * 2
                });
            }
        }

        function spawnSpark(x, y) {
            if (sparks.length > 30) return;
            for (let i = 0; i < 3; i++) {
                sparks.push({
                    x, y,
                    vx: (Math.random() - 0.5) * 4,
                    vy: (Math.random() - 0.5) * 4,
                    life: 1,
                    decay: 0.02 + Math.random() * 0.02
                });
            }
        }

        function animateChaos(time) {
            if (!isVisible) {
                animationId = requestAnimationFrame(animateChaos);
                return;
            }

            ctx.clearRect(0, 0, w, h);

            // Draw particles with pulsing
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.pulse += 0.02;

                if (p.x < 0 || p.x > w) p.vx *= -1;
                if (p.y < 0 || p.y > h) p.vy *= -1;

                const pulseSize = p.size + Math.sin(p.pulse) * 0.5;
                ctx.beginPath();
                ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 109, 90, ${p.opacity * (0.5 + Math.sin(p.pulse) * 0.3)})`;
                ctx.fill();
            });

            // Draw chaos lines with gradient
            lines.forEach(l => {
                l.x += l.vx + (mouseX - 0.5) * 0.2;
                l.y += l.vy + (mouseY - 0.5) * 0.2;
                l.angle += l.angleSpeed;

                if (l.x < -100 || l.x > w + 100) l.vx *= -1;
                if (l.y < -100 || l.y > h + 100) l.vy *= -1;

                ctx.beginPath();
                ctx.moveTo(l.x, l.y);

                let cx = l.x, cy = l.y;
                for (let j = 0; j < 6; j++) {
                    cx += Math.cos(l.angle + j * 0.8) * (l.length / 6);
                    cy += Math.sin(l.angle + j * 0.8) * (l.length / 6);
                    ctx.lineTo(cx, cy);
                }

                ctx.strokeStyle = l.color + `${0.12 + Math.sin(time * 0.001 + l.angle) * 0.05})`;
                ctx.lineWidth = 1.5;
                ctx.stroke();
            });

            // Draw connections with fading opacity
            ctx.beginPath();
            ctx.setLineDash([4, 6]);
            // Optimized connection loop: Limit processing
            const maxConnections = 100; // Hard limit to prevent freeze
            let connectionCount = 0;

            for (let i = 0; i < lines.length; i++) {
                // Only check a subset of neighbors to avoid O(N^2) full scan every frame
                for (let j = i + 1; j < Math.min(i + 8, lines.length); j++) {
                    const distSq = (lines[i].x - lines[j].x) ** 2 + (lines[i].y - lines[j].y) ** 2;
                    if (distSq < 40000) { // 200 * 200
                        const opacity = (1 - Math.sqrt(distSq) / 200) * 0.08;
                        ctx.moveTo(lines[i].x, lines[i].y);
                        ctx.lineTo(lines[j].x, lines[j].y);
                        connectionCount++;
                        if (connectionCount > maxConnections) break;
                    }
                }
                if (connectionCount > maxConnections) break;
            }
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.06)';
            ctx.stroke();
            ctx.setLineDash([]);

            // Draw and update sparks
            for (let i = sparks.length - 1; i >= 0; i--) {
                const s = sparks[i];
                s.x += s.vx;
                s.y += s.vy;
                s.life -= s.decay;

                if (s.life <= 0) {
                    sparks.splice(i, 1);
                    continue;
                }

                ctx.beginPath();
                ctx.arc(s.x, s.y, 2 * s.life, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 200, 100, ${s.life})`;
                ctx.fill();
            }

            // Occasional spark spawn
            if (Math.random() < 0.02) {
                spawnSpark(Math.random() * w, Math.random() * h);
            }

            animationId = requestAnimationFrame(animateChaos);
        }

        // Mouse tracking for parallax (Optimized)
        const section = document.getElementById('problem-cost-reality');
        if (section) {
            let sectionRect = section.getBoundingClientRect();
            let isHovering = false;

            const updateMousePosition = (e) => {
                if (!isHovering) return;
                mouseX = (e.clientX - sectionRect.left) / sectionRect.width;
                mouseY = (e.clientY - sectionRect.top) / sectionRect.height;
            };

            section.addEventListener('mouseenter', () => {
                isHovering = true;
                sectionRect = section.getBoundingClientRect();
            });

            section.addEventListener('mouseleave', () => {
                isHovering = false;
            });

            section.addEventListener('mousemove', (e) => {
                if (isHovering) requestAnimationFrame(() => updateMousePosition(e));
            });

            window.addEventListener('scroll', () => {
                if (isHovering) sectionRect = section.getBoundingClientRect();
            }, { passive: true });
        }

        // Visibility observer
        const visibilityObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => { isVisible = entry.isIntersecting; });
        }, { threshold: 0.1 });
        visibilityObserver.observe(chaosCanvas);

        // Optimized Resize handling using ResizeObserver
        const resizeObserver = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const rect = entry.contentRect;
                const dpr = window.devicePixelRatio || 1;

                w = rect.width;
                h = rect.height;

                chaosCanvas.width = w * dpr;
                chaosCanvas.height = h * dpr;
                chaosCanvas.style.width = w + 'px';
                chaosCanvas.style.height = h + 'px';

                ctx.scale(dpr, dpr);
                initChaos();
            }
        });

        if (chaosCanvas.parentElement) {
            resizeObserver.observe(chaosCanvas.parentElement);
        }

        animateChaos(0);

        window.addEventListener('beforeunload', () => {
            if (animationId) cancelAnimationFrame(animationId);
            visibilityObserver.disconnect();
            resizeObserver.disconnect();
        });
    }

    // ---- CARD MOUSE FOLLOW EFFECT (OPTIMIZED) ----
    const glowCards = document.querySelectorAll('.pain-card, .scaling-trap-card, .calculator-card, .pricing-card, .case-card');

    glowCards.forEach(card => {
        let bounds;
        let active = false;

        const rotateToMouse = (e) => {
            if (!bounds) return;
            const x = ((e.clientX - bounds.left) / bounds.width) * 100;
            const y = ((e.clientY - bounds.top) / bounds.height) * 100;

            card.style.setProperty('--mouse-x', x.toFixed(2) + '%');
            card.style.setProperty('--mouse-y', y.toFixed(2) + '%');
        };

        const onEnter = () => {
            bounds = card.getBoundingClientRect();
            active = true;
            document.addEventListener('mousemove', onMove);
        };

        const onLeave = () => {
            active = false;
            document.removeEventListener('mousemove', onMove);
        };

        const onMove = (e) => {
            if (active) requestAnimationFrame(() => rotateToMouse(e));
        };

        card.addEventListener('mouseenter', onEnter);
        card.addEventListener('mouseleave', onLeave);
        // Update bounds on scroll to keep accurate without constant recalc
        window.addEventListener('scroll', () => { if (active) bounds = card.getBoundingClientRect(); }, { passive: true });
    });

    // ---- REVEAL ANIMATIONS WITH STAGGER ----
    function initSection2Reveals() {
        if (prefersReducedMotion) {
            document.querySelectorAll('.reveal-up, .reveal-scale, .reveal-left, .reveal-right').forEach(el => {
                el.classList.add('reveal-visible');
            });
            return;
        }

        const revealElements = document.querySelectorAll('#problem-cost-reality .reveal-up, #problem-cost-reality .reveal-scale, #problem-cost-reality .reveal-left, #problem-cost-reality .reveal-right');

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-visible');
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach((el, index) => {
            el.style.transitionDelay = `${index * 0.08}s`;
            revealObserver.observe(el);
        });
    }

    // ---- TIMELINE STAGE INTERACTIONS ----
    const timelineStages = document.querySelectorAll('.scaling-timeline__stage');
    timelineStages.forEach(stage => {
        stage.addEventListener('mouseenter', () => {
            stage.querySelector('h4')?.classList.add('text-teal-bright');
        });
        stage.addEventListener('mouseleave', () => {
            stage.querySelector('h4')?.classList.remove('text-teal-bright');
        });
    });

    // Init reveals on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSection2Reveals);
    } else {
        initSection2Reveals();
    }
})();


// ============================================
// SECTION 3: n8n SOLUTION INTERACTIVITY
// ============================================

(function () {
    'use strict';

    // ---- NODE INTERACTION LOGIC ----
    const nodeData = {
        'trigger': {
            title: 'Schedule Trigger',
            desc: 'Initiates workflow weekly or on-demand.',
            input: 'CRON / Webhook',
            output: 'Start Signal'
        },
        'webhook': {
            title: 'Incoming Webhook',
            desc: 'Receives data from external apps (e.g., Typeform, Stripe).',
            input: 'JSON Payload',
            output: 'Parsed Data'
        },
        'http': {
            title: 'HTTP Request',
            desc: 'Fetches external data via API (Ahrefs, Moz, etc.).',
            input: 'API Key + Params',
            output: 'JSON Response'
        },
        'openai': {
            title: 'OpenAI GPT-4',
            desc: 'Generates creative content or analyzes sentiment.',
            input: 'Prompt Context',
            output: 'Generated Text'
        },
        'ai': {
            title: 'Claude Opus Agent',
            desc: 'Advanced reasoning engine for strategy & insights.',
            input: 'Data Context',
            output: 'Strategic Analysis'
        },
        'database': {
            title: 'Supabase / SQL',
            desc: 'Stores campaign data and customer profiles.',
            input: 'Query',
            output: 'Record Set'
        },
        'sheets': {
            title: 'Google Sheets',
            desc: 'Logs raw metrics for reporting dashboard.',
            input: 'Row Data',
            output: 'Success Flag'
        },
        'slack': {
            title: 'Slack Notification',
            desc: 'Alerts team channels about critical updates.',
            input: 'Message Block',
            output: 'Sent Status'
        },
        'email': {
            title: 'Gmail / Outlook',
            desc: 'Sends personalized outreach or reports.',
            input: 'HTML Body',
            output: 'Sent ID'
        },
        'code': {
            title: 'JavaScript Code',
            desc: 'Custom logic for data transformation.',
            input: 'Variables',
            output: 'Processed Data'
        },
        'filter': {
            title: 'Logic Filter',
            desc: 'Stops execution if conditions aren\'t met.',
            input: 'Condition',
            output: 'Continue / Stop'
        },
        'merge': {
            title: 'Merge Data',
            desc: 'Combines multiple data streams into one.',
            input: 'Multiple Inputs',
            output: 'Unified List'
        },
        'split': {
            title: 'Switch Route',
            desc: 'Routes execution based on data type.',
            input: 'Input Data',
            output: 'Route A / B / C'
        },
        'scrape': {
            title: 'Data Gathering Agent',
            desc: 'Scrapes competitor sites for keyword rankings.',
            input: 'URL List',
            output: 'Raw JSON Data'
        },
        'ranking': {
            title: 'SERP Analyzer',
            desc: 'Checks Google SERP volatility and positioning.',
            input: 'Keywords',
            output: 'Position Changes'
        }
    };

    // Expose functions globally for HTML onclick attributes
    window.showNodeDetails = function (nodeId) {
        const panel = document.getElementById('node-info-panel');
        if (!panel) return;

        const data = nodeData[nodeId];
        if (!data) return;

        const titleEl = document.getElementById('info-title');
        const descEl = document.getElementById('info-desc');
        const inputEl = document.getElementById('info-input');
        const outputEl = document.getElementById('info-output');

        if (titleEl) titleEl.innerText = data.title;
        if (descEl) descEl.innerText = data.desc;
        if (inputEl) inputEl.innerText = data.input;
        if (outputEl) outputEl.innerText = data.output;

        panel.classList.remove('translate-y-[120%]');

        // Highlight Active Node
        const allNodes = document.querySelectorAll('.n8n-node');
        allNodes.forEach(n => n.classList.remove('active'));

        // Use global event if available to find the triggered element
        if (window.event && window.event.currentTarget) {
            window.event.currentTarget.classList.add('active');
        }
    };

    window.closeNodeInfo = function () {
        const panel = document.getElementById('node-info-panel');
        if (panel) panel.classList.add('translate-y-[120%]');
        document.querySelectorAll('.n8n-node').forEach(n => n.classList.remove('active'));
    };

    window.copySourceCode = function () {
        const btn = document.getElementById('copy-code-btn');
        const btnText = document.getElementById('btn-text');
        if (!btn || !btnText) return;

        const originalText = "Copy Source Code";
        const section = document.getElementById('n8n-solution');
        const code = section ? section.outerHTML : document.documentElement.outerHTML;

        navigator.clipboard.writeText(code).then(() => {
            btn.classList.add('copied');
            btnText.innerText = "Code Copied!";
            setTimeout(() => {
                btn.classList.remove('copied');
                btnText.innerText = originalText;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy', err);
        });
    };

    // ---- JSON-LD INJECTION ----
    const scriptCheck = document.getElementById('n8n-json-ld');
    if (!scriptCheck) {
        const script = document.createElement('script');
        script.id = 'n8n-json-ld';
        script.type = 'application/ld+json';
        script.text = JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "n8n AI Agents",
            "description": "Intelligent automated workflows that understand goals, connect systems, make decisions, and execute complex tasks.",
            "provider": {
                "@type": "Organization",
                "name": "AI Automation Agency"
            },
            "serviceType": "Marketing Automation",
            "offers": {
                "@type": "Offer",
                "price": "26400",
                "priceCurrency": "USD",
                "priceValidUntil": "2026-12-31"
            }
        });
        document.head.appendChild(script);
    }
})();

function initSectionInteractivity() {
    const container = document.getElementById('workflow-container');
    if (!container) return;

    // 3D Parallax Effect
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        const nodes = container.querySelectorAll('.n8n-node');
        nodes.forEach((node, index) => {
            const depth = (index + 1) * 20;
            node.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
        });
    });

    container.addEventListener('mouseleave', () => {
        const nodes = container.querySelectorAll('.n8n-node');
        nodes.forEach(node => {
            node.style.transform = '';
        });
    });
}

/* ========================================
   SECTION 4: USE CASES INTERACTIONS
   ======================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #1f2937 1px, transparent 1px), linear-gradient(to bottom, #1f2937 1px, transparent 1px)",
            },
            boxShadow: {
                'neon-teal': '0 0 20px rgba(40, 204, 205, 0.3)',
                'neon-purple': '0 0 20px rgba(139, 92, 246, 0.3)',
            }
        }
    }
}




/* ========================================
   SECTION 5
   ======================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
            }
        }
    }
}



/* ========================================
   SECTION 6
   ======================================== */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            backgroundImage: {
                'card-gradient': 'linear-gradient(145deg, rgba(53, 59, 91, 0.4) 0%, rgba(11, 15, 25, 0.4) 100%)',
            }
        }
    }
}




/* ========================================
   SECTION 7
   ======================================== */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            animation: {
                'spin-slow': 'spin 20s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 3s infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(40, 204, 205, 0.2)' },
                    '50%': { boxShadow: '0 0 20px rgba(40, 204, 205, 0.5)' },
                }
            }
        }
    }
}




/* ========================================
   SECTION 8
   ======================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            backgroundImage: {
                'card-gradient': 'linear-gradient(145deg, rgba(53, 59, 91, 0.4) 0%, rgba(11, 15, 25, 0.4) 100%)',
            }
        }
    }
}


/* ========================================
   SECTION 9
   ======================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
                mono: ['Courier New', 'monospace'], // Tech feel for search
            },
            boxShadow: {
                'glow-teal': '0 0 15px rgba(40, 204, 205, 0.3)',
            }
        }
    }
}




/* ========================================
   SECTION 10
   ======================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'navy-charcoal': '#353B5B',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
                'n8n-purple': '#8B5CF6',
                'n8n-red': '#EF4444',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            boxShadow: {
                'glow-teal': '0 0 40px -10px rgba(40, 204, 205, 0.5)',
                'glow-red': '0 0 40px -10px rgba(239, 68, 68, 0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        }
    }
}
tailwind.config = {
    theme: {
        extend: {
            colors: {
                'teal-bright': '#28CCCD',
                'deep-space': '#0B0F19',
                'n8n-purple': '#8B5CF6',
                'n8n-green': '#50C878',
            },
            fontFamily: {
                sans: ['Satoshi', 'sans-serif'],
                display: ['Clash Display', 'sans-serif'],
            },
            animation: {
                'fade-in-up': 'fadeInUp 1s ease-out forwards',
                'money-fall': 'fall linear forwards',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fall: {
                    '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
                    '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0' }
                }
            }
        }
    }
// ---- CHAOS TAMER WEB APP LOGIC ----
    const chaosInput = document.getElementById('chaos-input');
    const jsonOutput = document.getElementById('json-output');
    const btnAnalyze = document.getElementById('btn-analyze');
    const btnSampleEmail = document.getElementById('btn-sample-email');
    const btnSampleTicket = document.getElementById('btn-sample-ticket');
    const scannerLine = document.getElementById('scanner-line');
    const processingStatus = document.getElementById('processing-status');

    if(chaosInput && jsonOutput && btnAnalyze) {

    const samples = {
        email: `Subject: Urgent!! Invoice #9921 missing\n\nHi team,\nI'm freaking out here. I sent the payment for invoice 9921 last Tuesday but I just got a late notice??\n\nCan you check this ASAP? My transaction ID is TX-9928-XA. Also, we need to update our billing address to 101 Tech Blvd, Austin TX.\n\n- Sarah J.`,
        ticket: `[System Alert] Server CPU > 95%\nTimestamp: 2024-05-20 14:02:11\nCluster: eu-west-2\nService: ImageProcessingWorker\n\nError Log:\nTimeout waiting for S3 bucket response. Retried 3 times. Queue depth critical (5000+). Recommendation: Auto-scale group or check AWS status page.`
    };

    const typeWriter = (text, element, speed = 5) => {
        let i = 0;
        element.classList.remove('text-gray-500'); // Active color
        element.value = '';
        const timer = setInterval(() => {
            element.value += text.charAt(i);
            i++;
            if (i > text.length - 1) clearInterval(timer);
            element.scrollTop = element.scrollHeight;
        }, speed);
    };

    if (btnSampleEmail) btnSampleEmail.addEventListener('click', () => typeWriter(samples.email, chaosInput));
    if (btnSampleTicket) btnSampleTicket.addEventListener('click', () => typeWriter(samples.ticket, chaosInput));

    btnAnalyze.addEventListener('click', () => {
        if (!chaosInput.value.trim()) return;

        // 1. UI State: Processing
        btnAnalyze.disabled = true;
        btnAnalyze.classList.add('opacity-75', 'cursor-wait');
        processingStatus.classList.remove('opacity-0');
        scannerLine.style.opacity = '1';
        scannerLine.style.animation = 'scan 1.5s linear infinite';
        jsonOutput.innerHTML = '// Analyzing intent and entities...';

        // 2. Simulate AI Delay
        setTimeout(() => {
            // 3. Generate Mock JSON based on input content
            const isTicket = chaosInput.value.includes('Server') || chaosInput.value.includes('CPU');

            let result = {};
            if (isTicket) {
                result = {
                    intent: "technical_incident",
                    severity: "critical",
                    entities: {
                        timestamp: "2024-05-20 14:02:11",
                        service: "ImageProcessingWorker",
                        error_type: "S3 Timeout"
                    },
                    actions_triggered: [
                        "PagerDuty Alert (SRE Team)",
                        "AWS Status Check",
                        "Auto-Scaling Event (+2 Instances)"
                    ]
                };
            } else {
                result = {
                    intent: "billing_dispute",
                    sentiment: "high_frustration",
                    entities: {
                        invoice_id: "9921",
                        transaction_ref: "TX-9928-XA",
                        new_address: "101 Tech Blvd, Austin TX",
                        contact: "Sarah J."
                    },
                    actions_triggered: [
                        "Priority Ticket Created (#URG-9921)",
                        "Payment Gateway Audit",
                        "Slack Notification (@BillingLeads)"
                    ]
                };
            }

            // 4. Reveal Output
            scannerLine.style.opacity = '0';
            scannerLine.style.animation = 'none';
            processingStatus.classList.add('opacity-0');
            btnAnalyze.disabled = false;
            btnAnalyze.classList.remove('opacity-75', 'cursor-wait');

            // Pretty Print JSON with colors (simulated)
            const jsonString = JSON.stringify(result, null, 2);
            jsonOutput.innerText = ''; // Clear processing text

            // Simple typewriter for JSON
            let charIndex = 0;
            const jsonTimer = setInterval(() => {
                jsonOutput.innerText += jsonString.charAt(charIndex);
                charIndex++;
                if (charIndex > jsonString.length - 1) {
                    clearInterval(jsonTimer);
                    // Highlight logic could go here
                }
            }, 2); // Fast type

        }, 1500);
    });
}

}) (); // End IIFE