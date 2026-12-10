<script setup lang="ts">
import { boardUp } from '~/data/board-up'

definePageMeta({ path: '/board-up' })
useLegacyPage({
  title: '24/7 Emergency Board-Up Services | Green Point Restoration',
  styles: ['homepage', 'board-up'],
  bodyClass: 'page-board-up',
  canonical: boardUp.canonical,
})
useHead({ meta: [{ name: 'description', content: '24/7 emergency door and window board-up and fire-damaged property protection. Call Green Point Restoration at (714) 882-9008.' }] })

const { data: availability } = await useFetch('/api/board-up/availability', { default: () => ({ available: false }) })
const form = reactive({ name: '', address: '', phone: '', situation: '', website: '' })
const pending = ref(false)
const sent = ref(false)
const errorMessage = ref('')
const onlineAvailable = computed(() => availability.value?.available === true)

async function submitRequest() {
  if (!onlineAvailable.value || pending.value || sent.value) return
  pending.value = true
  errorMessage.value = ''
  try {
    await $fetch('/api/board-up', { method: 'POST', body: { ...form } })
    sent.value = true
    Object.assign(form, { name: '', address: '', phone: '', situation: '', website: '' })
  } catch {
    errorMessage.value = `Your request could not be sent. Please try again or call ${boardUp.phone}.`
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="board-up-page">
    <header class="bu-header">
      <div class="bu-container bu-header-inner">
        <NuxtLink to="/" class="bu-brand" aria-label="Green Point Restoration home">
          <img src="/images/GP-Logo1.png" alt="Green Point Restoration" width="230" height="92">
        </NuxtLink>
        <a :href="boardUp.telephone" class="bu-header-phone">{{ boardUp.phone }}</a>
      </div>
    </header>

    <main>
      <section class="bu-hero" aria-labelledby="bu-title">
        <div class="bu-container bu-hero-grid">
          <div class="bu-hero-copy">
            <p class="bu-eyebrow"><span aria-hidden="true"></span> AVAILABLE 24 HOURS A DAY · 7 DAYS A WEEK</p>
            <h1 id="bu-title">24/7 Emergency<br>Board-Up Services</h1>
            <p class="bu-lead">Protect exposed doors, windows, and property after a fire or other emergency.</p>
            <a :href="boardUp.telephone" class="bu-call"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.6a1 1 0 0 1-.2 1z" fill="currentColor"/></svg><span>CALL NOW: {{ boardUp.phone }}</span></a>
            <a href="#request-service" class="bu-request-link">Request Service <span aria-hidden="true">↗</span></a>
          </div>
          <aside class="bu-emergency-card" aria-label="Emergency contact">
            <div class="bu-shield" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M32 5 53 14v18c0 13-9 22-21 27C20 54 11 45 11 32V14Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="m22 31 7 7 14-16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
            <p class="bu-emergency-title">Need help right now?</p>
            <p>For immediate board-up assistance, call us directly.</p>
            <a :href="boardUp.telephone">{{ boardUp.phone }}</a>
            <span class="bu-emergency-caption">24/7 Emergency Services</span>
          </aside>
        </div>
      </section>

      <section id="our-services" class="bu-section" aria-labelledby="bu-services-title">
        <div class="bu-container">
          <p class="bu-section-label">PROPERTY PROTECTION</p>
          <h2 id="bu-services-title">Our Services</h2>
          <div class="bu-services-grid">
            <article v-for="service in boardUp.services" :key="service.number" class="bu-service-card">
              <span class="bu-service-number" aria-hidden="true">{{ service.number }}</span>
              <h3>{{ service.title }}</h3>
              <p>{{ service.description }}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="pricing" class="bu-section bu-pricing-section" aria-labelledby="bu-pricing-title">
        <div class="bu-container bu-pricing-grid">
          <div><p class="bu-section-label">SERVICE RATES</p><h2 id="bu-pricing-title">Pricing</h2></div>
          <div class="bu-pricing-content">
            <div v-if="boardUp.pricing.length" class="bu-price-list">
              <article v-for="item in boardUp.pricing" :key="item.service" class="bu-price-item">
                <h3>{{ item.service }}</h3><p class="bu-price">{{ item.price }} <span>{{ item.unit }}</span></p><p v-if="item.conditions">{{ item.conditions }}</p>
              </article>
            </div>
            <template v-else><p class="bu-pricing-intro">Please call to confirm current pricing for your property.</p><a :href="boardUp.telephone" class="bu-pricing-phone">{{ boardUp.phone }} <span aria-hidden="true">↗</span></a></template>
          </div>
        </div>
      </section>

      <section id="request-service" class="bu-section" aria-labelledby="bu-request-title">
        <div class="bu-container bu-request-grid">
          <div class="bu-request-copy"><p class="bu-section-label">GET IN TOUCH</p><h2 id="bu-request-title">Request Service</h2><p>Tell us where you need assistance and what happened.</p><p class="bu-immediate-note">Need immediate help?<br><a :href="boardUp.telephone">Call {{ boardUp.phone }}</a></p></div>
          <div class="bu-form-card">
            <div v-if="sent" class="bu-form-success" role="status"><h3>Your request has been sent.</h3><p>For immediate assistance, please call <a :href="boardUp.telephone">{{ boardUp.phone }}</a>.</p></div>
            <form v-else class="bu-form" action="/api/board-up" method="post" @submit.prevent="submitRequest">
              <p v-if="!onlineAvailable" id="bu-form-unavailable" class="bu-form-notice" role="status">Online requests are currently unavailable. Please <a :href="boardUp.telephone">call {{ boardUp.phone }}</a> for service.</p>
              <fieldset :disabled="!onlineAvailable || pending" :aria-describedby="!onlineAvailable ? 'bu-form-unavailable' : undefined">
                <legend class="visually-hidden">Board-up service request</legend>
                <div class="bu-field"><label for="bu-name">Full name <span aria-hidden="true">*</span></label><input id="bu-name" v-model="form.name" name="name" autocomplete="name" required maxlength="120"></div>
                <div class="bu-field"><label for="bu-address">Property address <span aria-hidden="true">*</span></label><input id="bu-address" v-model="form.address" name="address" autocomplete="street-address" required maxlength="300"></div>
                <div class="bu-field"><label for="bu-phone">Phone number <span aria-hidden="true">*</span></label><input id="bu-phone" v-model="form.phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="40"></div>
                <div class="bu-field"><label for="bu-situation">What happened at the property? <span aria-hidden="true">*</span></label><textarea id="bu-situation" v-model="form.situation" name="situation" rows="5" required maxlength="3000" placeholder="Describe the damage and the doors, windows, or openings that need protection."></textarea></div>
                <div class="bu-honeypot" aria-hidden="true"><label for="bu-website">Website</label><input id="bu-website" v-model="form.website" name="website" tabindex="-1" autocomplete="off"></div>
                <p class="bu-form-consent">By submitting, you ask Green Point Restoration to contact you about this service request.</p>
                <button type="submit" class="bu-submit">{{ pending ? 'Sending…' : onlineAvailable ? 'Send Service Request' : 'Online Requests Unavailable' }}</button>
              </fieldset>
              <p v-if="errorMessage" class="bu-form-error" role="alert">{{ errorMessage }}</p>
            </form>
          </div>
        </div>
      </section>
    </main>

    <footer class="bu-footer"><div class="bu-container bu-footer-inner"><NuxtLink to="/">Green Point Restoration</NuxtLink><a :href="boardUp.telephone">{{ boardUp.phone }}</a></div></footer>
    <a :href="boardUp.telephone" class="bu-mobile-call">CALL NOW: {{ boardUp.phone }}</a>
  </div>
</template>
