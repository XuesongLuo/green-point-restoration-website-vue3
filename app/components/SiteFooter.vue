<script setup lang="ts">
defineProps<{ testimonialLinks?: boolean }>()
</script>

<template>
<footer class="site-footer" role="contentinfo">
        <div class="footer-top container">
            <!-- 列1：品牌 + 电话 + 地址 + 社交 -->
            <div class="footer-col footer-brand">
                <NuxtLink class="footer-logo" to="/homepage.html" aria-label="Go to homepage">
                    <!--span class="footer-logo-text">Green Point Restoration Master</span-->
                    <img src="/images/GP-Logo-footer.png" alt="Green Point Restoration Master" class="logo-img">
                </NuxtLink>
                <a class="footer-phone" href="tel:+17148829008">(714) 882-9008</a>
                <p class="footer-address">460 W Lambert Rd, Unit H, Brea, CA 92821</p>
        
                <ul class="footer-social" aria-label="Social links">
                    <li><a href="#" aria-label="Facebook" class="icon fb"></a></li>
                    <li><a href="#" aria-label="Instagram" class="icon ig"></a></li>
                    <li><a href="#" aria-label="LinkedIn" class="icon in"></a></li>
                </ul>
            </div>
        
            <!-- 列2：服务 -->
            <nav class="footer-col" aria-label="Services">
                <h3 class="footer-heading">Services</h3>
                <ul class="footer-links">
                    <li><NuxtLink to="/water-damage.html">Water Damage</NuxtLink></li>
                    <li><NuxtLink  :to="testimonialLinks ? '/smoke-fire-damage.html' : '/fire-damage.html'">{{ testimonialLinks ? 'Fire & Smoke Damage' : 'Fire Damage' }}</NuxtLink></li>
                    <li><NuxtLink to="/mold-removal.html">Mold Removal</NuxtLink></li>
                    <li><NuxtLink to="/full-restoration.html">Full Restoration</NuxtLink></li>
                    <li><NuxtLink to="/board-up">Emergency Board-Up</NuxtLink></li>
                </ul>
            </nav>
        
            <!-- 列3：资源 -->
            <nav class="footer-col" aria-label="Resources">
                <h3 class="footer-heading">Resources</h3>
                <ul class="footer-links">
                    <li><NuxtLink to="/about.html">About Us</NuxtLink></li>
                    <li><a href="#">FAQs</a></li>
                    <li><NuxtLink to="/customer-testimonials.html">Testimonials</NuxtLink></li>
                    <li><NuxtLink to="/contact.html">Contact Us</NuxtLink></li>
                </ul>
            </nav>
        
            <!-- 列4：联系表单（可保留或移除） -->
            <div class="footer-col footer-cta">
                <h3 class="footer-heading">We’re Here 24/7</h3>
                <a href="tel:+17148829008" class="footer-phone">(714) 882-9008</a>
                <p>Quick response, professional service.</p>
                <form class="footer-newsletter" action="#" method="post" aria-label="Newsletter signup">
                    <label for="nl-email" class="visually-hidden">Email address</label>
                    <input id="nl-email" name="email" type="email" placeholder="Your email address" required>
                    <button type="submit">Subscribe</button>
                </form>
            </div>
        </div>
        
        <!-- 底栏 -->
        <div class="footer-bottom">
            <div class="container footer-bottom-inner">
                <p class="copyright">© 2025 Green Point Restoration Master. All rights reserved.</p>
                <ul class="legal-links" aria-label="Legal">
                    <li><a href="#">Terms of Use</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                    <li><a href="#">Accessibility</a></li>
                </ul>
            </div>
        </div>
    </footer>
</template>
