<script setup lang="ts">
definePageMeta({"path":"/request-service.html"})
useLegacyPage({"title":"Request Service | Green Point Restoration","styles":["homepage","service-details","request-service"],"bodyClass":"page-request-service"})
const { submitStep1 } = useRequestService()
</script>

<template>

  <!-- ===== Header：与 contact 一致 ===== -->
  <SiteHeader />

  <!-- ===== Main：Request Service Step 1 ===== -->
  <main class="request-main">
    <section class="request-shell">
      <div class="rs-container">
        <!-- 顶部小提示 + 进度条 -->
        <header class="rs-header">
          <!-- 顶部进度条/步骤指示（3 步：联系信息 / 服务详情 / 完成） -->
          <div class="rs-stepper" aria-label="Request progress">
            <div class="rs-step rs-step--active">
              <div class="rs-step-icon">1</div>
            </div>
            <div class="rs-step">
              <div class="rs-step-icon">2</div>
            </div>
            <div class="rs-step">
              <div class="rs-step-icon">3</div>
            </div>
            <div class="rs-step-line"></div>
          </div>

          <h1 class="rs-title">How Can We Reach You?</h1>
        </header>

        <!-- 白色卡片主体 -->
        <div class="rs-card">
          <div class="rs-grid">
            <!-- 左侧：表单 -->
            <section class="rs-form-wrapper" aria-label="Contact information form">
              <form id="rs-step1-form" @submit.prevent="submitStep1" class="rs-form" data-step="1" novalidate>
                <!-- First / Last -->
                <div class="rs-row">
                  <div class="rs-field rs-half">
                    <label for="first-name">First Name <span class="star">*</span></label>
                    <input id="first-name" name="first_name" type="text" required autocomplete="given-name">
                  </div>
                  <div class="rs-field rs-half">
                    <label for="last-name">Last Name <span class="star">*</span></label>
                    <input id="last-name" name="last_name" type="text" required autocomplete="family-name">
                  </div>
                </div>


                <!-- Street Address 单独一行 -->
                <div class="rs-row">
                    <div class="rs-field rs-full">
                        <label for="street">Street Address <span class="star">*</span></label>
                        <input id="street" name="street" type="text" required autocomplete="street-address">
                    </div>
                </div>

                <!-- Apt -->
                <div class="rs-row">
                  <div class="rs-field rs-full">
                    <label for="apt">Optional: Apt, suite, etc.</label>
                    <input id="apt" name="apt" type="text" autocomplete="address-line2">
                  </div>
                </div>

                <!-- City + State + Zip -->
                <div class="rs-row">
                    <div class="rs-field rs-third">
                    <label for="city">City <span class="star">*</span></label>
                    <input id="city" name="city" type="text" required autocomplete="address-level2">
                    </div>
                
                    <div class="rs-field rs-third">
                    <label for="state">State <span class="star">*</span></label>
                    <input id="state" name="state" type="text" maxlength="2" placeholder="CA" required autocomplete="address-level1">
                    </div>
                
                    <div class="rs-field rs-third">
                    <label for="zip">Zip/Postal Code <span class="star">*</span></label>
                    <input id="zip" name="zip" type="text" required autocomplete="postal-code">
                    </div>
                </div>


                <!-- Email / Phone -->
                <div class="rs-row">
                  <div class="rs-field rs-half">
                    <label for="email">Email <span class="star">*</span></label>
                    <input id="email" name="email" type="email" required autocomplete="email">
                  </div>
                  <div class="rs-field rs-half">
                    <label for="phone">Phone Number <span class="star">*</span></label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autocomplete="tel"
                      pattern="\d{10}"
                      placeholder="(123) 456-7890"
                    >
                    <!-- 简单错误提示占位（后续可用 JS 控制显示） -->
                    <p class="rs-error" aria-live="polite">
                      Phone Number must be a 10-digit phone number.
                    </p>
                  </div>
                </div>

                <!-- SMS 勾选 -->
                <div class="rs-row">
                  <div class="rs-field rs-full rs-checkbox">
                    <label>
                      <input type="checkbox" name="sms_opt_in" value="yes" />
                      <span>Yes! You can text me service reminders and other messages.</span>
                    </label>
                    <p class="rs-help">
                      By checking this box, I agree to opt in to receive automated SMS and/or MMS messages
                      from Green Point Restoration and its franchisees to the provided mobile number(s).
                      Message &amp; data rates may apply. Message frequency varies. Reply STOP to opt out of
                      future messages. Reply HELP for help.
                    </p>
                  </div>
                </div>

                <!-- Email 勾选 -->
                <div class="rs-row">
                  <div class="rs-field rs-full rs-checkbox">
                    <label>
                      <input type="checkbox" name="email_opt_in" value="yes" />
                      <span>
                        By entering my email address, I agree to receive email updates or promotions from
                        Green Point Restoration. I may unsubscribe at any time.
                      </span>
                    </label>
                  </div>
                </div>

                <!-- 提交按钮行 -->
                <div class="rs-row rs-actions">
                  <button type="submit" class="cta-btn rs-primary-btn">
                    Submit &amp; Continue
                  </button>
                  <NuxtLink to="/contact.html" class="rs-back-link">Back</NuxtLink>
                </div>
              </form>
            </section>

            <!-- 右侧：应急提示面板 -->
            <aside class="rs-aside" aria-label="If this is an emergency">
              <div class="rs-aside-media">
                <div class="img-slot small">
                  <!-- 你可以替换为真实图片 -->
                  <img src="/images/request-service-tech.jpg"
                       alt="Technician greeting a customer at the door">
                </div>
              </div>

              <div class="rs-aside-body">
                <h2>If this is an emergency, call now.</h2>
                <p>
                  If you’re facing a water, fire, or storm emergency, don’t wait – call us immediately
                  for 24/7 emergency service.
                </p>
                <a class="rs-aside-phone" href="tel:+17148829008">(714) 882-9008</a>
                <p>
                  Not an emergency? You’re in the right place. Complete the form to get in touch with
                  our restoration team, and we’ll follow up promptly to discuss your needs.
                </p>
                
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- ===== Footer：复用现有结构 ===== -->
  <SiteFooter />

  
  

</template>
