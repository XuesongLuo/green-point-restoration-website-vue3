<script setup lang="ts">
const sending = ref(false)
const contactStatus = ref('')
const contactSent = ref(false)

async function sendContact(event: SubmitEvent) {
  if (sending.value) return
  const form = event.currentTarget as HTMLFormElement
  if (!form.reportValidity()) return
  sending.value = true
  contactStatus.value = ''
  try {
    await $fetch('/api/site-request', {
      method: 'POST',
      body: { ...Object.fromEntries(new FormData(form)), kind: 'contact' },
    })
    recordOpenAiLead(); form.reset()
    contactSent.value = true
    contactStatus.value = 'Your message was sent.'
  } catch {
    contactSent.value = false
    contactStatus.value = 'Your message could not be sent. Please try again or call (714) 882-9008.'
  } finally {
    sending.value = false
  }
}
definePageMeta({"path":"/contact.html"})
useLegacyPage({"title":"Contact Green Point Restoration","styles":["homepage","service-details","contact","alignment-fixes"],"bodyClass":"page-contact"})
</script>

<template>

    <!-- ===== Header：与 homepage / about 一致 ===== -->
    <SiteHeader contact-active />

    <!-- ===== Main：仿 Rainbow Contact Us 结构 ===== -->
    <main class="page contact-main">
        <!-- 顶部：面包屑 + 标题 + 文案（Contact Us / Contact Green Point...) -->
        <div class="container">
            <nav class="page-breadcrumbs" aria-label="Breadcrumb">
                <div class="breadcrumbs-inner">
                    <NuxtLink to="/homepage.html">Home</NuxtLink>
                    <span class="crumb-separator">›</span>
                    <span class="current">Contact Us</span>
                </div>
            </nav>
        </div>
        
        <section class="section contact-hero the-head">
            <div class="container contact-hero-head">
                <h1>Contact Us</h1>
            </div>
        </section>

        <section class="section contact-hero">
            <div class="container narrow">
                <div class="contact-hero-body">
                    <h2>Contact Green Point Restoration Master</h2>
                    <p>
                        For general questions, send us a message below. If you need urgent help, call us directly.
                    </p>
                </div>    
            </div>
        </section>

        <section class="section contact-hero the-body">
            <div class="container narrow">
                <!-- Call now for 24/7 emergency service -->
                <div class="contact-callout">
                     <!-- 新增：logo 区块 -->
                    <div class="contact-hero-logo">
                        <!-- 这里你可以先用文字占位，后面换成图片 -->
                        <!-- 文字版： -->
                        <!-- <span class="logo-text">Green Point Restoration</span> -->

                        <!-- 图片版： -->
                        <img src="/images/GP-logo3.png" alt="Green Point Restoration" class="logo-img">
                    </div>

                    <!-- 中间：文字 + 电话（居中） -->
                    <div class="callout-center">
                        <div class="callout-logo-text">
                            <p class="callout-title">Call now for 24/7 emergency service</p>
                        </div>
                        <div>
                            <a class="callout-phone" href="tel:+17148829008">
                                (714) 882-9008
                            </a>
                        </div>
                    </div>

                    <!-- 右侧：空占位，用来平衡布局，让中间区域真正居中 -->
                    <div class="callout-spacer" aria-hidden="true"></div>
                </div>
            </div>
        </section>


        <!-- 中部：Send Us a Message 表单 + 右侧 Get in Touch 信息 -->
        <section class="section contact-form-section">
            <div class="container narrow contact-form-grid">
                <!-- 左侧：Send Us a Message（主体表单） -->
                <section class="contact-form-wrapper" aria-labelledby="send-message-heading">
                    <h2 id="send-message-heading">Send Us a Message</h2>
                    
                    <p>Need restoration work? <NuxtLink to="/request-service.html">Request Service</NuxtLink>.</p>
                    <form class="contact-form" action="/api/site-request" method="post" @submit.prevent="sendContact">
                        <div class="field">
                            <label for="contact-name">Full name</label>
                            <input id="contact-name" name="name" autocomplete="name" required maxlength="120">
                        </div>
                        <div class="field">
                            <label for="contact-email">Email address</label>
                            <input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254">
                        </div>
                        <div class="field">
                            <label for="contact-phone">Phone number (optional)</label>
                            <input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="40">
                        </div>
                        <div class="field">
                            <label for="contact-message">Message</label>
                            <textarea id="contact-message" name="note" rows="5" required maxlength="4000"></textarea>
                        </div>
                        <button type="submit" class="cta-btn contact-submit-btn" :disabled="sending">
                            {{ sending ? 'Sending…' : 'Send Message' }}
                        </button>
                        <p v-if="contactStatus" :role="contactSent ? 'status' : 'alert'">{{ contactStatus }}</p>
                    </form>
                </section>

                <!-- 右侧：Get in Touch / 联系方式（仿 Rainbow 右侧信息块） -->
                <aside class="contact-side-panel" aria-label="Get in Touch">
                    <div>
                        <h2>Get in Touch</h2>
                    </div>
                    <div class="side-card">
                        <div class="left-side">
                            <!-- 地址图标 -->
                            <svg viewBox="0 0 24 24" class="icon">
                                <path fill="currentColor" d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"/>
                            </svg>
                         </div>
                        <div class="right-side">
                            <h3>Green Point Restoration Master</h3>
                            <p class="side-small">
                                460 W Lambert Rd, Unit H<br>
                                Brea, CA 92821
                            </p>
                        </div>
                    </div>

                    <div class="side-card side-note">
                        <div class="left-side">
                            <!-- 电话图标 -->
                            <svg viewBox="0 0 24 24" class="icon">
                                <path fill="currentColor" d="M6.62 10.79a15.093 15.093 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.2 2.2z"/>
                            </svg>
                        </div>
                        <div class="right-side">
                            <h3>Contact Customer Service</h3>
                            <a class="side-phone" href="tel:+17148829008">
                                (714) 882-9008
                            </a>
                        </div>
                    </div>
                </aside>
            </div>
        </section>

        <!-- 可选：底部简短 Why Choose Us 复用首页风格 -->
        <section class="why contact-why">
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
    </main>

    <!-- ===== Footer：与 about 页相同风格 ===== -->
    <SiteFooter />

    

</template>
