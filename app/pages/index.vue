<script setup lang="ts">
definePageMeta({ alias: ["/homepage.html"] });
useHead({
  title: "Green Point Restoration Master | Water, Fire & Mold Restoration",
  htmlAttrs: { lang: "en" },
  bodyAttrs: { class: "page-home-redesign" },
  link: [{ rel: "canonical", href: "/" }],
});
useSeoMeta({
  description:
    "Local water, fire and mold restoration, emergency board-up and reconstruction in Orange County and Greater Los Angeles. Call Green Point at (714) 882-9008.",
});

const mobileMenu = ref<HTMLDetailsElement | null>(null);
function closeMobileMenu(event: MouseEvent) {
  if (
    event.target instanceof Element &&
    event.target.closest("a") &&
    mobileMenu.value
  )
    mobileMenu.value.open = false;
}
const sending = ref(false);
const status = ref("");
const sent = ref(false);

async function sendCallback(event: SubmitEvent) {
  if (sending.value) return;
  const form = event.currentTarget as HTMLFormElement;
  const fields = Object.fromEntries(new FormData(form)) as Record<
    string,
    string
  >;
  const phone = fields.phone?.trim() || "";
  const email = fields.email?.trim() || "";
  sent.value = false;
  if (!phone && !email) {
    status.value = "Please provide a phone number or email address.";
    return;
  }
  if (
    phone &&
    (!/^[\d\s()+.\-]+$/.test(phone) ||
      phone.replace(/\D/g, "").length < 7 ||
      phone.replace(/\D/g, "").length > 15)
  ) {
    status.value = "Please enter a valid phone number.";
    return;
  }
  sending.value = true;
  status.value = "";
  try {
    const result = await $fetch<{ ok: boolean }>("/api/site-request", {
      method: "POST",
      body: { ...fields, kind: "callback" },
    });
    if (!result.ok) throw new Error("Request not accepted");
    recordOpenAiLead();
    form.reset();
    sent.value = true;
    status.value =
      "Your callback request was sent. For urgent help, call (714) 882-9008.";
  } catch {
    status.value =
      "Your request could not be sent. Please try again or call (714) 882-9008.";
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <div class="gp-redesign">
    <header class="site-header">
      <div class="wrap nav">
        <a
          class="brand"
          href="/"
          aria-label="Green Point Restoration Master homepage"
          ><img src="/images/GP-Logo1.png" alt="Green Point Restoration Master"
        /></a>
        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#services">Services</a><a href="#process">Our process</a
          ><NuxtLink to="/about.html">About</NuxtLink
          ><a href="#areas">Service areas</a
          ><a href="#quick-request">Contact</a>
        </nav>
        <a class="call-header" href="tel:+17148829008"
          ><svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path
              d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1Z"
            /></svg
          ><span><small>EMERGENCY SERVICE</small>(714) 882-9008</span></a
        >
      </div>
      <details class="mobile-nav" ref="mobileMenu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation" @click="closeMobileMenu">
          <a href="#services">Services</a><a href="#process">Our process</a
          ><a href="#areas">Service areas</a
          ><NuxtLink to="/about.html">About us</NuxtLink
          ><NuxtLink to="/contact.html">Contact us</NuxtLink
          ><NuxtLink to="/board-up">Emergency Board-Up</NuxtLink>
        </nav>
      </details>
    </header>
    <main id="top">
      <section class="hero">
        <div class="wrap hero-layout">
          <div>
            <p class="eyebrow">
              <span class="signal"></span> Brea, CA · Orange County & Greater
              Los Angeles
            </p>
            <h1>Water, fire or mold damage?<span>Get help now.</span></h1>
            <p class="hero-copy">
              Call Green Point for emergency water mitigation, fire &amp; smoke
              cleanup, mold remediation, board-up and full reconstruction.
            </p>
            <div class="hero-actions">
              <a href="tel:+17148829008" class="btn"
                ><svg
                  class="icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path
                    d="M4 3h4l2 5-3 2c2 4 3 5 7 7l2-3 5 2v4c-10 2-20-8-17-17Z"
                  /></svg
                >Call (714) 882-9008</a
              ><a href="#quick-request" class="btn btn-outline"
                >Request a Callback</a
              ><a class="email-link" href="mailto:greenpointrestore@gmail.com"
                >Email us</a
              >
            </div>
            <div class="small-proof">
              <span>24/7 emergency service</span><span>Licensed contractor</span
              ><span>Mitigation to rebuild</span>
            </div>
          </div>
          <div class="quick-form" id="quick-request">
            <h2>Request a Callback</h2>
            <p>
              Tell us what happened. For an active emergency, call us directly.
            </p>
            <form
              id="lead-form"
              method="post"
              action="/api/site-request"
              @submit.prevent="sendCallback"
            >
              <div class="form-grid">
                <div class="field">
                  <label for="name"
                    >Name <span aria-hidden="true">*</span></label
                  ><input
                    id="name"
                    name="name"
                    maxlength="120"
                    autocomplete="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div class="field">
                  <label for="zip"
                    >Property ZIP <span aria-hidden="true">*</span></label
                  ><input
                    id="zip"
                    name="zip"
                    autocomplete="postal-code"
                    inputmode="numeric"
                    pattern="[0-9]{5}"
                    maxlength="5"
                    placeholder="ZIP code"
                    required
                  />
                </div>
                <div class="field">
                  <label for="phone">Phone</label
                  ><input
                    id="phone"
                    name="phone"
                    maxlength="40"
                    autocomplete="tel"
                    type="tel"
                    placeholder="(714) 555-0100"
                  />
                </div>
                <div class="field">
                  <label for="email">Email</label
                  ><input
                    id="email"
                    name="email"
                    maxlength="254"
                    autocomplete="email"
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
                <div class="field full">
                  <label for="service"
                    >Type of damage <span aria-hidden="true">*</span></label
                  ><select id="service" name="service" required>
                    <option value="">Select a service</option>
                    <option>Water damage / flooding</option>
                    <option>Fire &amp; smoke damage</option>
                    <option>Mold remediation</option>
                    <option>Emergency board-up</option>
                    <option>Reconstruction / rebuild</option>
                    <option>Other / not sure</option>
                  </select>
                </div>
                <div class="field full">
                  <label for="details">Brief details (optional)</label
                  ><textarea
                    id="details"
                    name="details"
                    maxlength="3000"
                    rows="2"
                    placeholder="What happened?"
                  ></textarea>
                </div>
              </div>
              <div class="gp-honeypot" aria-hidden="true">
                <label
                  >Website<input
                    name="website"
                    tabindex="-1"
                    autocomplete="off"
                /></label>
              </div>
              <button class="btn" type="submit" :disabled="sending">
                {{ sending ? "Sending…" : "Request My Callback" }}
              </button>
              <p class="form-note">
                Provide either phone or email. No full street address required
                here.
              </p>
              <div
                v-if="status"
                class="form-status show"
                :class="{ error: !sent }"
                id="form-status"
                role="status"
                aria-live="polite"
              >
                {{ status }}
              </div>
            </form>
          </div>
        </div>
      </section>

      <div class="trust-strip">
        <div class="wrap trust-grid">
          <div class="trust-item">
            <span class="trust-ico"
              ><svg
                class="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 6v6l4 2" /></svg></span
            ><span
              ><b>24/7 Emergency Service</b
              ><small>Call for immediate help</small></span
            >
          </div>
          <div class="trust-item">
            <span class="trust-ico"
              ><svg
                class="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                aria-hidden="true"
              >
                <path d="M12 2 3 6v7c0 5 5 8 9 9 4-1 9-4 9-9V6z" />
                <path d="m7 12 3 3 6-7" /></svg></span
            ><span
              ><b>Licensed &amp; IICRC-Trained</b
              ><small>Professional restoration crews</small></span
            >
          </div>
          <div class="trust-item">
            <span class="trust-ico"
              ><svg
                class="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.9"
                aria-hidden="true"
              >
                <rect x="5" y="4" width="14" height="17" rx="2" />
                <path d="M9 9h6m-6 4h6m-6 4h4" /></svg></span
            ><span
              ><b>Insurance Documentation</b
              ><small>Moisture readings, photos &amp; estimates</small></span
            >
          </div>
        </div>
      </div>
      <section class="section" id="services">
        <div class="wrap">
          <div class="section-head">
            <div>
              <p class="eyebrow">What we do</p>
              <h2>Find the right restoration service.</h2>
            </div>
            <p>
              From emergency mitigation to reconstruction, our local team helps
              you recover from property damage.
            </p>
          </div>
          <div class="service-grid">
            <article class="service-card">
              <img
                src="/images/home/water.jpg"
                alt="Water damage restoration equipment"
              />
              <div class="info">
                <h3>Water Damage</h3>
                <p>
                  Water extraction, structural drying and repair after burst
                  pipes, leaks and flooding.
                </p>
                <NuxtLink to="/water-damage.html"
                  >Explore water damage</NuxtLink
                >
              </div>
            </article>
            <article class="service-card">
              <img
                src="/images/home/fire.jpg"
                alt="Fire and smoke damaged property"
              />
              <div class="info">
                <h3>Fire &amp; Smoke</h3>
                <p>
                  Smoke and soot cleanup, contents protection, odor control and
                  emergency board-up.
                </p>
                <NuxtLink to="/fire-damage.html"
                  >Explore fire restoration</NuxtLink
                >
              </div>
            </article>
            <article class="service-card">
              <img
                src="/images/home/mold.jpg"
                alt="Mold remediation technician"
              />
              <div class="info">
                <h3>Mold Remediation</h3>
                <p>
                  Moisture assessment, containment and professional remediation
                  of affected areas.
                </p>
                <NuxtLink to="/mold-removal.html"
                  >Explore mold remediation</NuxtLink
                >
              </div>
            </article>
            <article class="service-card">
              <img
                src="/images/home/rebuild.jpg"
                alt="Residential restoration and rebuilding"
              />
              <div class="info">
                <h3>Reconstruction</h3>
                <p>
                  Repair and rebuild damaged interiors after mitigation, with a
                  clear scope and estimate.
                </p>
                <NuxtLink to="/full-restoration.html"
                  >Explore reconstruction</NuxtLink
                >
              </div>
            </article>
          </div>
          <p class="service-more">
            <NuxtLink to="/board-up">Emergency Board-Up →</NuxtLink> ·
            <NuxtLink to="/customer-testimonials.html"
              >Customer Testimonials →</NuxtLink
            >
          </p>
        </div>
      </section>

      <section class="process" id="process">
        <div class="wrap process-layout">
          <div class="process-image">
            <img
              src="/images/home/why-choose-us.jpg"
              alt="Restoration service team"
            />
          </div>
          <div>
            <p class="eyebrow">From first call to final repair</p>
            <h2>One team through the restoration process.</h2>
            <p>
              We help homeowners and property managers understand the damage and
              the next step, with documentation to support their insurance
              process.
            </p>
            <div class="steps">
              <div class="step">
                <div class="num">1</div>
                <div>
                  <b>Call &amp; assess</b>
                  <p>Explain the situation and arrange an assessment.</p>
                </div>
              </div>
              <div class="step">
                <div class="num">2</div>
                <div>
                  <b>Mitigate &amp; document</b>
                  <p>
                    Control damage, document affected areas and share the scope
                    of work.
                  </p>
                </div>
              </div>
              <div class="step">
                <div class="num">3</div>
                <div>
                  <b>Restore &amp; rebuild</b>
                  <p>
                    Plan and complete authorized repairs with clear
                    communication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="service-area" id="areas">
        <div class="wrap area-layout">
          <div>
            <p class="eyebrow" style="color: var(--red)">
              Local team, local service
            </p>
            <h2>Based in Brea. Serving Southern California.</h2>
            <p>
              Serving residential, commercial and multifamily properties
              throughout Orange County and Greater Los Angeles. Call to confirm
              availability for your property.
            </p>
            <div class="area-tags">
              <span>Brea</span><span>Fullerton</span><span>Irvine</span
              ><span>Yorba Linda</span><span>Arcadia</span><span>Pasadena</span
              ><span>San Gabriel Valley</span><span>Chino Hills</span>
            </div>
          </div>
          <aside class="b2b">
            <h3>Property managers &amp; referral partners</h3>
            <p>
              Need a local restoration contractor for building emergencies,
              tenant damage or vendor onboarding? Let's discuss your service
              needs.
            </p>
            <NuxtLink class="btn" to="/contact.html">Contact Our Team</NuxtLink>
          </aside>
        </div>
      </section>

      <section class="bottom-cta">
        <div class="wrap bottom-layout">
          <div>
            <h2>Need restoration help today?</h2>
            <p>Speak with Green Point about the damage and the next step.</p>
          </div>
          <a class="btn" href="tel:+17148829008">Call (714) 882-9008</a>
        </div>
      </section>
    </main>
    <footer class="footer">
      <div class="wrap">
        <div class="footer-layout">
          <div>
            <b>Green Point Restoration Master</b>
            <address>460 W Lambert Rd, Unit H<br />Brea, CA 92821</address>
          </div>
          <div>
            <b>Emergency Service</b><a href="tel:+17148829008">(714) 882-9008</a
            ><br /><NuxtLink to="/contact.html">Contact</NuxtLink>
          </div>
          <div>
            <b>Services</b><a href="#services">Water · Fire · Mold · Rebuild</a
            ><br /><NuxtLink to="/board-up">Emergency Board-Up</NuxtLink
            ><br /><NuxtLink to="/customer-testimonials.html"
              >Customer Testimonials</NuxtLink
            ><br /><NuxtLink to="/about.html">About Us</NuxtLink><br /><NuxtLink
              to="/request-service.html"
              >Full Service Request</NuxtLink
            >
          </div>
        </div>
        <p>
          © {{ new Date().getFullYear() }} Green Point Restoration Master. All
          rights reserved.
        </p>
      </div>
    </footer>
    <div class="mobile-bar">
      <a class="btn" href="tel:+17148829008">Call Now</a
      ><a class="btn secondary" href="#quick-request">Request Callback</a>
    </div>
  </div>
</template>

<style scoped>
.gp-redesign {
  --navy: #172b59;
  --navy2: #0c1934;
  --red: #bc2338;
  --red2: #a6182a;
  --ink: #16253f;
  --muted: #526176;
  --paper: #f4f7fa;
  --line: #d9e1eb;
  --shadow: 0 20px 60px #07152a24;
  --radius: 14px;
}
* {
  box-sizing: border-box;
}
:global(body.page-home-redesign) {
  margin: 0;
}
.gp-redesign {
  margin: 0;
  color: var(--ink);
  font-family: Arial, Helvetica, sans-serif;
  background: #fff;
  font-size: 16px;
  line-height: 1.6;
}
a {
  color: inherit;
  text-decoration: none;
}
button,
input,
select,
textarea {
  font: inherit;
}
button,
a,
input,
select,
textarea {
  outline-offset: 3px;
}
button:focus-visible,
a:focus-visible {
  outline: 3px solid #e3a945;
}
img {
  max-width: 100%;
  display: block;
}
.wrap {
  width: min(1200px, calc(100% - 64px));
  margin: 0 auto;
}
.preview {
  background: #e9eff6;
  color: #263b5c;
  font-size: 0.83rem;
  text-align: center;
  padding: 7px 16px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: #fff;
  border-bottom: 1px solid #e0e6ed;
}
.nav {
  display: flex;
  align-items: center;
  min-height: 86px;
  justify-content: space-between;
  gap: 24px;
}
.brand {
  width: 235px;
  flex-shrink: 0;
}
.brand img {
  width: 100%;
  height: 82px;
  object-fit: contain;
}
.nav-links {
  display: flex;
  gap: 26px;
  align-items: center;
  font-weight: 700;
  color: var(--navy);
  font-size: 0.96rem;
}
.nav-links a:hover {
  color: var(--red);
}
.call-header {
  display: flex;
  gap: 10px;
  align-items: center;
  background: var(--red);
  color: #fff;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 1.12rem;
  font-weight: 800;
  white-space: nowrap;
}
.call-header small {
  font-size: 0.69rem;
  display: block;
  letter-spacing: 0.06em;
  line-height: 1.1;
  font-weight: 700;
}
.call-header svg,
.icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
}
.hero {
  position: relative;
  isolation: isolate;
  background:
    linear-gradient(98deg, #101e3bec 5%, #152b53de 45%, #11234983 100%),
    url("/images/home/why-choose-us.jpg") 75% 44% / cover;
  color: #fff;
  padding: 66px 0 64px;
}
.hero-layout {
  display: grid;
  grid-template-columns: 1.21fr 0.79fr;
  gap: 58px;
  align-items: center;
}
.eyebrow {
  font-size: 0.86rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: inherit;
  margin: 0 0 14px;
}
.hero .eyebrow {
  color: #e9f0f7;
  display: flex;
  align-items: center;
  gap: 10px;
}
.signal {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #f7bd65;
  box-shadow: 0 0 0 4px #f7bd6524;
}
.hero h1 {
  font-size: clamp(2.65rem, 4.45vw, 4.2rem);
  line-height: 1.03;
  letter-spacing: -0.043em;
  margin: 0 0 24px;
  max-width: 680px;
}
.hero h1 span {
  display: block;
  color: #fff;
}
.hero-copy {
  font-size: 1.16rem;
  line-height: 1.65;
  color: #e2e8f0;
  max-width: 580px;
  margin: 0 0 26px;
}
.hero-actions {
  display: flex;
  gap: 14px;
  align-items: center;
  flex-wrap: wrap;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 15px 22px;
  min-height: 52px;
  border-radius: 8px;
  font-weight: 800;
  cursor: pointer;
  border: none;
  transition: background 0.18s;
  color: #fff;
  background: var(--red);
  font-size: 1.02rem;
}
.btn:hover,
.call-header:hover {
  background: var(--red2);
}
.btn-outline {
  background: transparent;
  border: 1px solid #cbdae8;
}
.btn-outline:hover {
  background: #ffffff15;
}
.small-proof {
  margin-top: 21px;
  color: #dae6f1;
  font-weight: 600;
  font-size: 0.91rem;
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.small-proof span::before {
  content: "✓";
  color: #b3dece;
  margin-right: 6px;
}
.quick-form {
  background: #fff;
  color: var(--ink);
  padding: 30px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  border: 1px solid #dbe4ec;
}
.quick-form h2 {
  font-size: 1.65rem;
  line-height: 1.2;
  margin: 0 0 6px;
  color: var(--navy);
  letter-spacing: -0.03em;
}
.quick-form > p {
  font-size: 0.94rem;
  margin: 0 0 18px;
  color: var(--muted);
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.field.full {
  grid-column: 1/-1;
}
.field label {
  font-weight: 700;
  font-size: 0.84rem;
  color: #34455f;
}
.field input,
.field select,
.field textarea {
  min-width: 0;
  width: 100%;
  padding: 11px 11px;
  border: 1px solid #c9d4e0;
  border-radius: 7px;
  background: #fff;
  color: var(--ink);
  font-size: 0.98rem;
}
.field textarea {
  min-height: 68px;
  resize: vertical;
}
.field input:focus,
.field select:focus,
.field textarea:focus {
  border-color: #2a5292;
  outline: 2px solid #dce8fa;
}
.quick-form .btn {
  width: 100%;
  margin-top: 16px;
}
.form-note {
  font-size: 0.78rem;
  color: #58687a;
  text-align: center;
  margin: 10px 0 0;
}
.form-status {
  display: none;
  margin: 12px 0 0;
  background: #eff6f2;
  border: 1px solid #b9d9c5;
  border-radius: 8px;
  padding: 10px 13px;
  color: #214b37;
  font-size: 0.9rem;
}
.form-status.show {
  display: block;
}
.form-status.error {
  background: #fff2f2;
  border-color: #e7b5bb;
  color: #8e1729;
}
.trust-strip {
  background: #f5f7fa;
  border-bottom: 1px solid #dce3ec;
}
.trust-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 23px 0;
}
.trust-item {
  display: flex;
  align-items: center;
  gap: 13px;
  justify-content: center;
}
.trust-item + .trust-item {
  border-left: 1px solid #d8e0e9;
}
.trust-ico {
  border-radius: 50%;
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  color: var(--navy);
  background: #e6edf6;
}
.trust-item b {
  font-size: 0.98rem;
  display: block;
  color: var(--navy);
}
.trust-item small {
  display: block;
  color: #5a6879;
  font-size: 0.83rem;
  line-height: 1.4;
}
.section {
  padding: 70px 0;
}
.section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 28px;
}
.section-head h2,
.process h2,
.service-area h2 {
  font-size: clamp(2rem, 3vw, 2.65rem);
  line-height: 1.14;
  letter-spacing: -0.04em;
  margin: 0;
  color: var(--navy);
}
.section-head p {
  margin: 0;
  color: var(--muted);
  max-width: 470px;
}
.section .eyebrow {
  color: var(--red);
  letter-spacing: 0.12em;
}
.service-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
}
.service-card {
  border: 1px solid #d6e1ea;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  display: flex;
  flex-direction: column;
  transition:
    box-shadow 0.2s,
    transform 0.2s;
}
.service-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 25px #10294c14;
}
.service-card img {
  width: 100%;
  height: 148px;
  object-fit: cover;
}
.service-card .info {
  padding: 19px 18px 21px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.service-card h3 {
  font-size: 1.13rem;
  margin: 0 0 7px;
  color: var(--navy);
  line-height: 1.25;
}
.service-card p {
  font-size: 0.91rem;
  color: var(--muted);
  margin: 0 0 14px;
  line-height: 1.55;
  flex: 1;
}
.service-card a {
  font-size: 0.88rem;
  font-weight: 800;
  color: #ad2636;
  display: inline-flex;
  text-decoration: underline;
  text-underline-offset: 4px;
}
.process {
  background: var(--paper);
  padding: 62px 0;
}
.process-layout {
  display: grid;
  grid-template-columns: 0.86fr 1.14fr;
  gap: 55px;
  align-items: center;
}
.process-image {
  height: 344px;
  border-radius: 12px;
  overflow: hidden;
}
.process-image img {
  height: 100%;
  width: 100%;
  object-fit: cover;
}
.process h2 {
  margin-bottom: 10px;
}
.process p {
  color: var(--muted);
  margin: 0 0 18px;
}
.steps {
  display: grid;
  gap: 12px;
}
.step {
  display: flex;
  gap: 14px;
  align-items: flex-start;
}
.step .num {
  font-size: 1rem;
  background: var(--navy);
  color: white;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-weight: 800;
  flex-shrink: 0;
}
.step b {
  color: var(--navy);
  display: block;
}
.step p {
  font-size: 0.9rem;
  margin: 2px 0;
  line-height: 1.35;
}
.service-area {
  padding: 62px 0;
  background: #fff;
}
.area-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;
}
.service-area p {
  color: var(--muted);
}
.area-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin: 18px 0;
}
.area-tags span {
  padding: 9px 13px;
  background: #edf2f8;
  color: #233b65;
  font-weight: 700;
  font-size: 0.88rem;
  border-radius: 6px;
}
.b2b {
  padding: 27px;
  background: #f3f6fa;
  border-radius: 14px;
  border: 1px solid #dce3eb;
}
.b2b h3 {
  font-size: 1.35rem;
  margin: 0 0 8px;
  color: var(--navy);
}
.b2b p {
  margin: 0 0 16px;
}
.b2b .btn {
  font-size: 0.94rem;
}
.bottom-cta {
  background: var(--navy);
  color: white;
  padding: 41px 0;
}
.bottom-layout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.bottom-layout h2 {
  font-size: 2rem;
  line-height: 1.2;
  margin: 0 0 8px;
}
.bottom-layout p {
  color: #dbe6f5;
  margin: 0;
}
.footer {
  background: #0b1831;
  color: #e5ebf3;
  padding: 32px 0;
}
.footer-layout {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 25px;
  flex-wrap: wrap;
}
.footer b {
  display: block;
  font-size: 1rem;
  color: white;
}
.footer address {
  font-style: normal;
  color: #becbdc;
}
.footer a {
  font-weight: 700;
  color: #e8edf4;
}
.footer p {
  font-size: 0.79rem;
  margin: 20px 0 0;
  color: #bdcadd;
}
.mobile-bar {
  display: none;
}
.mobile-nav {
  display: none;
}
@media (max-width: 980px) {
  .wrap {
    width: calc(100% - 44px);
  }
  .nav-links {
    gap: 14px;
    font-size: 0.91rem;
  }
  .brand {
    width: 190px;
  }
  .hero-layout {
    gap: 30px;
    grid-template-columns: 1fr 0.9fr;
  }
  .hero h1 {
    font-size: 3rem;
  }
  .quick-form {
    padding: 23px;
  }
  .service-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .service-card img {
    height: 180px;
  }
  .process-layout {
    gap: 28px;
  }
  .trust-item {
    justify-content: flex-start;
  }
  .trust-item small {
    display: none;
  }
}
@media (max-width: 900px) {
  .wrap {
    width: calc(100% - 36px);
  }
  .preview {
    font-size: 0.73rem;
    padding: 5px 12px;
  }
  .nav {
    min-height: 62px;
    gap: 10px;
  }
  .brand {
    width: 169px;
  }
  .brand img {
    height: 58px;
  }
  .nav-links {
    display: none;
  }
  .call-header {
    font-size: 0.89rem;
    padding: 9px 11px;
    gap: 7px;
  }
  .call-header small {
    font-size: 0.62rem;
  }
  .call-header svg {
    width: 16px;
    height: 16px;
  }
  .hero {
    padding: 36px 0 31px;
    background-position: 69% 40%;
  }
  .hero-layout {
    grid-template-columns: 1fr;
    gap: 27px;
  }
  .hero h1 {
    font-size: 2.75rem;
    margin-bottom: 15px;
    max-width: 450px;
  }
  .hero-copy {
    font-size: 1.01rem;
    margin-bottom: 20px;
  }
  .hero-actions {
    display: grid;
    grid-template-columns: 1fr;
  }
  .btn {
    min-height: 52px;
  }
  .small-proof {
    font-size: 0.8rem;
    gap: 8px;
    margin-top: 15px;
  }
  .hero .eyebrow {
    font-size: 0.73rem;
  }
  .quick-form {
    padding: 22px;
  }
  .quick-form h2 {
    font-size: 1.45rem;
  }
  .form-grid {
    gap: 10px;
  }
  .field input,
  .field select {
    padding: 12px 9px;
  }
  .trust-grid {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 9px 0;
  }
  .trust-item {
    padding: 10px 0;
    justify-content: flex-start;
  }
  .trust-item + .trust-item {
    border-left: 0;
    border-top: 1px solid #dce3eb;
  }
  .trust-item small {
    display: block;
  }
  .trust-ico {
    width: 34px;
    height: 34px;
  }
  .section {
    padding: 45px 0;
  }
  .section-head {
    display: block;
    margin-bottom: 21px;
  }
  .section-head p {
    margin-top: 9px;
    font-size: 0.97rem;
  }
  .service-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .service-card img {
    height: 121px;
  }
  .service-card .info {
    padding: 13px;
  }
  .service-card h3 {
    font-size: 1rem;
  }
  .service-card p {
    font-size: 0.86rem;
  }
  .service-card a {
    font-size: 0.82rem;
  }
  .process {
    padding: 42px 0;
  }
  .process-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .process-image {
    height: 220px;
    order: 2;
  }
  .service-area {
    padding: 42px 0;
  }
  .area-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .bottom-layout {
    display: block;
  }
  .bottom-layout h2 {
    font-size: 1.7rem;
  }
  .bottom-layout .btn {
    width: 100%;
    margin-top: 18px;
  }
  .footer {
    padding-bottom: 104px;
  }
  .mobile-bar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 30;
    background: #fff;
    padding: 9px 14px max(9px, env(safe-area-inset-bottom));
    box-shadow: 0 -6px 25px #0c193427;
  }
  .mobile-bar .btn {
    font-size: 0.91rem;
    padding: 12px 10px;
    min-height: 46px;
  }
  .mobile-bar .secondary {
    background: var(--navy);
  }
  .field input,
  .field select,
  .field textarea,
  .quick-form button {
    scroll-margin-bottom: 80px;
  }
}
@media (max-width: 360px) {
  .brand {
    width: 144px;
  }
  .call-header {
    font-size: 0.8rem;
  }
  .form-grid,
  .service-grid {
    grid-template-columns: 1fr;
  }
  .field.full {
    grid-column: auto;
  }
}

.gp-redesign [id] {
  scroll-margin-top: 100px;
}
.hero-actions .email-link {
  font-size: 0.9rem;
  text-decoration: underline;
  text-underline-offset: 4px;
  color: #fff;
}
.quick-form .btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
.field input,
.field select,
.field textarea {
  font-size: 16px;
}
.gp-honeypot {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
.mobile-nav summary {
  font-weight: 700;
  cursor: pointer;
  color: var(--navy);
  padding: 8px 0;
}
.mobile-nav a {
  color: var(--navy);
  display: block;
  padding: 9px 0;
  font-weight: 700;
}
.footer a:hover {
  text-decoration: underline;
}
@media (max-width: 900px) {
  .mobile-nav {
    display: block;
    border-top: 1px solid #e0e6ed;
    padding: 0 18px;
  }
  .gp-redesign [id] {
    scroll-margin-top: 125px;
  }
  .gp-redesign .call-header {
    white-space: normal;
  }
  .hero-actions .email-link {
    text-align: center;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .gp-redesign {
    scroll-behavior: smooth;
  }
}

.service-more {
  margin: 22px 0 0;
  color: var(--navy);
  font-weight: 700;
}
.service-more a {
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
