<script setup lang="ts">
definePageMeta({"path":"/customer-testimonials.html"})
useLegacyPage({"title":"Customer Testimonials | Green Point Restoration Master","styles":["homepage","testimonials"],"bodyClass":"page-testimonials"})
</script>

<template>

  <!-- ===== Header：和 homepage 一样 ===== -->
  <SiteHeader />

  <!-- ===== 主体：仿 Rainbow 一整页 Testimonials 布局 ===== -->
  <main class="testimonials-main">
    <!-- 面包屑导航 -->
    <div class="container">
      <nav class="page-breadcrumbs" aria-label="Breadcrumb">
        <div class="breadcrumbs-inner">
          <NuxtLink to="/homepage.html">Home</NuxtLink>
          <span class="crumb-separator">›</span>
          <span class="current">Testimonials</span>
        </div>
      </nav>
    </div>

    <!-- 顶部标题区域 -->
    <section class="section testimonials-hero the-head">
      <div class="container testimonials-hero-inner">
        <h1>Customer Testimonials</h1>
      </div>
    </section>

    <section class="testimonials-hero">
      <div class="testimonials-hero-desc">
        <h2>Real Stories, Real Results</h2>
        <p>
          Hear from homeowners and property managers who trusted 
          <strong>Green Point Restoration Master</strong> to restore their 
          water, fire, and mold damage.
        </p>
      </div>
    </section>

    <!-- 中间一列长评价列表（仿 Rainbow） -->
    <section class="testimonials-section">
      <div class="testimonials-container">
        <!-- 一条评价 -->
        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              A burst pipe flooded our living room late at night. 
              Green Point Restoration arrived incredibly fast and immediately began water extraction and structural drying. 
              Their crew was reassuring, professional, and helped us understand every step. 
              Truly grateful for their quick response.
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">Emily S.</span>
              <span class="testimonial-extra"> | Emergency Water Damage – Los Angeles, CA</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              We had mold growing behind our bathroom wall from a slow leak we didn’t even notice. 
              The Green Point team contained the area, removed all affected material, and arranged post-remediation testing. 
              The air quality results came back perfect. Highly trustworthy!
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">James R.</span>
              <span class="testimonial-extra"> | Mold Remediation – Pasadena, CA</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              My hallway flooded after a supply line burst, and honestly dealing with insurance was more stressful than the water damage itself. Green Point showed up the same evening, took thorough photos, moisture readings, and put together a clean, professional report that my adjuster finally accepted after a lot of back-and-forth.
              What really impressed me was how they handled communication with the insurance company — they knew exactly what documentation was needed and kept me updated the whole time. Once everything got approved, the crew handled the dry-out and cleanup quickly, kept the area tidy, and explained every step in a way that actually made sense.
              Super grateful for how patient and organized they were.
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">Laura & Anthony</span>
              <span class="testimonial-extra"> | Emergency Water Damage – Rowland Heights</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              Our rental property had mold behind the shower wall. Green Point
              set up proper containment, removed the affected materials, and
              coordinated with our plumber and tenant. Everything was documented
              with photos for our records. Very organized and easy to work with.
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">Melissa M.</span>
              <span class="testimonial-extra"> | Mold Remediation – Long Beach, CA</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              A kitchen leak warped half of our hardwood floor. Green Point took care of the dry-out and handled the repairs beautifully.
              The new flooring blends in so well I had to look twice to find where the damage even was.
              Friendly, punctual, and genuinely honest people.
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">Daniel H.</span>
              <span class="testimonial-extra"> | Water Damage – Anaheim, CA</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <article class="testimonial">
          <div class="quote-mark" aria-hidden="true">“</div>
          <div class="testimonial-body">
            <p class="testimonial-text">
              We had a small stove fire — nothing huge, but the smoke smell spread through the entire house. 
              Green Point came the next morning, brought in air scrubbers, cleaned everything top to bottom, and took care of the soot in spots I didn’t even know existed.
              When they did the repairs… my kitchen legit looks BETTER than before the fire.
              Communication was smooth and the whole team was super friendly.
            </p>
            <p class="testimonial-meta">
              <span class="testimonial-name">Laura & Anthony</span>
              <span class="testimonial-extra"> | Water Damage – Glendale, CA</span>
              <span class="testimonial-stars" aria-label="5 star review">★★★★★</span>
            </p>
          </div>
        </article>

        <!-- 页面底部的一句承诺，可以类比 Rainbow 的 guarantee -->
        <div class="testimonial-promise">
          <strong>Our Promise:</strong>
          Clear communication, professional crews, and quality restoration from
          the first phone call to final walkthrough.
        </div>
      </div>
    </section>
  </main>

  <!-- ===== Footer：和 homepage 一样 ===== -->
  <SiteFooter testimonial-links />

  

</template>
