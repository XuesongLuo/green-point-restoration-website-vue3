<script setup lang="ts">
definePageMeta({"path":"/fire-damage.html"})
useLegacyPage({"title":"Smoke & Fire Damage Restoration | Green Point","styles":["homepage","service-details"]})
const { closeOtherFaqs } = useFaqs()
</script>

<template>

    <SiteHeader />

    <main class="page" @click="closeOtherFaqs">
        <!-- 面包屑导航 -->
        <div class="container">
            <nav class="page-breadcrumbs" aria-label="Breadcrumb">
                <div class="breadcrumbs-inner">
                    <NuxtLink to="/homepage.html">Home</NuxtLink>
                    <span class="crumb-separator">›</span>
                    <span class="current">Fire Damage Restoration</span>
                </div>
            </nav>
        </div>

        <!-- HERO / INTRO -->
        <section class="hero">
            <div class="container">
                <div class="hero-copy">
                    <h1>Smoke &amp; Fire Damage Restoration</h1>
                    <p class="lead">
                        Emergency board-up, soot and odor removal, and full rebuild—handled by certified technicians from first response to final walkthrough.
                    </p>
                    <NuxtLink class="cta-btn" to="/request-service.html">Request Emergency Help</NuxtLink>
                </div>

                <!-- Image slot (replace src later) -->
                <figure class="img-slot">
                    <img src="/images/fire/fire-hero.png" alt="Technicians performing smoke and fire cleanup" loading="eager"/>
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
                    <h3>Inspection &amp; Safety Assessment</h3>
                    <p>We evaluate structural safety, utilities, and affected areas, then document conditions for your insurer.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step1.jpg" alt="Inspector checking post-fire damage"/>
                    </figure>
                </article>

                <article class="card step">
                    <div class="step-num">2</div>
                    <h3>Board-Up &amp; Tarping</h3>
                    <p>Openings are secured to protect against weather and entry; ventilation is set up to reduce lingering smoke.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step2.jpg" alt="Board-up and roof tarping after fire"/>
                    </figure>
                </article>

                <article class="card step">
                    <div class="step-num">3</div>
                    <h3>Soot Removal &amp; Surface Cleaning</h3>
                    <p>We use dry/wet cleaning, HEPA vacuuming, and specialized sponges to lift acidic soot from surfaces.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step3.jpg" alt="Cleaning soot from walls and ceilings"/>
                    </figure>
                </article>

                <article class="card step">
                    <div class="step-num">4</div>
                    <h3>Smoke Odor Neutralization</h3>
                    <p>Thermal fogging, hydroxyl/ozone treatment, and odor-counteractants penetrate pores to eliminate smoke smells.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step4.jpg" alt="Odor neutralization equipment operating"/>
                    </figure>
                </article>

                <article class="card step">
                    <div class="step-num">5</div>
                    <h3>HVAC &amp; Duct Cleaning</h3>
                    <p>We inspect and clean air handlers and ductwork to prevent soot redistribution when systems are restarted.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step5.jpg" alt="Technician cleaning HVAC ducts"/>
                    </figure>
                </article>

                <article class="card step">
                    <div class="step-num">6</div>
                    <h3>Repairs &amp; Rebuild</h3>
                    <p>Structural repairs, drywall/paint, flooring, cabinets, and finishes bring interiors back to pre-loss condition.</p>
                    <figure class="img-slot small">
                    <img src="/images/fire/step6.jpg" alt="Interior rebuild after fire damage"/>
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
                    <img src="/images/fire/fire-matters.jpg"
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
                <h2>FAQs About Smoke &amp; Fire Damage Restoration</h2>

                <div class="faq-list">
                <details class="faq">
                    <summary>How soon should cleanup start after a fire?</summary>
                    <div class="answer">
                    <p>As soon as the site is safe. Early soot removal and ventilation reduce staining, corrosion, and persistent odors.</p>
                    </div>
                </details>

                <details class="faq">
                    <summary>Can you remove strong smoke smells completely?</summary>
                    <div class="answer">
                    <p>In most cases, yes. We combine source removal with thermal fogging and hydroxyl/ozone treatment for deep odor neutralization.</p>
                    </div>
                </details>

                <details class="faq">
                    <summary>Will you clean our HVAC system?</summary>
                    <div class="answer">
                    <p>Yes. We inspect and clean air handlers and ducts so soot isn’t pushed back into cleaned spaces.</p>
                    </div>
                </details>

                <details class="faq">
                    <summary>Do you handle board-up and reconstruction?</summary>
                    <div class="answer">
                    <p>We provide end-to-end service: emergency board-up/tarping, contents care, mitigation, and full repairs/rebuild.</p>
                    </div>
                </details>

                <details class="faq">
                    <summary>Do you work with insurance?</summary>
                    <div class="answer">
                    <p>Yes. We coordinate with your adjuster, share photos and logs, and help document recoverable and non-recoverable items.</p>
                    </div>
                </details>
                </div>
            </div>
        </section>

        <!-- BOTTOM CTA -->
        <section class="section section-cta">
            <div class="container cta-slab">
                <h2>Need Help Now?</h2>
                <p>Call us for 24/7 emergency board-up and smoke cleanup.</p>
                <a class="cta-btn" href="tel:+17148829008">(714) 882-9008</a>
            </div>
        </section>
    </main>

  <!-- Footer (same as your site) -->
    <!--footer>
        <div class="footer-info">
            <p>&copy; 2025 Your Company</p>
            <p>1234 Street Name, City, State, 12345</p>
        </div>
    </footer-->
    <SiteFooter />

    

    

</template>
