<script setup lang="ts">
definePageMeta({"path":"/mold-removal.html"})
useLegacyPage({"title":"Mold Removal & Remediation | Green Point","styles":["homepage","service-details"]})
const { closeOtherFaqs } = useFaqs()
</script>

<template>

  <!-- Header (same as water-damage.html) -->
  <SiteHeader />

  <main class="page" @click="closeOtherFaqs">
    <!-- 面包屑导航 -->
    <div class="container">
      <nav class="page-breadcrumbs" aria-label="Breadcrumb">
        <div class="breadcrumbs-inner">
          <NuxtLink to="/homepage.html">Home</NuxtLink>
          <span class="crumb-separator">›</span>
          <span class="current">Mold Removal and Remediation</span>
        </div>
      </nav>
  
    </div>
    <!-- HERO / INTRO -->
    <section class="hero">
      <div class="container">
        <div class="hero-copy">
          <h1>Mold Removal &amp; Remediation</h1>
          <p class="lead">
            Professional mold inspection, safe removal, and full restoration to help protect your health and your property.
          </p>
          <NuxtLink class="cta-btn" to="/request-service.html">Request Mold Inspection</NuxtLink>
        </div>

        <!-- Image slot (replace src later) -->
        <figure class="img-slot">
          <!-- 你可以把图片换成实际的 -->
          <img src="/images/mold/mold-hero.jpg" alt="Technician performing mold remediation" loading="eager"/>
        </figure>
      </div>
    </section>

    <!-- HOW WE RESTORE -->
    <section class="section section-steps" id="how-we-restore">
      <div class="container">
        <h2>How We Handle Mold Removal &amp; Remediation</h2>

        <div class="steps-grid">
          <article class="card step">
            <div class="step-num">1</div>
            <h3>Inspection &amp; Moisture Assessment</h3>
            <p>We identify visible mold, hidden growth, and moisture sources using meters and thermal imaging.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step1.jpg" alt="Technician inspecting mold on walls"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">2</div>
            <h3>Containment &amp; Protection</h3>
            <p>We set up plastic containment, apply negative air pressure, and protect clean areas from cross-contamination.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step2.jpg" alt="Containment barriers during mold remediation"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">3</div>
            <h3>Removal of Affected Materials</h3>
            <p>Non-salvageable drywall, insulation, and porous materials are safely removed and bagged for disposal.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step3.jpg" alt="Removing mold-damaged drywall and insulation"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">4</div>
            <h3>HEPA Vacuuming &amp; Cleaning</h3>
            <p>We HEPA vacuum, scrub, and detail-clean remaining surfaces with antimicrobial solutions.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step4.jpg" alt="HEPA vacuuming mold-contaminated surfaces"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">5</div>
            <h3>Drying &amp; Dehumidification</h3>
            <p>Drying equipment targets underlying moisture so mold doesn’t return after repairs are complete.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step5.jpg" alt="Dehumidifiers drying structure after mold removal"/>
            </figure>
          </article>

          <article class="card step">
            <div class="step-num">6</div>
            <h3>Clearance &amp; Rebuild</h3>
            <p>We coordinate testing if needed, then rebuild walls, paint, and finishes to restore your space.</p>
            <figure class="img-slot small">
              <img src="/images/mold/step6.jpg" alt="Finished room after mold remediation and rebuild"/>
            </figure>
          </article>
        </div>

        <div class="cta-row">
          <NuxtLink class="cta-btn" to="/contact.html">Schedule an Assessment</NuxtLink>
        </div>
      </div>
    </section>

    <!-- WHY IT MATTERS -->
    <section class="section why-matters" id="why-it-matters">
      <div class="container why-matters-wrapper">
    
        <!-- 左侧文字 -->
        <div class="why-matters-text">
          <h2>Why Mold Removal &amp; Remediation Matters</h2>
    
          <ul class="why-matters-list">
            <li class="why-matters-item">
              <h3>Protect Indoor Air Quality</h3>
              <p>Mold spores can become airborne and spread through your home. Proper remediation helps reduce exposure.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Prevent Hidden Spread</h3>
              <p>Unaddressed moisture and hidden mold behind walls or under flooring can continue to grow and cause damage.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Preserve Structural Materials</h3>
              <p>Long-term mold and moisture can deteriorate drywall, framing, and subfloors—early action reduces rebuild costs.</p>
            </li>
    
            <li class="why-matters-item">
              <h3>Support Insurance &amp; Compliance</h3>
              <p>Documentation of moisture, photos, and remediation steps supports insurance claims and disclosure needs.</p>
            </li>
          </ul>
        </div>
    
        <!-- 右侧媒体区：图片（默认） -->
        <div class="why-matters-media">
          <figure class="img-slot">
            <!-- 同样可以换成真实的除霉照片 -->
            <img src="/images/mold/mold-matters.jpg"
                 alt="Mold remediation in progress">
          </figure>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="section section-faq" id="faqs">
      <div class="container">
        <h2>FAQs About Mold Removal &amp; Remediation</h2>

        <div class="faq-list">
          <details class="faq">
            <summary>How do I know if I need professional mold remediation?</summary>
            <div class="answer">
              <p>If you see more than a small patch of mold, smell persistent musty odors, or have had recent water damage, a professional inspection is recommended.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Can I just bleach or paint over mold?</summary>
            <div class="answer">
              <p>Bleach and paint may hide stains but do not address the root cause or remove contamination inside materials. Proper removal and drying are essential.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Do I need to leave my home during mold remediation?</summary>
            <div class="answer">
              <p>It depends on the size and location of the affected area. We’ll discuss safety, containment, and comfort with you during the inspection.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Will you find and fix the moisture source?</summary>
            <div class="answer">
              <p>We help identify likely moisture sources and can coordinate with plumbers, roofers, or HVAC professionals as needed so the issue doesn’t return.</p>
            </div>
          </details>

          <details class="faq">
            <summary>Do you work with insurance for mold claims?</summary>
            <div class="answer">
              <p>Coverage varies by policy. We provide documentation, photos, and estimates to help you and your adjuster understand the scope and costs.</p>
            </div>
          </details>
        </div>
      </div>
    </section>

    <!-- BOTTOM CTA -->
    <section class="section section-cta">
      <div class="container cta-slab">
        <h2>Concerned About Mold?</h2>
        <p>Call us for a professional mold inspection and remediation plan.</p>
        <a class="cta-btn" href="tel:+17148829008">(714) 882-9008</a>
      </div>
    </section>
  </main>

  <!-- Footer (same structure as water-damage.html) -->
  <SiteFooter />

  

  

</template>
