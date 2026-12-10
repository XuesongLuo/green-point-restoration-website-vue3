<script setup lang="ts">
definePageMeta({"path":"/request-service-complete.html"})
useLegacyPage({"title":"Request Service | Green Point Restoration","styles":["homepage","service-details","request-service"],"bodyClass":"page-request-service"})
const { request, addressLines, fullName, scopeLabel, serviceLabel, referralLabel } = useRequestService()
</script>

<template>

  <!-- ===== Header：与 contact 一致 ===== -->
  <SiteHeader />

  <!-- ===== Main：Request Service Step 3 – Confirmation ===== -->
  <main class="request-main">
    <section class="request-shell">
      <div class="rs-container rs-container--final">

        <!-- 顶部完成提示卡片 -->
        <header class="rs-final-header-card">
          <div class="rs-final-check">
            <span>✓</span>
          </div>
          <div class="rs-final-header-text">
            <h1 class="rs-final-title">We look forward to serving you.</h1>

            <div class="rs-final-next-steps">
              <h2>Next Steps:</h2>
              <ul>
                <li>If you sent a request online, our team will use the contact details you provided.</li>
                <li>
                  Our service team will contact you as soon as possible
                  to confirm your service details.
                </li>
              </ul>
            </div>
          </div>
        </header>

        <!-- 下方主内容布局：左侧视频+评价，右侧摘要卡片 -->
        <div class="rs-final-layout">
          <!-- 左侧：视频 + 客户评价 -->
          <section class="rs-final-main">
            <!-- 视频卡片（可以换成你自己的视频链接或图片） -->
            <div class="rs-video-card">
              <div class="rs-video-inner">
                <div class="rs-video-embed">
                  <iframe
                    src="https://www.youtube.com/embed/3cJmXHcX9fI"
                    title="What to Expect from Green Point Restoration"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  ></iframe>
                </div>
              </div>
            </div>

            <!-- 标题 + 客户评价列表 -->
            <section class="rs-testimonials">
              <h2 class="rs-testimonials-heading">
                We can't wait to make you one of our happy customers!
              </h2>

              <article class="rs-testimonial">
                <header class="rs-testimonial-header">
                  <h3>Emily S.</h3>
                  <span class="rs-stars">★★★★★</span>
                </header>
                <p>
                  A burst pipe flooded our living room late at night. 
                  Green Point Restoration arrived incredibly fast and immediately began water extraction and structural drying. 
                  Their crew was reassuring, professional, and helped us understand every step. 
                  Truly grateful for their quick response.
                </p>
              </article>

              <article class="rs-testimonial">
                <header class="rs-testimonial-header">
                  <h3>James R.</h3>
                  <span class="rs-stars">★★★★★</span>
                </header>
                <p>
                  We had mold growing behind our bathroom wall from a slow leak we didn’t even notice. 
                  The Green Point team contained the area, removed all affected material, and arranged post-remediation testing. 
                  The air quality results came back perfect. Highly trustworthy!
                </p>
              </article>

              <article class="rs-testimonial">
                <header class="rs-testimonial-header">
                  <h3>Melissa M.</h3>
                  <span class="rs-stars">★★★★★</span>
                </header>
                <p>
                  Our rental property had mold behind the shower wall. Green Point
                  set up proper containment, removed the affected materials, and
                  coordinated with our plumber and tenant. Everything was documented
                  with photos for our records. Very organized and easy to work with.
                </p>
              </article>
            </section>
          </section>

          <!-- 右侧：请求服务摘要卡片 -->
          <aside class="rs-summary-card" aria-label="Request summary" data-summary="request">
            <h2 class="rs-summary-title">Request Services</h2>

            <section class="rs-summary-section">
              <h3>Service Address</h3>
              <!-- 这里以示例为主，将来可用后端填充真实地址 -->
              <p id="summary-address"><template v-for="(line, index) in addressLines" :key="index"><br v-if="index > 0">{{ line }}</template></p>
            </section>

            <section class="rs-summary-section">
              <h3>Contact Information</h3>
              <p>
                <span id="summary-name">{{ fullName }}</span><br>
                <span id="summary-email">{{ request.email }}</span><br>
                <span id="summary-phone">{{ request.phone }}</span>
              </p>
            </section>

            <section class="rs-summary-section">
              <h3>Service Description</h3>
              <p><strong>Lead Source:</strong> <span id="summary-lead-source">{{ referralLabel }}</span></p>
              <p><strong>Service Type:</strong> <span id="summary-service-scope">{{ scopeLabel }}</span></p>
              <p><strong>Service:</strong> <span id="summary-service">{{ serviceLabel }}</span></p>
            </section>

            <section class="rs-summary-footer">
              <p>
                If any of this information is incorrect, please call us at
                <a href="tel:+17148829008">(714) 882-9008</a>
                so we can update your request.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </section>
  </main>
  
  <!-- ===== Footer：复用现有结构 ===== -->
  <SiteFooter />

  
  

</template>
