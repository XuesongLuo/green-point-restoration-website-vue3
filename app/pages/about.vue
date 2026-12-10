<script setup lang="ts">
definePageMeta({"path":"/about.html"})
useLegacyPage({"title":"About Green Point Restoration","styles":["homepage","service-details","about","alignment-fixes"]})
</script>

<template>

    <!-- 顶部两层 Header，复用你现在的结构 -->
    <SiteHeader />

    <main class="page about-main">
        <!-- 面包屑导航 -->
        <div class="container">
            <nav class="page-breadcrumbs" aria-label="Breadcrumb">
                <div class="breadcrumbs-inner">
                    <NuxtLink to="/homepage.html">Home</NuxtLink>
                    <span class="crumb-separator">›</span>
                    <span class="current">About Us</span>
                </div>
            </nav>
        </div>

        <section class="section about-hero the-head">
            <div class="container about-hero-head">
                <h1>About Green Point Restoration Master</h1>
            </div>
        </section>

        <!-- 顶部简介区域：类似 Rainbow 的 About 文案开头 -->
        <section class="section about-hero">
            <div class="container about-hero-inner">
                <div class="about-hero-copy">
                    <p class="lead">
                        Green Point Restoration is a locally owned restoration company focused on
                        helping homeowners and businesses recover from water, fire and mold damage.
                        We are an independent team, not a franchise, and we live in the same
                        communities we serve.
                    </p>
                    <p>
                        When disaster strikes, our goal is to answer quickly, explain clearly, and
                        restore your property as if it were our own – from emergency mitigation to
                        final repairs.
                    </p>
                </div>

                <figure class="about-hero-image">
                    <!-- 这里换成你自己团队/车辆的照片即可 -->
                    <img src="/images/about/about-hero.jpg"
                        alt="Green Point Restoration crew on site" loading="lazy">
                </figure>
            </div>
        </section>

        <!-- Our Purpose & Vision：结构参考 Rainbow 的 Purpose / Vision -->
        <section class="section purpose-vision">
            <div class="container narrow">
                <h2>Our Purpose &amp; Vision</h2>
            </div>

            <div class="container pv-grid">
                <article class="pv-card">
                    <h3>Our Purpose</h3>
                    <p>
                    To build a trusted local restoration team that helps people through some
                    of their most stressful moments by delivering calm guidance, professional
                    workmanship, and clear communication.
                    </p>
                </article>

                <article class="pv-card">
                    <h3>Our Vision</h3>
                    <p>
                    To be the restoration company that families, property managers and
                    insurance partners think of first when they need help – because of the
                    way we care, not just the tools we use.
                    </p>
                </article>
            </div>
        </section>

        <!-- We live our Code of Values by ... -->
        <section class="section values-code">
            <div class="container narrow">
                <h2>We Live Our Code of Values By…</h2>
                <p class="values-intro-text">
                    At Green Point Restoration, we use the word <strong>R.I.C.H.</strong> to
                    describe how we want to show up every day – with Respect, Integrity,
                    Customer focus and a sense of joy in the work we do.
                </p>
            </div>

            <div class="container values-list">
                <!-- R = Respect -->
                <article class="value-block value-block--respect">
                    <!-- 左侧图片 -->
                    <div class="value-media">
                        <img src="/images/about/respect.jpg"
                            alt="Technicians showing respect to customers">
                    
                            <!-- 中间悬浮的 R 徽章 -->
                        <div class="value-letter-badge">
                            <p>R</p>
                        </div>
                    </div>

                    <!-- 右侧文本 -->
                    <div class="value-body">
                        <h3>Respect</h3>
                        <ul>
                            <li>Treating your home or business with the same care as we would our own.</li>
                            <li>Listening carefully before we start work, and making sure your questions are answered.</li>
                            <li>Arriving as scheduled whenever possible, or updating you honestly if timing changes.</li>
                            <li>Speaking calmly and politely, even when the situation is urgent.</li>
                            <li>Recognizing that each customer’s situation and experience is unique.</li>
                        </ul>
                    </div>

                </article>

                <!-- I = Integrity -->
                <article class="value-block value-block--integrity">
                    <div class="value-media">
                        <img src="/images/about/integrity.jpg"
                            alt="Team members discussing project plans with integrity">
                        <div class="value-letter-badge">
                            <p>I</p>
                        </div>
                    </div>

                    <div class="value-body">
                        <h3>Integrity</h3>
                        <ul>
                            <li>Recommending only the work that is truly needed to protect your property.</li>
                            <li>Keeping the commitments we make – and communicating early if plans must change.</li>
                            <li>Owning our mistakes and working to make things right when something is not perfect.</li>
                            <li>Being honest and clear in our documentation, photos and reports.</li>
                            <li>Looking to improve our systems and processes instead of simply pointing fingers.</li>
                        </ul>
                    </div>

                    
                </article>

                <!-- C = Customer Focus -->
                <article class="value-block value-block--customer">
                    <div class="value-media">
                        <img src="/images/about/customer.jpg"
                            alt="Technician walking customer through the restoration process">
                            
                        <div class="value-letter-badge">
                            <p>C</p>
                        </div>
                    </div>

                    <div class="value-body">
                        <h3>Customer Focus</h3>
                        <ul>
                            <li>Looking at every decision through the lens of your safety, comfort and timeline.</li>
                            <li>Explaining each phase of mitigation and repairs in simple, clear language.</li>
                            <li>Coordinating with your insurance adjuster, with your permission, to help move the claim forward.</li>
                            <li>Checking in regularly so you are never left wondering what comes next.</li>
                        </ul>
                    </div>

                   
                </article>

                <!-- H = Having Joy in the Process -->
                <article class="value-block value-block--joy">
                    <div class="value-media">
                        <img src="/images/about/joy.jpg"
                            alt="Team members working with a positive attitude">
                        <div class="value-letter-badge">
                            <p>H</p>
                        </div>
                    </div>

                    <div class="value-body">
                        <h3>Having Joy in the Process</h3>
                        <ul>
                            <li>Bringing a positive, steady attitude to stressful situations.</li>
                            <li>Celebrating progress with you as areas are dried, cleaned and rebuilt.</li>
                            <li>Supporting each other as a team so we can serve you better.</li>
                            <li>Remembering that behind every project there is a family or business that matters.</li>
                        </ul>
                    </div>

                    
                </article>
            </div>
        </section>



        <!-- 简单的底部 CTA：可以继续复用你 service-details.css 的 CTA 样式 -->
        <section class="section section-cta about-cta">
            <div class="container cta-slab">
                <h2>Need Help with Water, Fire or Mold Damage?</h2>
                <p>
                    If you are dealing with an active loss or planning repairs after an insurance
                    claim, Green Point Restoration is here to help.
                </p>
                <a class="cta-btn" href="tel:+17148829008">(714) 882-9008</a>
            </div>
        </section>

    </main>

    <!-- Footer：结构沿用全站，但品牌改成 Green Point Restoration，并且不提任何集团/加盟信息 -->
    <SiteFooter />

    

</template>
