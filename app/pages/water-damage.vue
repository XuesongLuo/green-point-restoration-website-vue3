<script setup lang="ts">
definePageMeta({"path":"/water-damage.html"})
useLegacyPage({"title":"Water Damage Restoration | Green Point","styles":["homepage","service-details"]})
const { closeOtherFaqs } = useFaqs()
</script>

<template>

  <!-- Header (kept from your site) -->
  <SiteHeader />



  <main class="page" @click="closeOtherFaqs">
    <!-- 面包屑导航 -->
    <div class="container">
      <nav class="page-breadcrumbs" aria-label="Breadcrumb">
        <div class="breadcrumbs-inner">
          <NuxtLink to="/homepage.html">Home</NuxtLink>
          <span class="crumb-separator">›</span>
          <span class="current">Water Damage Restoration</span>
        </div>
      </nav>
    </div>

    <!-- HERO / INTRO -->
    <section class="hero">
      <div class="container">
        <div class="hero-copy">
          <h1>Water Damage Restoration</h1>
          <p class="lead">
            Fast response, certified technicians, and end-to-end rebuilds to get your property back to pre-loss condition.
          </p>
          <NuxtLink class="cta-btn" to="/request-service.html">Request Emergency Help</NuxtLink>
        </div>

        <!-- Image slot (replace src later) -->
        <figure class="img-slot">
          <img src="/images/water/water-hero.jpg" alt="Crew performing water extraction" loading="eager"/>
        </figure>
      </div>
    </section>

    <!-- HOW WE RESTORE -->
    <section class="section section-steps" id="how-we-restore">
      <div class="container">
        <h2>How We Restore Your Property</h2>

        <div class="steps-grid">
          <article class="card step">
            <div class="step-num">1</div>
            <h3>Inspection & Moisture Mapping</h3>
            <p>We locate the water source, document affected areas, and measure moisture with professional meters.</p>
            <figure class="img-slot small">
              <img src="/images/water/step1.jpg" alt="Technician inspecting water damage"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">2</div>
            <h3>Stop the Source & Protect</h3>
            <p>We shut off supply, stabilize hazards, and protect contents with pack-out and containment as needed.</p>
            <figure class="img-slot small">
              <img src="/images/water/step2.jpg" alt="Main valve shutoff and area protection"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">3</div>
            <h3>Water Extraction</h3>
            <p>High-capacity extraction removes standing water from floors, wall cavities, and materials.</p>
            <figure class="img-slot small">
              <img src="/images/water/step3.jpg" alt="Water extraction equipment in action"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">4</div>
            <h3>Drying & Dehumidification</h3>
            <p>We deploy air movers and dehumidifiers with daily monitoring until target moisture goals are met.</p>
            <figure class="img-slot small">
              <img src="/images/water/step4.jpg" alt="Dehumidifiers and air movers drying a room"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">5</div>
            <h3>Cleaning & Sanitizing</h3>
            <p>Antimicrobial treatment and HEPA filtration help reduce odor, contaminants, and secondary damage.</p>
            <figure class="img-slot small">
              <img src="/images/water/step5.jpg" alt="Technician sanitizing damaged area"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">6</div>
            <h3>Repairs & Rebuild</h3>
            <p>We replace drywall, flooring, paint, and finishes—delivering a full restoration from demo to final walk-through.</p>
            <figure class="img-slot small">
              <img src="/images/water/step6.jpg" alt="Drywall and flooring rebuild after drying"/>
            </figure>
          </article>
        </div>

        <div class="cta-row">
          <NuxtLink class="cta-btn" to="/contact.html">Schedule an Assessment</NuxtLink>
        </div>
      </div>
    </section>

    <section class="section why-matters" id="why-it-matters">
      <div class="container why-matters-wrapper">
    
        <!-- 左侧文字 -->
        <div class="why-matters-text">
          <h2>Why Water Damage Restoration Matters</h2>
    
          <ul class="why-matters-list">
            <li class="why-matters-item">
              <h3>Prevent Mold Growth</h3>
              <p>Moisture can support mold within 24–48 hours. Professional drying reduces the risk.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Protect Structural Integrity</h3>
              <p>Water weakens framing, drywall, subfloors and finishes. Fast action avoids major repair.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Reduce Health Risks</h3>
              <p>Grey/black water may contain contaminants. PPE and sanitizing prevent exposure.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Insurance Documentation</h3>
              <p>Moisture logs, photos, and daily updates support claim approval and fair payout.</p>
            </li>
          </ul>
        </div>
    
        <!-- 右侧媒体区：图片（默认） -->
        <div class="why-matters-media">
          <figure class="img-slot">
            <img src="/images/water/water-matters.jpg"
                 alt="Water damage restoration in progress">
          </figure>
        </div>

        <!--div class="why-matters-media">
          <div class="why-video-wrapper">
            <iframe
              src="https://www.youtube.com/embed/XXXXXXXX"
              title="Water Damage Restoration Video"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
        </div-->
    
      </div>
    </section>




    <!-- FAQs -->
    <section class="section section-faq" id="faqs">
      <div class="container">
        <h2>FAQs About Water Damage Restoration</h2>

        <div class="faq-list">
          <details class="faq">
            <summary>How fast should I start drying after a leak or flood?</summary>
            <div class="answer">
              <p>Immediately. The sooner extraction and dehumidification begin, the lower the chance of mold, odors, and material loss.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Will you work with my insurance?</summary>
            <div class="answer">
              <p>Yes. We document the loss, communicate scope and daily progress, and provide the paperwork your adjuster requires.</p>
            </div>
          </details>

          <details class="faq">
            <summary>How long does drying usually take?</summary>
            <div class="answer">
              <p>Most residential losses dry in 2–5 days, depending on materials, saturation, and ambient conditions.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Can you handle demolition and rebuild?</summary>
            <div class="answer">
              <p>Yes. We provide full-service restoration—from emergency mitigation to repairs and final finishes.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Is the equipment loud or can I stay in the home?</summary>
            <div class="answer">
              <p>Air movers and dehumidifiers do produce sound. Many clients remain in the home; we’ll discuss safety and comfort with you on site.</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- BOTTOM CTA -->
    <section class="section section-cta">
      <div class="container cta-slab">
        <h2>Need Help Now?</h2>
        <p>Call us for 24/7 emergency response and immediate water extraction.</p>
        <a class="cta-btn" href="tel:+17148829008">(714) 882-9008</a>
      </div>
    </section>
  </main>

  <!-- Footer (kept) -->
  <SiteFooter />

  

  

</template>
