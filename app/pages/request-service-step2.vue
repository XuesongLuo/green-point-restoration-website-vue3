<script setup lang="ts">
definePageMeta({"path":"/request-service-step2.html"})
useLegacyPage({"title":"Request Service | Green Point Restoration","styles":["homepage","service-details","request-service"],"bodyClass":"page-request-service"})
const { submitStep2, sending, sendError } = useRequestService()
</script>

<template>

  <!-- ===== Header：与 contact 一致 ===== -->
  <SiteHeader />

  <!-- ===== Main：Request Service Step 2 – Service Details ===== -->
  <main class="request-main">
    <section class="request-shell">
      <div class="rs-container">
        <header class="rs-header">
          
          <!-- 步骤条：第 1 步已完成，第 2 步当前，第 3 步待完成 -->
          <div class="rs-stepper" aria-label="Request progress">
            <div class="rs-step rs-step--done">
              <div class="rs-step-icon">1</div>
            </div>
            <div class="rs-step rs-step--active">
              <div class="rs-step-icon">2</div>
            </div>
            <div class="rs-step">
              <div class="rs-step-icon">3</div>
            </div>
            <div class="rs-step-line"></div>
          </div>

          <p class="rs-lead">
            Thank you! We’ll be reaching out soon to finalize your details. In the meantime,
            to help assist you better, please tell us more about your request.
          </p>

          <h1 class="rs-title">Service Details</h1>
        </header>

        <div class="rs-card">
          <form id="rs-step2-form" @submit.prevent="submitStep2" class="rs-form rs-form-step2" data-step="2" novalidate>
            <!-- Request Services: Residential / Commercial -->
            <div class="rs-row">
              <fieldset class="rs-field rs-full rs-radio-group">
                <legend>
                  Request Services <span class="star">*</span>
                </legend>

                <label class="rs-radio-option">
                  <input type="radio" name="service_scope" value="residential" checked />
                  <span>Residential</span>
                </label>

                <label class="rs-radio-option">
                  <input type="radio" name="service_scope" value="commercial" />
                  <span>Commercial</span>
                </label>
              </fieldset>
            </div>

            <!-- Select Service -->
            <div class="rs-row">
              <div class="rs-field rs-full rs-select-with-icon">
                <label for="service-type">
                  Select Service <span class="star">*</span>
                </label>
                <div class="rs-select-wrap">
                  <select id="service-type" name="service_type" required>
                    <option value="">Select</option>
                    <option value="water">Water Damage Restoration</option>
                    <option value="fire">Fire &amp; Smoke Damage</option>
                    <option value="mold">Mold Removal &amp; Remediation</option>
                    <option value="rebuild">Rebuild / Reconstruction</option>
                    <option value="other">Other Service</option>
                  </select>

                  <!-- 右侧小放大镜图标，仅装饰 -->
                  <button class="rs-select-icon" type="button" aria-hidden="true" tabindex="-1">
                    🔍
                  </button>
                </div>
              </div>
            </div>

            <!-- How did you hear about us -->
            <div class="rs-row">
              <div class="rs-field rs-full rs-select-with-icon">
                <label for="referral">How did you hear about us?</label>
                <div class="rs-select-wrap">
                  <select id="referral" name="referral_source">
                    <option value="">Select a referral method</option>
                    <option value="google">Google / Online Search</option>
                    <option value="yelp">Yelp</option>
                    <option value="insurance">Insurance Company</option>
                    <option value="friend">Friend / Family</option>
                    <option value="mail">Direct Mail / Flyer</option>
                    <option value="other">Other</option>
                  </select>

                  <button class="rs-select-icon" type="button" aria-hidden="true" tabindex="-1">
                    🔍
                  </button>
                </div>
              </div>
            </div>

            <!-- 按钮行 -->
            <div class="rs-row rs-actions">
              <button :disabled="sending" type="submit" class="cta-btn rs-primary-btn">
                Send
              </button>
              <NuxtLink to="/request-service.html" class="rs-back-link">Back</NuxtLink>
            </div>
          <p v-if="sendError" role="alert">{{ sendError }}</p>
          </form>
        </div>
      </div>
    </section>
  </main>
  

  <!-- ===== Footer：复用现有结构 ===== -->
  <SiteFooter />

  
  

</template>
