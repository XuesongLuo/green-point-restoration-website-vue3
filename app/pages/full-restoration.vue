<script setup lang="ts">
definePageMeta({"path":"/full-restoration.html"})
useLegacyPage({"title":"Full Restoration | Green Point","styles":["homepage","service-details"]})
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
          <span class="current">Full Restoration</span>
        </div>
      </nav>
    </div>

    <!-- HERO / INTRO -->
    <section class="hero">
      <div class="container">
        <div class="hero-copy">
          <h1>Full Restoration Services</h1>
          <p class="lead">
            Complete mitigation, cleanup, repairs, and reconstruction — we handle everything from start to finish to restore your home or business.
          </p>
          <NuxtLink class="cta-btn" to="/request-service.html">Request Emergency Help</NuxtLink>
        </div>

        <!-- Image slot (replace src later) -->
        <figure class="img-slot">
          <img src="/images/full/full-hero.jpg" alt="Crew performing water extraction" loading="eager"/>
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
            <h3>Damage Assessment & Planning</h3>
            <p>We assess all affected areas — water, fire, smoke, mold, and structural damage — and develop a full restoration plan.</p>
            <figure class="img-slot small">
              <img src="/images/full/step1.jpg" alt="Technician inspecting water damage"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">2</div>
            <h3>Mitigation & Hazard Control</h3>
            <p>We stop ongoing damage, secure unsafe structures, remove hazards, and protect your property and belongings.</p>
            <figure class="img-slot small">
              <img src="/images/full/step2.jpg" alt="Main valve shutoff and area protection"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">3</div>
            <h3>Cleanup & Removal</h3>
            <p>Debris cleanup, contaminated material removal, odor control, and site sanitization ensure your property is safe for rebuild.</p>
            <figure class="img-slot small">
              <img src="/images/full/step3.jpg" alt="Water extraction equipment in action"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">4</div>
            <h3>Structural Drying / Decontamination</h3>
            <p>If water or mold is involved, we perform professional drying, antimicrobial treatment, and HEPA filtration.</p>
            <figure class="img-slot small">
              <img src="/images/full/step4.jpg" alt="Dehumidifiers and air movers drying a room"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">5</div>
            <h3>Repairs & Reconstruction</h3>
            <p>We restore walls, flooring, framing, insulation, cabinets, roofing, and more — fully rebuilding damaged areas.</p>
            <figure class="img-slot small">
              <img src="/images/full/step5.jpg" alt="Technician sanitizing damaged area"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">6</div>
            <h3>Final Finishes & Quality Check</h3>
            <p>Painting, trim, fixtures, and walkthrough — we ensure your home looks and feels fully restored, not just repaired.</p>
            <figure class="img-slot small">
              <img src="/images/full/step6.jpg" alt="Drywall and flooring rebuild after drying"/>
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
          <h2>Why Full Restoration Matters</h2>
    
          <ul class="why-matters-list">
            <li class="why-matters-item">
              <h3>Prevent Long-Term Damage</h3>
              <p>idden structural problems worsen over time. Full restoration identifies and fixes all issues — not just surface repairs.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Ensure Health & Safety</h3>
              <p>Smoke residue, mold, bacteria, and structural weaknesses can create long-term hazards if not properly handled.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Restore Property Value</h3>
              <p>A complete rebuild ensures your home or business is restored to professional, pre-loss condition.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Insurance Support</h3>
              <p>We document every step — photos, estimate, moisture logs, scope of work — helping you receive full, fair compensation.</p>
            </li>
          </ul>
        </div>
    
        <!-- 右侧媒体区：图片（默认） -->
        <div class="why-matters-media">
          <figure class="img-slot">
            <img src="/images/full/full-matters.jpg"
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
        <h2>FAQs About Full Restoration</h2>

        <div class="faq-list">
          <details class="faq">
            <summary>What does “full restoration” include?</summary>
            <div class="answer">
              <p>Mitigation, cleanup, structural repair, reconstruction, and finishing — we handle everything from start to finish.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Do you manage both mitigation and rebuild?</summary>
            <div class="answer">
              <p>Yes. We are a full-service restoration provider, eliminating the need to hire multiple contractors.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Can I stay in my home during restoration?</summary>
            <div class="answer">
              <p>Depending on damage severity, we’ll advise the safest and most comfortable option for you.</p>
            </div>
          </details>

          <details class="faq">
            <summary>How long does full restoration take?</summary>
            <div class="answer">
              <p>Small jobs: 1–2 weeks; Larger structural rebuilds: several weeks to a few months depending on scope.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Do you work directly with my insurance?</summary>
            <div class="answer">
              <p>Yes — we coordinate with adjusters, submit documentation, and communicate scope changes.</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- BOTTOM CTA -->
    <section class="section section-cta">
      <div class="container cta-slab">
        <h2>Need Help Now?</h2>
        <p>From emergency response to complete rebuild — we're here 24/7.</p>
        <a class="cta-btn" href="tel:+17148829008">(714) 882-9008</a>
      </div>
    </section>
  </main>

  <!-- Footer (kept) -->
  <SiteFooter />

  

  

</template>
