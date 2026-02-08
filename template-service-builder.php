<?php
/**
 * Template Name: Service Page Builder
 */
get_header();

// Loop through the content blocks
while ( have_posts() ) : the_post(); ?>
    <main class="service-page-wrapper">
        <?php the_content(); ?>
    </main>
<?php endwhile;

get_footer();