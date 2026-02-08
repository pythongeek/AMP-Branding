

document.addEventListener('DOMContentLoaded', () => {
    const layerContainer = document.getElementById('infra-layers');
    
    // Definition of the Infrastructure Stack
    const layers = [
        { icon: 'fa-database', title: 'Data Layer', desc: 'Secure SQL/NoSQL', color: '#1A8E8F', effect: 'data-wave' },
        { icon: 'fa-cogs', title: 'Logic Layer', desc: 'Python/Node API', color: '#4F46E5', effect: '' },
        { icon: 'fa-brain', title: 'AI Core', desc: 'LLM Integration', color: '#A855F7', effect: '' },
        { icon: 'fa-desktop', title: 'Interface', desc: 'React Dashboard', color: '#28CCCD', effect: '' }
    ];

    // Build the Layers
    layers.forEach((layer, index) => {
        const el = document.createElement('div');
        el.className = 'stack-layer';
        
        // Z-Index and Translate for stacking effect
        // Base separation is 60px
        const zOffset = (index + 1) * 60; 
        el.style.transform = `translateZ(${zOffset}px)`;
        el.style.zIndex = layers.length - index; // Top visually is last in DOM
        
        // Extra Visuals for Data Layer
        let extraVisuals = '';
        if(layer.effect === 'data-wave') {
            extraVisuals = `
                <div class="data-wave-container"></div>
                <div class="data-grid-lines"></div>
            `;
        }

        // Inner Content
        el.innerHTML = `
            ${extraVisuals}
            <div class="layer-content">
                <i class="fa-solid ${layer.icon} layer-icon" style="color:${layer.color}; text-shadow:0 0 15px ${layer.color}"></i>
                <div class="layer-title">${layer.title}</div>
                <div class="layer-desc">${layer.desc}</div>
            </div>
        `;

        layerContainer.appendChild(el);

        // Hover Animation Logic (Expand stack on mouseover)
        el.addEventListener('mouseenter', () => {
            expandStack();
        });
    });

    const stackContainer = document.querySelector('.infra-stack-container');
    
    stackContainer.addEventListener('mouseenter', expandStack);
    stackContainer.addEventListener('mouseleave', collapseStack);

    function expandStack() {
        const domLayers = document.querySelectorAll('.stack-layer');
        domLayers.forEach((l, i) => {
            // Expand gap to 100px
            l.style.transform = `translateZ(${(i + 1) * 100}px)`;
        });
    }

    function collapseStack() {
        const domLayers = document.querySelectorAll('.stack-layer');
        domLayers.forEach((l, i) => {
            // Return gap to 60px
            l.style.transform = `translateZ(${(i + 1) * 60}px)`;
        });
    }
});


/* ========================================
   2. SECTION 02 JS Custom Software Digital Infrastructure 
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Animate nodes on the Right Side (Solution) to look like flowing data
    const nodes = document.querySelectorAll('.flow-node');
    
    nodes.forEach((node, index) => {
        // Offset animations for natural flow
        node.style.animationDelay = `${index * 1.5}s`;
    });

    // Add Intersection Observer to trigger animations when scrolled into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // If we wanted to trigger a specific CSS class on scroll
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.3 });

    const section = document.getElementById('cs-why-custom');
    if(section) observer.observe(section);
});
 
 
  /* =========================================
     SECTION 04 JS Custom Software Digital Infrastructure
     ========================================= */
     
    
    function scrollCases(amount) {
        const track = document.getElementById('ucTrack');
        track.scrollBy({
            left: amount,
            behavior: 'smooth'
        });
    }


  /* =========================================
     SECTION 05 JS Custom Software Digital Infrastructure
     ========================================= */
     

    // Simple Cost Ticker Animation
    document.addEventListener('DOMContentLoaded', () => {
        const costEl = document.getElementById('mt-cost');
        
        // Loop values to simulate cost dropping
        const costs = ["8,500", "5,200", "3,100", "2,400"];
        let i = 0;
        
        setInterval(() => {
            costEl.innerText = costs[i];
            i = (i + 1) % costs.length;
        }, 1500); // Change every 1.5s to match bug animation loop
    });

  
  /* =========================================
     SECTION 07 JS Custom Software Digital Infrastructure
     ========================================= */
     

    document.addEventListener('DOMContentLoaded', () => {
        const track = document.getElementById('processTrack');
        const progress = document.getElementById('processProgress');
        const nodes = document.querySelectorAll('.step-node');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate Progress Bar
                    // Check if mobile (vertical) or desktop (horizontal)
                    if (window.innerWidth <= 900) {
                        progress.style.height = '100%'; 
                    } else {
                        progress.style.width = '100%';
                    }
                    
                    // Activate Nodes Sequentially
                    nodes.forEach((node, index) => {
                        setTimeout(() => {
                            node.classList.add('active');
                        }, index * 500); // 0.5s delay between each
                    });
                }
            });
        }, { threshold: 0.3 });

        observer.observe(track);
    });


  /* =========================================
     SECTION 08 JS Custom Software Digital Infrastructure
     ========================================= */
     

  const accItems = document.querySelectorAll('.acc-item');

  accItems.forEach(item => {
    const header = item.querySelector('.acc-header');
    
    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all others
      accItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.acc-content').style.maxHeight = null;
        other.querySelector('.acc-header').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        // Open clicked item
        item.classList.add('active');
        const content = item.querySelector('.acc-content');
        content.style.maxHeight = content.scrollHeight + "px";
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });
