<?php
/**
 * Agentic Pro Child Theme Functions
 * OPTIMIZED for PageSpeed - Eliminates render-blocking, reduces unused JS
 * 
 * Version: 2.1.1 - Fixed: WooCommerce function check
 */

// ============================================
// 0. HELPER: GET CURRENT PAGE SLUG
// ============================================
function agentic_get_current_slug() {
    global $post;
    if (!$post) return '';
    return isset($post->post_name) ? $post->post_name : '';
}

// Helper to check if current page matches any optimized page (partial match)
function agentic_is_optimized_page() {
    $slug = agentic_get_current_slug();
    $optimized_pages = agentic_get_optimized_pages();
    
    // Exact match
    if (in_array($slug, $optimized_pages, true)) {
        return true;
    }
    
    // Partial match (for hierarchical pages or variations)
    foreach ($optimized_pages as $opt_page) {
        if (strpos($slug, $opt_page) !== false || strpos($opt_page, $slug) !== false) {
            return true;
        }
    }
    
    // Also check the full URI path
    $request_uri = isset($_SERVER['REQUEST_URI']) ? $_SERVER['REQUEST_URI'] : '';
    foreach ($optimized_pages as $opt_page) {
        if (strpos($request_uri, $opt_page) !== false) {
            return true;
        }
    }
    
    return false;
}

// ============================================
// 1. PAGE CONFIGURATION
// ============================================
function agentic_get_optimized_pages() {
    return array(
        'business-intelligence-reporting-systems',
        'local-seo-optimization',
        'n8n-ai-agent-development-automation',
        'website-optimization-cro',
        'wordpress-design-development',
        'ui-ux-design-for-web-apps',
        'brand-identity-visual-systems',
        
    );
}

function agentic_get_service_pages() {
    return array(
        'ai-automation',
        'custom-software-digital-infrastructure',
        'n8n-ai-agent-development-automation',
        'business-intelligence-reporting-systems',
        'local-seo-optimization',
        'website-optimization-cro',
        'wordpress-design-development',
        'ui-ux-design-for-web-apps',
        'brand-identity-visual-systems',
        
    );
}

// ============================================
// 2. GLOBAL ASSETS
// ============================================
add_action('wp_enqueue_scripts', 'agentic_pro_enqueue_global_assets', 10);
function agentic_pro_enqueue_global_assets() {
    
    // Parent & Child Theme Styles
    wp_enqueue_style('parent-style', get_template_directory_uri() . '/style.css');
    wp_enqueue_style('child-style', 
        get_stylesheet_directory_uri() . '/style.css', 
        array('parent-style'), 
        wp_get_theme()->get('Version')
    );
    
    // Only load Tailwind on NON-OPTIMIZED pages
    if (!agentic_is_optimized_page()) {
        wp_enqueue_script('tailwind-cdn', 
            'https://cdn.tailwindcss.com', 
            array(), null, true
        );
        wp_enqueue_script('tailwind-config', 
            get_stylesheet_directory_uri() . '/js/tailwind-setup.js', 
            array('tailwind-cdn'), null, true
        );
    }
}

// ============================================
// 3. FORCE REMOVE TAILWIND ON OPTIMIZED PAGES
// ============================================
add_action('wp_enqueue_scripts', 'agentic_force_dequeue_tailwind', 999);
function agentic_force_dequeue_tailwind() {
    if (agentic_is_optimized_page()) {
        wp_dequeue_script('tailwind-cdn');
        wp_dequeue_script('tailwind-config');
        wp_deregister_script('tailwind-cdn');
        wp_deregister_script('tailwind-config');
    }
}

// ============================================
// 4. NON-BLOCKING FONT LOADING
// ============================================
add_action('wp_head', 'agentic_pro_preconnect_and_fonts', 1);
function agentic_pro_preconnect_and_fonts() {
    ?>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://api.fontshare.com">
    <link rel="dns-prefetch" href="//fonts.googleapis.com">
    <link rel="dns-prefetch" href="//fonts.gstatic.com">
    
    <link rel="preload" 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" 
          as="style" 
          onload="this.onload=null;this.rel='stylesheet'">
    <noscript>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap">
    </noscript>
    
    <!-- Material Symbols Outlined for icons -->
    <link rel="preload" 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap" 
          as="style" 
          onload="this.onload=null;this.rel='stylesheet'">
    <noscript>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap">
    </noscript>
    <?php
}

add_action('wp_enqueue_scripts', 'agentic_pro_dequeue_blocking_fonts', 100);
function agentic_pro_dequeue_blocking_fonts() {
    wp_dequeue_style('google-fonts');
}

// ============================================
// 5. DYNAMIC PAGE ASSET LOADER
// ============================================
add_action('wp_enqueue_scripts', 'agentic_pro_dynamic_service_assets', 20);
function agentic_pro_dynamic_service_assets() {
    
    $slug = agentic_get_current_slug();
    $service_pages = agentic_get_service_pages();
    
    $should_load = is_page_template('template-service-builder.php') 
                || in_array($slug, $service_pages, true);
    
    if ($should_load) {
        add_action('wp_head', function() {
            ?>
            <link rel="preload" 
                  href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400&f[]=clash-display@600,700&display=swap" 
                  as="style" 
                  onload="this.onload=null;this.rel='stylesheet'">
            <noscript>
                <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@900,700,500,400&f[]=clash-display@600,700&display=swap">
            </noscript>
            <?php
        }, 2);

        $css_rel_path = '/assets/css/page-' . $slug . '.css';
        if (file_exists(get_stylesheet_directory() . $css_rel_path)) {
            wp_enqueue_style(
                'page-specific-css', 
                get_stylesheet_directory_uri() . $css_rel_path, 
                array('child-style'), 
                '2.1.1'
            );
        }

        $js_rel_path = '/assets/js/page-' . $slug . '.js';
        if (file_exists(get_stylesheet_directory() . $js_rel_path)) {
            wp_enqueue_script(
                'page-specific-js', 
                get_stylesheet_directory_uri() . $js_rel_path, 
                array(),
                '2.1.1', 
                true
            );
        }
    }
}

// ============================================
// 6. SCRIPT DEFERRAL
// ============================================
add_filter('script_loader_tag', 'agentic_pro_defer_scripts', 10, 3);
function agentic_pro_defer_scripts($tag, $handle, $src) {
    $defer_scripts = array('tailwind-cdn', 'tailwind-config', 'page-specific-js');
    
    if (in_array($handle, $defer_scripts)) {
        if (strpos($tag, 'defer') === false && strpos($tag, 'async') === false) {
            $tag = str_replace(' src', ' defer src', $tag);
        }
    }
    return $tag;
}

// ============================================
// 7. SAFE CLEANUP (Does NOT break navigation!)
// ============================================
add_action('wp_enqueue_scripts', 'agentic_pro_safe_cleanup', 100);
function agentic_pro_safe_cleanup() {
    $slug = agentic_get_current_slug();
    $optimized_pages = agentic_get_optimized_pages();
    
    if (in_array($slug, $optimized_pages, true)) {
        // SAFE: Remove WooCommerce styles only if WooCommerce is active
        if (class_exists('WooCommerce')) {
            if (!is_shop() && !is_product() && !is_cart() && !is_checkout()) {
                wp_dequeue_style('wc-block-style');
                wp_dequeue_style('wc-blocks-style');
                wp_dequeue_style('woocommerce-layout');
                wp_dequeue_style('woocommerce-smallscreen');
                wp_dequeue_style('woocommerce-general');
            }
        }
        
        // SAFE: Remove emoji support
        remove_action('wp_head', 'print_emoji_detection_script', 7);
        remove_action('wp_print_styles', 'print_emoji_styles');
    }
}

// ============================================
// 8. ANIMATION FIXES
// ============================================
add_action('wp_head', 'agentic_fix_animation_issues', 5);
function agentic_fix_animation_issues() {
    $slug = agentic_get_current_slug();
    $optimized_pages = agentic_get_optimized_pages();
    
    if (in_array($slug, $optimized_pages, true)) {
        ?>
        <style id="agentic-animation-fixes">
            /* Critical: Ensure all text is visible immediately */
            body, h1, h2, h3, h4, h5, h6, p, span, a, li, button, div {
                font-family: 'Plus Jakarta Sans', 'Satoshi', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
            }
            .font-display {
                font-family: 'Clash Display', 'Mona Sans', sans-serif !important;
            }
            .font-mono {
                font-family: 'JetBrains Mono', 'Space Grotesk', 'Courier New', monospace !important;
            }
            /* Material Symbols fallback */
            .material-symbols-outlined {
                font-family: 'Material Symbols Outlined', sans-serif !important;
                font-size: 24px;
                line-height: 1;
            }
            /* Section transparency */
            section, #hero-section, #problem-cost-reality, #chaos-tamer-demo, #pricing-packages {
                background: transparent !important;
            }
            /* Animation performance */
            .faq-question, .btn, .btn-primary, .btn-secondary {
                will-change: transform, opacity;
                transform: translateZ(0);
            }
            * { tab-size: 4 !important; -moz-tab-size: 4 !important; }
        </style>
        <?php
    }
}

// ============================================
// 9. LOCAL FONT PRELOAD
// ============================================
add_action('wp_head', 'agentic_pro_preload_local_fonts', 1);
function agentic_pro_preload_local_fonts() {
    $theme_uri = get_stylesheet_directory_uri();
    $theme_dir = get_stylesheet_directory();
    
    if (file_exists($theme_dir . '/fonts/MonaSans-Bold.woff2')) {
        ?>
        <link rel="preload" href="<?php echo esc_url($theme_uri); ?>/fonts/MonaSans-Bold.woff2" as="font" type="font/woff2" crossorigin>
        <?php
    }
}

// ============================================
// 10. BODY CLASSES
// ============================================
add_filter('body_class', 'agentic_pro_body_classes');
function agentic_pro_body_classes($classes) {
    $slug = agentic_get_current_slug();
    $optimized_pages = agentic_get_optimized_pages();
    
    if (is_page_template('template-service-builder.php')) {
        $classes[] = 'service-builder-active';
        $classes[] = 'landing-page-fullbleed';
    }
    
    if (in_array($slug, $optimized_pages, true)) {
        $classes[] = 'page-optimized';
        $classes[] = 'no-tailwind';
    }
    
    return $classes;
}


/**
 * Cleanup: Remove Gutenberg block styles on Landing Pages to improve speed
 * (Optional - uncomment if you want maximum speed and don't use default WP blocks)
 


add_action('wp_enqueue_scripts', 'agentic_pro_remove_block_library_css', 100);
function agentic_pro_remove_block_library_css() {
    if (is_page_template('template-service-builder.php')) {
        wp_dequeue_style('wp-block-library');
        wp_dequeue_style('wp-block-library-theme');
        wp_dequeue_style('wc-block-style');
    }
}
 
 */
 
// ============================================
// 11. icons CLASSES
// ============================================

/**
 * 1. Enqueue Assets (CSS, Fonts, Icons)
 * Hooked to 'wp_enqueue_scripts'
 */
function agentic_enqueue_page_assets() {

    $page_slug = get_post_field('post_name', get_queried_object_id());
    $child_theme_uri = get_stylesheet_directory_uri(); // Themes/agentic-pro-child
    $child_theme_path = get_stylesheet_directory();    // Server Path

    // A. Load Local Fonts CSS
    wp_enqueue_style(
        'agentic-fonts', 
        $child_theme_uri . '/fonts/fonts.css', 
        [], 
        '1.0'
    );

    // B. Load Font Awesome (CHANGED: Set to 'all' for immediate visibility)
    // IMPORTANT: Verify that the folder path '/icons/fontawesome/...' is correct on your server.
    wp_enqueue_style(
        'font-awesome', 
        $child_theme_uri . '/icons/fontawesome/css/all.min.css', 
        [], 
        '6.4.0', // Updated version to match standard FA 6
        'all'    // CHANGED from 'print' to 'all'
    );

    // C. Load Global Theme CSS
    wp_enqueue_style(
        'agentic-global', 
        $child_theme_uri . '/assets/css/global.css', 
        ['agentic-fonts', 'font-awesome'], // Wait for fonts & icons
        '1.0'
    );

    // D. Load Page-Specific CSS
    if (file_exists($child_theme_path . "/assets/css/{$page_slug}.css")) {
        wp_enqueue_style(
            "agentic-{$page_slug}", 
            $child_theme_uri . "/assets/css/{$page_slug}.css", 
            ['agentic-global'], 
            '1.0'
        );
    }
}
add_action('wp_enqueue_scripts', 'agentic_enqueue_page_assets');


/**
 * 2. Preload Critical Assets
 */
function agentic_preload_assets() {
    $child_theme_uri = get_stylesheet_directory_uri();

    // Preload Main Heading Font
    echo '<link rel="preload" href="' . $child_theme_uri . '/fonts/Mona-Sans.woff2" as="font" type="font/woff2" crossorigin="anonymous">' . "\n";
    
    // REMOVED: The <noscript> fallback is no longer needed since we are loading FA normally.
}
add_action('wp_head', 'agentic_preload_assets', 1);


/**
 * 3. Footer Scripts
 * Cleaned up: Removed the broken style swapper.
 */
function agentic_footer_scripts() {
    ?>
    <script>
    (function(){
        // Helper class for animations (kept this as it's useful)
        window.addEventListener('load', function() {
            document.body.classList.add('loaded');
        });
    })();
    </script>
    <?php
}
add_action('wp_footer', 'agentic_footer_scripts', 100);