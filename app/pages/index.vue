<script setup lang="ts">
definePageMeta({"alias":["/homepage.html"]})
useLegacyPage({"title":"Green Point Restoration","styles":["homepage","alignment-fixes"],"bodyClass":"page-home","canonical":"/"})
useReviews()
</script>

<template>

    <!-- Header -->
    <SiteHeader />
      

    <!-- Hero Section -->
    <section class="hero">
        <div class="container hero-content">
            <h1>Restoring Your Property, Restoring Your Life</h1>
            <p>Water, Fire, Mold, and Storm Damage Restoration Services</p>
            <div class="hero-contact-actions" style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; align-items: center;">
                <a href="tel:+17148829008" class="cta-btn">Call for Help</a>
                <a href="mailto:greenpointrestore@gmail.com" class="cta-btn">Email for Help</a>
                <NuxtLink to="/request-service.html" class="cta-btn">Request Services</NuxtLink>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section class="services" id="services">
        <div class="services-header container">
            <h2 class="services-title">Professional Restoration Services</h2>
            <p class="services-subtitle">From water damage restoration, fire damage restoration, mold removal, to specialty cleaning services, we have the expertise property owners can trust for complete restoration and cleaning after a disaster or emergency.</p>
        </div>

        <div class="services-grid container">
            <!-- Water Damage -->
            <NuxtLink class="service-card" to="/water-damage.html" aria-label="Water Damage Restoration">
                <div class="service-media">
                    <img src="/images/home/water.jpg" alt="Water Damage Restoration" loading="lazy">
                    <!--span class="service-chip">Water</span-->
                </div>
                <div class="service-overlay">
                    <h3 class="service-name">Water Damage Restoration</h3>
                    <p class="service-desc">Extraction, structural drying, dehumidification, antimicrobial treatment.</p>
                    <span class="service-link">Learn More →</span>
                </div>
            </NuxtLink>
            <!-- Fire & Smoke -->
            <NuxtLink class="service-card" to="/fire-damage.html" aria-label="Fire & Smoke Damage Restoration">
                <div class="service-media">
                    <img src="/images/home/fire.jpg" alt="Fire & Smoke Damage Restoration" loading="lazy">
                    <!--span class="service-chip">Fire</span-->
                </div>
                <div class="service-overlay">
                    <h3 class="service-name">Fire & Smoke Damage Restoration</h3>
                    <p class="service-desc">Soot & odor removal, contents cleaning, surface & structural repairs.</p>
                    <span class="service-link">Learn More →</span>
                </div>
            </NuxtLink>
        
            <!-- Mold Removal -->
            <NuxtLink class="service-card" to="/mold-removal.html" aria-label="Mold Removal & Remediation">
                <div class="service-media">
                    <img src="/images/home/mold.jpg" alt="Mold Removal & Remediation" loading="lazy">
                    <!--span class="service-chip">Mold</span-->
                </div>
                <div class="service-overlay">
                    <h3 class="service-name">Mold Removal and Remediation</h3>
                    <p class="service-desc">Containment, HEPA filtration, removal, cleaning, and clearance testing.</p>
                    <span class="service-link">Learn More →</span>
                </div>
            </NuxtLink>
        
            <!-- Full Restoration / Rebuild -->
            <NuxtLink class="service-card" to="/full-restoration.html" aria-label="Full Restoration & Rebuild">
                <div class="service-media">
                    <img src="/images/home/rebuild.jpg" alt="Full Restoration & Rebuild" loading="lazy">
                    <!--span class="service-chip">Restore</span-->
                </div>
                <div class="service-overlay">
                    <h3 class="service-name">Full Restoration</h3>
                    <p class="service-desc">From plans & permits to finishes — one team, start to finish.</p>
                    <span class="service-link">Learn More →</span>
                </div>
            </NuxtLink>
        </div>
    </section>


    <!-- Why Choose Us Section -->
    <section class="why" id="why">
        <div class="why-content container">
            <!-- 左侧文字 -->
            <div class="why-text">
                <div class="why-header">
                    <h2 class="why-title">Why Choose Us？</h2>
                    <p class="why-subtitle">Certified, fast, and insurance-friendly restoration you can trust.</p>
                </div>
            
                <!-- 用列表替换原来的 .why-grid -->
                <ul class="why-list">
                    <li class="why-item">
                    <span class="why-bullet">⏱️</span>
                    <div class="why-copy">
                        <h3>24/7 Emergency Response</h3>
                        <p>We answer in minutes and mobilize quickly to limit damage.</p>
                    </div>
                    </li>
                
                    <li class="why-item">
                    <span class="why-bullet">🧾</span>
                    <div class="why-copy">
                        <h3>Insurance Assistance</h3>
                        <p>Direct insurance billing and documentation to speed approvals.</p>
                    </div>
                    </li>
                
                    <li class="why-item">
                    <span class="why-bullet">🎓</span>
                    <div class="why-copy">
                        <h3>Certified Technicians</h3>
                        <p>IICRC-trained crews follow industry standards on every job.</p>
                    </div>
                    </li>
                
                    <li class="why-item">
                    <span class="why-bullet">🔍</span>
                    <div class="why-copy">
                        <h3>Transparent Process</h3>
                        <p>Clear scope, updates, and photos from mitigation to rebuild.</p>
                    </div>
                    </li>
                
                    <li class="why-item">
                    <span class="why-bullet">🏗️</span>
                    <div class="why-copy">
                        <h3>Full-Service Rebuild</h3>
                        <p>From dry-out and cleaning to permits and finish work.</p>
                    </div>
                    </li>
                
                    <li class="why-item">
                    <span class="why-bullet">✅</span>
                    <div class="why-copy">
                        <h3>Satisfaction Guaranteed</h3>
                        <p>We stand behind our workmanship and your peace of mind.</p>
                    </div>
                    </li>
                </ul>
            </div>

            <!-- 右侧图片 -->
            <div class="why-image">
                <img src="/images/home/why-choose-us.jpg" alt="Technicians providing restoration service">
            </div>
        </div>
    </section>

    <!-- Customer Reviews Section -->
    <section class="reviews" id="reviews">
        <div class="container reviews-inner">
            <header class="reviews-header">
                <div>
                    <h2 class="reviews-title">Customer Reviews</h2>
                    <p class="reviews-subtitle">
                        Homeowners and adjusters trust us for fast response, clear communication, and quality workmanship.
                    </p>
                </div>
                <NuxtLink to="/customer-testimonials.html" class="reviews-link">View All Reviews →</NuxtLink>
            </header>

            <div class="reviews-grid">
                <!-- Review 1 -->
                <article class="review-card">
                    <div class="review-icon" aria-hidden="true">“</div>
                    <p class="review-text">
                        A burst pipe flooded our living room late at night. 
                        Green Point Restoration arrived incredibly fast and immediately began water extraction and structural drying. 
                        Their crew was reassuring, professional, and helped us understand every step. 
                        Truly grateful for their quick response.
                    </p>
                
                    <!-- 新增：展开/收起按钮 -->
                    <button class="review-toggle" type="button">
                        Read more
                    </button>
                
                    <div class="review-meta">
                        <span class="review-name">Emily S.</span>
                        <span class="review-stars" aria-label="5 star review">★★★★★</span>
                    </div>
                </article>

                <!-- Review 2 -->
                <article class="review-card">
                    <div class="review-icon" aria-hidden="true">“</div>
                    <p class="review-text">
                        We had mold growing behind our bathroom wall from a slow leak we didn’t even notice. 
                        The Green Point team contained the area, removed all affected material, and arranged post-remediation testing. 
                        The air quality results came back perfect. Highly trustworthy!
                    </p>
                
                    <!-- 新增：展开/收起按钮 -->
                    <button class="review-toggle" type="button">
                        Read more
                    </button>
                
                    <div class="review-meta">
                        <span class="review-name">James R.</span>
                        <span class="review-stars" aria-label="5 star review">★★★★★</span>
                    </div>
                </article>

                <!-- Review 3 -->
                <article class="review-card">
                    <div class="review-icon" aria-hidden="true">“</div>
                    <p class="review-text">
                        My hallway flooded after a supply line burst, and honestly dealing with insurance was more stressful than the water damage itself. Green Point showed up the same evening, took thorough photos, moisture readings, and put together a clean, professional report that my adjuster finally accepted after a lot of back-and-forth.
                        What really impressed me was how they handled communication with the insurance company — they knew exactly what documentation was needed and kept me updated the whole time. Once everything got approved, the crew handled the dry-out and cleanup quickly, kept the area tidy, and explained every step in a way that actually made sense.
                        Super grateful for how patient and organized they were.
                    </p>
                
                    <!-- 新增：展开/收起按钮 -->
                    <button class="review-toggle" type="button">
                        Read more
                    </button>
                
                    <div class="review-meta">
                        <span class="review-name">Laura & Anthony</span>
                        <span class="review-stars" aria-label="5 star review">★★★★★</span>
                    </div>
                </article>
            </div>

            <!-- 可选：品牌承诺条（模仿 Neighborly Promise） -->
            <!--div class="reviews-promise">
                <strong>Our Promise:</strong>
                We stand behind our work with clear communication, clean job sites, and restoration done right.
            </div-->
        </div>
    </section>


    <!-- Footer -->
    <SiteFooter />

    
    

</template>
