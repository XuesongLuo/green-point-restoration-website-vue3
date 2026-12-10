<script setup lang="ts">
defineProps<{ contactActive?: boolean }>()
useNavigation()
</script>

<template>
<header class="site-header">
        <!-- Tier 1: Logo / future location -->
        <div class="topbar">
            <div class="header-80">
                <NuxtLink class="brand" to="/homepage.html" aria-label="Go to homepage">
                <!-- 文字Logo，后期可换图片 <img src="/images/logo.svg" alt="Your Brand"> -->
                <!--span class="brand-text">Green Point Restoration Master</span-->
                <img src="/images/GP-Logo1.png" alt="Green Point Restoration Master" class="logo-img">
                </NuxtLink>

                <!-- 中间 / 右侧：地址 + 图标（桌面端显示） -->
                <div class="header-location desktop-only">
                    <a 
                    href="https://www.google.com/maps/search/?api=1&query=460+W+Lambert+Rd%2C+Unit+H%2C+Brea%2C+CA+92821"
                    target="_blank" 
                    rel="noopener noreferrer"
                    >
                    <!-- 位置图标，可以用 SVG -->
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C8.14 2 5 5.14 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.86-3.14-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z"
                            fill="#2A3890" />
                    </svg>
                    <span>460 W Lambert Rd, Unit H, Brea, CA 92821</span>
                    </a>
                </div>
        
        
                <!-- 手机端：汉堡按钮 -->
                <button class="hamburger mobile-only" aria-label="Open menu"
                        aria-controls="primary-nav" aria-expanded="false">
                    <span class="hamburger-line"></span>
                    <span class="hamburger-line"></span>
                    <span class="hamburger-line"></span>
                </button>
            </div>
        </div>
      
        <!-- Tier 2: Primary Nav + phone -->
        <div class="navbar">
            <div class="header-80">
                <nav id="primary-nav" class="primary-nav" data-collapsed="true">
                    <div class="nav-left">
                        <ul class="nav-menu">
                            <li><NuxtLink to="/homepage.html">Home</NuxtLink></li>
                            
                            <!-- 下拉菜单：Services -->
                            <li class="nav-item-has-dropdown">
                                <span>Services</span>
                                <ul class="dropdown-menu">
                                    <li><NuxtLink to="/water-damage.html">Water Damage</NuxtLink></li>
                                    <li><NuxtLink to="/fire-damage.html">Fire &amp; Smoke Damage</NuxtLink></li>
                                    <li><NuxtLink to="/mold-removal.html">Mold Removal</NuxtLink></li>
                                    <li><NuxtLink to="/full-restoration.html">Full Restoration</NuxtLink></li>
                                    <li><NuxtLink to="/board-up">Emergency Board-Up</NuxtLink></li>
                                </ul>
                            </li>
                            <li><NuxtLink to="/about.html">About Us</NuxtLink></li>
                            <li><NuxtLink to="/contact.html" :aria-current="contactActive ? 'page' : undefined">Contact Us</NuxtLink></li>
                        </ul>
                    </div>
                    <div class="nav-mid"></div>
                    <!-- 桌面端电话 -->
                    <div class="cta-phone desktop-only">
                        <a href="tel:+17148829008" class="phone-number">(714) 882-9008</a>
                        <span class="phone-subtitle">24/7 Emergency Services</span>
                    </div>
                    
                </nav>
            </div>
        </div>

        <!-- 手机端：置于Header下方的 click-to-call 大按钮 -->
        <div class="mobile-call-btn mobile-only">
            <a href="tel:+17148829008" aria-label="Click to call">
                Click to Call
            </a>
        </div>
      </header>
      <div class="nav-backdrop" hidden></div>
</template>
