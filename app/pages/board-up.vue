<script setup lang="ts">
import { boardUp } from '~/data/board-up'

definePageMeta({ path: '/board-up' })
useLegacyPage({
  title: '24/7 Emergency Board-Up Services | Green Point Restoration',
  styles: ['homepage'],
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
const emailDialog = ref<HTMLDialogElement | null>(null)
const ratesDialog = ref<HTMLDialogElement | null>(null)
function openEmail() {
  if (emailDialog.value && !emailDialog.value.open) emailDialog.value.showModal()
}
function openRates() {
  if (ratesDialog.value && !ratesDialog.value.open) ratesDialog.value.showModal()
}
function openFromHash() {
  if (location.hash === '#pricing') openRates()
  if (location.hash === '#request-service') openEmail()
}
onMounted(() => { openFromHash(); window.addEventListener('hashchange', openFromHash) })
onUnmounted(() => window.removeEventListener('hashchange', openFromHash))

async function submitRequest() {
  if (!onlineAvailable.value || pending.value || sent.value) return
  pending.value = true
  errorMessage.value = ''
  try {
    await $fetch('/api/board-up', { method: 'POST', body: { ...form } })
    recordOpenAiLead(); sent.value = true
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
    <header class="header">
      <NuxtLink to="/" class="bu-brand" aria-label="Green Point Restoration home">
        <img src="/images/GP-Logo1.png" alt="Green Point Restoration Master">
      </NuxtLink>
      <span class="ready"><span class="dot" aria-hidden="true"></span>24/7 RESPONSE</span>
    </header>
    <main class="stage">
      <div class="stage-inner">
        <p class="scope">SANTA MONICA, CA</p>
        <h1>Emergency <br>Board-Up</h1>
        <p class="intro">We help secure your property after a fire.</p>
        <section class="contact-panel" aria-label="Choose how to contact Green Point">
          <h2>How can we help?</h2>
          <div class="actions">
            <a class="action bu-header-phone" :href="boardUp.telephone" :aria-label="`Call for help at ${boardUp.phone}`">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2c1.1.4 2.3.6 3.6.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.6a1 1 0 0 1-.2 1z" fill="currentColor"/></svg>
              <span>Call for Help</span><small>{{ boardUp.phone }}</small>
            </a>
            <button id="open-email" type="button" class="action" aria-haspopup="dialog" @click="openEmail">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.7" y="4.7" width="18.6" height="14.6" rx="1.8" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="m3.7 6.5 8.3 6.3 8.3-6.3" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Email for Help</span><small>Request service</small>
            </button>
          </div>
          <button id="open-rates" type="button" class="pricing" aria-haspopup="dialog" @click="openRates">View Santa Monica Pricing</button>
          <noscript><p>Please call {{ boardUp.phone }} to request service and confirm pricing.</p></noscript>
        </section>
      </div>
    </main>
    <footer class="bu-footer"><span>Green Point Restoration Master</span><span>Independent contractor · Services arranged directly with the property owner.</span></footer>
    <dialog id="request-service" ref="emailDialog" aria-labelledby="email-title">
      <div class="dialog-head"><h2 id="email-title">Email for Help</h2><button type="button" class="close" aria-label="Close" @click="emailDialog?.close()">×</button></div>
      <p>Tell us how to reach you. We’ll call to discuss your service request.</p>
      <div v-if="sent" class="bu-form-success" role="status">
        <strong>Your request has been sent.</strong><p>We’ll call the phone number you provided. For immediate assistance, please call <a :href="boardUp.telephone">{{ boardUp.phone }}</a>.</p>
        <button type="button" class="submit" @click="emailDialog?.close()">Done</button>
      </div>
      <form v-else class="bu-form" @submit.prevent="submitRequest">
        <p v-if="!onlineAvailable" id="bu-form-unavailable" class="bu-form-notice" role="status">Online requests are currently unavailable. Please <a :href="boardUp.telephone">call {{ boardUp.phone }}</a> for service.</p>
        <fieldset :disabled="!onlineAvailable || pending" :aria-describedby="!onlineAvailable ? 'bu-form-unavailable' : undefined">
          <label for="bu-name">Full name</label><input id="bu-name" v-model="form.name" name="name" required maxlength="120" autocomplete="name" placeholder="Your name">
          <label for="bu-phone">Phone number</label><input id="bu-phone" v-model="form.phone" name="phone" required maxlength="40" type="tel" inputmode="tel" autocomplete="tel" placeholder="(555) 555-5555">
          <label for="bu-address">Property address</label><input id="bu-address" v-model="form.address" name="address" required maxlength="300" autocomplete="street-address" placeholder="Street address, city">
          <label for="bu-situation">What happened? <span>(optional)</span></label><textarea id="bu-situation" v-model="form.situation" name="situation" maxlength="3000" rows="2" placeholder="Briefly describe the damage"></textarea>
          <div class="bu-honeypot" aria-hidden="true"><label for="bu-website">Website</label><input id="bu-website" v-model="form.website" name="website" tabindex="-1" autocomplete="off"></div>
          <p class="consent">By submitting a request, you agree that we may contact you about it.</p>
          <button class="submit bu-submit" type="submit">{{ pending ? 'Sending…' : onlineAvailable ? 'Send My Request' : 'Online Requests Unavailable' }}</button>
        </fieldset>
        <p v-if="errorMessage" class="bu-form-error" role="alert">{{ errorMessage }}</p>
      </form>
    </dialog>
    <dialog id="pricing" ref="ratesDialog" aria-labelledby="rates-title">
      <div class="dialog-head"><h2 id="rates-title">Board-Up Pricing</h2><button type="button" class="close" aria-label="Close" @click="ratesDialog?.close()">×</button></div>
      <p class="rates-location">Santa Monica, CA</p>
      <dl class="rates-list">
        <template v-for="group in boardUp.pricing" :key="group.title">
          <div v-for="item in group.items" :key="item.service" class="bu-price-item"><dt>{{ item.service }}</dt><dd>{{ item.price }} <span>/ {{ item.unit }}</span></dd></div>
        </template>
      </dl>
      <p>Call to confirm which rates apply to your property.</p>
      <a class="submit" :href="boardUp.telephone">Call {{ boardUp.phone }}</a>
    </dialog>
  </div>
</template>

<style scoped>
.board-up-page{color-scheme:light;--navy:#152348;--red:#b7212a;--white:#fff;--ink:#17233d;font-family:Arial,Helvetica,sans-serif}*{box-sizing:border-box}.board-up-page{margin:0;display:flex;min-height:100vh;min-height:100svh;flex-direction:column;background:#f7f8fa}button,input,textarea{font:inherit}button,a{-webkit-tap-highlight-color:transparent}button{cursor:pointer}a{text-decoration:none}button:focus-visible,a:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #4b9ef3;outline-offset:3px}.preview{text-align:center;background:#14203b;color:#fff;font-weight:600;font-size:12px;padding:7px 8px}.header{display:flex;align-items:center;justify-content:space-between;padding:8px clamp(16px,5vw,64px);gap:12px;background:#fff;min-height:70px}.bu-brand{display:block;max-width:53%}.header img{width:190px;max-width:100%;height:auto;display:block}.ready{font-size:14px;font-weight:800;letter-spacing:.035em;white-space:nowrap;color:#a91d25;display:flex;align-items:center;gap:7px}.dot{width:9px;height:9px;background:#b7212a;border-radius:50%}.stage{flex:1;display:grid;place-items:center;background:linear-gradient(90deg,#111b28eb 0%,#101a29c7 52%,#111b287d 100%),url('/images/fire/fire-hero.png') center 43% / cover no-repeat;padding:clamp(23px,5vh,52px) 20px;color:#fff}.stage-inner{text-align:center;width:min(100%,720px)}.scope{font-size:15px;font-weight:800;letter-spacing:.1em;color:#f2eae5}.stage h1{font-size:clamp(45px,7.2vw,86px);line-height:1.02;margin:13px 0;font-weight:800;letter-spacing:-.045em}.intro{font-size:clamp(17px,2.2vw,23px);line-height:1.45;margin:0 auto 22px;max-width:450px;color:#f5f6f7}.contact-panel{background:rgba(255,255,255,.97);color:var(--ink);border-radius:18px;padding:20px 20px 12px;width:min(100%,550px);margin:0 auto;box-shadow:0 14px 50px #0005}.contact-panel h2{font-size:22px;margin:0 0 16px;font-weight:800;letter-spacing:-.015em}.actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.action{border:0;background:var(--red);border-radius:12px;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;min-height:151px;padding:15px 8px;box-shadow:0 4px 0 #8b1720;text-align:center;font-size:clamp(17px,2.2vw,23px);font-weight:800;line-height:1.15}.action:hover,.submit:hover{background:#991b22}.action svg{height:64px;width:64px;flex-shrink:0}.action small{font-size:clamp(13px,1.5vw,16px);font-weight:500;white-space:nowrap}.pricing{display:block;padding:14px 4px 10px;min-height:46px;margin:6px auto 0;font-size:16px;color:#1a315a;text-decoration:underline;text-underline-offset:3px;background:none;border:0;font-weight:700}footer.bu-footer{display:flex;flex-wrap:wrap;column-gap:16px;row-gap:4px;justify-content:center;text-align:center;padding:12px 18px;font-size:13px;line-height:1.4;background:#fff;color:#475569}footer.bu-footer span:first-child{font-weight:700;color:#182a51}dialog{margin:auto;border:0;border-radius:14px;width:min(94vw,510px);max-height:90svh;overflow:auto;box-shadow:0 18px 80px #0006;padding:22px;color:var(--ink);background:#fff}dialog::backdrop{background:#10182bc9}.dialog-head{display:flex;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid #dce3ed;padding-bottom:10px}.dialog-head h2{margin:0;font-size:26px;font-weight:800}.close{width:44px;height:44px;background:#e9eef5;color:#152348;border:0;border-radius:9px;font-size:32px;line-height:1}.dialog-head+p,dialog>p{line-height:1.5;font-size:16px;margin:14px 0}fieldset{display:grid;gap:8px;min-width:0;border:0;padding:0}form[hidden]{display:none}label{font-weight:700;font-size:16px;margin-top:4px}label span{font-size:14px;font-weight:400}input,textarea{border:1px solid #8b9ab1;border-radius:8px;width:100%;padding:12px;font-size:16px;min-height:46px;color:var(--ink);background:white}textarea{resize:vertical}.consent,.note{font-size:14px;line-height:1.4;color:#4a5568;margin:7px 0}.note{font-size:13px;text-align:center}.submit{display:block;min-height:52px;padding:15px 12px;background:var(--red);color:#fff;text-align:center;line-height:1.25;border:0;border-radius:9px;font-weight:800;font-size:18px;width:100%}.rates-list{margin:10px 0}.rates-list div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;border-bottom:1px solid #dce3ed;padding:12px 0;font-size:17px}.rates-list dd{font-weight:800;white-space:nowrap;margin:0;font-size:21px;color:#182a51}.rates-list dd span{font-size:14px;color:#475569;font-weight:400}.bu-form-success{background:#f0f8f2;padding:16px;margin-top:18px;border-radius:10px}.bu-form-success strong{font-size:21px}.bu-form-success p{line-height:1.5}.rates-location{font-weight:700;color:#36456a}@media(max-width:600px){.header{min-height:61px;padding:7px 16px}.header img{width:154px}.ready{font-size:12px}.stage{background-position:center,right 37%;padding:24px 14px}.stage h1{font-size:clamp(40px,12vw,64px);margin:10px 0}.scope{font-size:13px}.intro{margin-bottom:18px;font-size:18px}.contact-panel{padding:16px 12px 7px;border-radius:14px}.contact-panel h2{font-size:21px;margin-bottom:12px}.actions{gap:9px}.action{min-height:140px;font-size:clamp(15px,4.5vw,20px);padding:12px 4px;gap:8px}.action small{font-size:clamp(12px,3.5vw,14px)}.pricing{font-size:16px;margin-top:6px}.preview{padding:6px 4px;font-size:11px}footer.bu-footer{padding:10px 12px;font-size:12px;display:grid;gap:3px}}@media(max-height:720px) and (max-width:600px){.stage{padding-block:16px}.stage h1{font-size:clamp(35px,10.4vw,51px)}.intro{font-size:16px;line-height:1.35;margin-bottom:13px}.contact-panel{padding-top:12px}.contact-panel h2{font-size:19px;margin-bottom:10px}.action{min-height:126px;padding-block:8px}.action svg{width:64px;height:64px}.pricing{min-height:42px;padding-block:12px 6px}.header{min-height:55px}footer.bu-footer{font-size:11px;padding-block:8px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}

/* Keep the permanent QR landing screen compact and provide accessible failure states. */
.board-up-page{line-height:1.45}
.bu-honeypot{position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden}
.bu-form-notice,.bu-form-error{padding:12px;margin:12px 0;border-radius:8px;background:#fff0f0;color:#791c25;line-height:1.5;font-size:16px}
.bu-form-notice a,.bu-form-success a{color:#142b64;text-decoration:underline;font-weight:700}
fieldset:disabled input,fieldset:disabled textarea{background:#edf1f6}
.submit:disabled{cursor:not-allowed;background:#657186}
.bu-form-success strong{display:block;margin-bottom:8px}
.bu-form-success p{margin:10px 0}
@media(max-width:600px){.header img{width:154px}}

</style>
