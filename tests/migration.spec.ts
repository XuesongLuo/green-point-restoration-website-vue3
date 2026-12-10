import { test, expect, type Page } from '@playwright/test'
import { readFile, mkdir, writeFile, rm } from 'node:fs/promises'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'

const names = ['homepage', 'water-damage', 'fire-damage', 'mold-removal', 'full-restoration', 'about', 'customer-testimonials', 'contact', 'request-service', 'request-service-step2', 'request-service-complete']
const reference = 'http://127.0.0.1:4174'
const sample = { first_name: 'Alex', last_name: 'Test', street: '123 Test Street', apt: 'Unit 2', city: 'Brea', state: 'ca', zip: '92821', email: 'alex@example.com', phone: '7145550123' }

test.beforeEach(async ({ context }) => {
  await context.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, route => route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body style="margin:0;background:#fff"></body></html>' }))
})

async function ready(page: Page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(img => { img.loading = 'eager' })
    await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
    await document.fonts.ready
  })
  await page.waitForTimeout(100)
}

async function prepareReference(original: Page) {
  // Explicitly update the design baseline for user-approved corrections.
  await original.addStyleTag({ path: 'public/css/alignment-fixes.css' })
  await original.addStyleTag({ path: 'public/css/color-theme.css' })
  await original.evaluate(() => {
    if (location.pathname === '/homepage.html') document.body.classList.add('page-home')
    for (const selector of ['.dropdown-menu', '.site-footer nav[aria-label="Services"] .footer-links']) {
      const list = document.querySelector(selector)
      if (list && !list.querySelector('a[href="/board-up"]')) {
        const item = document.createElement('li')
        const link = document.createElement('a')
        link.href = '/board-up'
        link.textContent = 'Emergency Board-Up'
        item.append(link)
        list.append(item)
      }
    }
  })
}

async function sameScreenshot(original: Page, migrated: Page, name: string) {
  await prepareReference(original)
  await Promise.all([ready(original), ready(migrated)])
  // Move out of interactive cards before freezing the screenshot.
  await Promise.all([original.mouse.move(0, 0), migrated.mouse.move(0, 0)])
  const dir = `docs/color-optimization/evidence/states/${name}`
  await mkdir(dir, { recursive: true })
  // Retry captures while the browser settles subpixel edge rasterization.
  await expect(async () => {
    const a = await original.screenshot({ path: `${dir}/original.png`, fullPage: true, animations: 'disabled', mask: [original.locator('iframe')], maskColor: '#ffffff' })
    const b = await migrated.screenshot({ path: `${dir}/migrated.png`, fullPage: true, animations: 'disabled', mask: [migrated.locator('iframe')], maskColor: '#ffffff' })
    const left = PNG.sync.read(a), right = PNG.sync.read(b)
    expect([right.width, right.height]).toEqual([left.width, left.height])
    const diff = new PNG({ width: left.width, height: left.height })
    const count = pixelmatch(left.data, right.data, diff.data, left.width, left.height, { threshold: 0, includeAA: true })
    if (count) await writeFile(`${dir}/diff.png`, PNG.sync.write(diff))
    else await rm(`${dir}/diff.png`, { force: true })
    // Record exact differences; only edge antialiasing may be excluded from pass/fail.
    const nonAntialiased = pixelmatch(left.data, right.data, null, left.width, left.height, { threshold: 0, includeAA: false })
    await writeFile(`${dir}/result.json`, JSON.stringify({ differentPixels: count, nonAntialiasedPixels: nonAntialiased }, null, 2))
    expect(nonAntialiased, name).toBe(0)
  }).toPass({ timeout: 3000, intervals: [200] })
}

test('all pages have server-rendered content, correct titles and working local resources', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  for (const name of names) {
    const html = await (await request.get(`/${name}.html`)).text()
    const original = await readFile(`../GreenPointRestoration/${name}.html`, 'utf8')
    const title = original.match(/<title>([\s\S]*?)<\/title>/)![1]
    expect(html).toContain(`<title>${title.replaceAll('&', '&amp;')}</title>`)
    expect(html).toContain('class="site-header"')
    expect(html).not.toContain('NuxtWelcome')
    await page.goto(`/${name}.html`)
    await ready(page)
    expect(await page.title()).toBe(title)
    const missing = await page.locator('img').evaluateAll(imgs => imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src')))
    expect(missing, name).toEqual([])
    const assets = await page.locator('link[rel="stylesheet"]').evaluateAll(links => links.map(link => (link as HTMLLinkElement).href))
    const expected = [...original.matchAll(/href="(css\/[^\"]+)"/g)].map(match => '/' + match[1])
    if (['homepage', 'contact', 'about'].includes(name)) expected.push('/css/alignment-fixes.css')
    expected.push('/css/color-theme.css')
    expect(assets.filter(url => url.includes('/css/')).map(url => new URL(url).pathname), name).toEqual(expected)
  }
  expect(errors).toEqual([])
})

test('legacy redirects, homepage canonical and 404 work', async ({ request }) => {
  for (const [path, location] of [['/index.html', '/'], ['/about%20copy.html', '/about.html'], ['/smoke-fire-damage.html', '/fire-damage.html']]) {
    const response = await request.get(path!, { maxRedirects: 0 })
    expect(response.status(), path).toBe(301)
    expect(response.headers().location).toBe(location)
  }
  expect((await request.get('/does-not-exist.html')).status()).toBe(404)
  for (const path of ['/', '/homepage.html']) expect(await (await request.get(path)).text()).toContain('rel="canonical" href="/"')
})

test('client navigation removes page styles and supports back/forward without document reload', async ({ page, context }) => {
  await page.goto('/homepage.html')
  await ready(page)
  await page.evaluate(() => { (window as any).__migrationProbe = 'same-document' })
  await page.locator('.nav-menu').getByText('About Us', { exact: true }).click()
  await expect(page).toHaveURL(/\/about.html$/)
  await expect(page.locator('h1')).toContainText('About')
  expect(await page.evaluate(() => (window as any).__migrationProbe)).toBe('same-document')
  await page.locator('.nav-menu').getByText('Contact Us', { exact: true }).click()
  await expect(page).toHaveURL(/\/contact.html$/)
  await expect(page.locator('body')).toHaveClass('page-contact')
  await page.goBack()
  await expect(page).toHaveURL(/\/about.html$/)
  await expect(page.locator('link[href="/css/contact.css"]')).toHaveCount(0)
  await page.goBack()
  await expect(page).toHaveURL(/\/homepage.html$/)
  await expect(page.locator('link[href="/css/about.css"]')).toHaveCount(0)
  await expect(page.locator('link[href="/css/service-details.css"]')).toHaveCount(0)
  await page.goForward()
  await expect(page).toHaveURL(/\/about.html$/)
  await expect(page.locator('link[href="/css/about.css"]')).toHaveCount(1)
  const original = await context.newPage()
  await original.goto(`${reference}/about.html`)
  await sameScreenshot(original, page, 'about-after-client-navigation')
  await page.locator('.nav-menu').getByText('Home', { exact: true }).click()
  await expect(page).toHaveURL(/\/homepage.html$/)
  await original.goto(`${reference}/homepage.html`)
  await sameScreenshot(original, page, 'homepage-after-client-navigation')
})

test('mobile menu and dropdown match; escape, backdrop and repeated navigation clean up', async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const original = await context.newPage()
  await original.setViewportSize({ width: 390, height: 844 })
  for (const [p, base] of [[page, ''], [original, reference]] as const) {
    await p.goto(`${base}/homepage.html`)
    await ready(p)
    await p.locator('.hamburger').click()
    await expect(p.locator('#primary-nav')).toHaveAttribute('data-collapsed', 'false')
  }
  await sameScreenshot(original, page, 'mobile-menu-open')
  for (const p of [original, page]) await p.locator('.nav-item-has-dropdown > span').click()
  await sameScreenshot(original, page, 'mobile-services-open')
  for (const p of [original, page]) {
    await p.keyboard.press('Escape')
    await expect(p.locator('#primary-nav')).toHaveAttribute('data-collapsed', 'true')
    await expect(p.locator('.nav-backdrop')).toBeHidden()
  }
  for (let n = 0; n < 2; n++) {
    await page.locator('.hamburger').click()
    await page.locator('.nav-menu').getByText('About Us', { exact: true }).click()
    await expect(page).toHaveURL(/\/about.html$/)
    await expect(page.locator('body')).not.toHaveClass(/menu-open/)
    await page.locator('.hamburger').click()
    await expect(page.locator('#primary-nav')).toHaveAttribute('data-collapsed', 'false')
    await page.locator('.nav-backdrop').click({ position: { x: 2, y: 700 } })
    await expect(page.locator('#primary-nav')).toHaveAttribute('data-collapsed', 'true')
    await page.locator('.brand').click()
    await expect(page).toHaveURL(/\/homepage.html$/)
  }
})

test('desktop services dropdown and focused link match', async ({ page, context }) => {
  const original = await context.newPage()
  for (const [p, base] of [[page, ''], [original, reference]] as const) {
    await p.goto(`${base}/homepage.html`)
    if (p === original) await prepareReference(original)
    await ready(p)
    await p.locator('.nav-item-has-dropdown').hover()
  }
  // Keep hover for this state; screenshot after identical pointer positions.
  const [a, b] = await Promise.all([original.screenshot({ animations: 'disabled' }), page.screenshot({ animations: 'disabled' })])
  expect(Buffer.compare(a, b)).toBe(0)
  for (const p of [original, page]) { await p.mouse.move(0, 0); await p.locator('.cta-btn').first().focus() }
  await sameScreenshot(original, page, 'homepage-keyboard-focus')
})

test('review expand/collapse matches', async ({ page, context }) => {
  const original = await context.newPage()
  for (const [p, base] of [[page, ''], [original, reference]] as const) {
    await p.goto(`${base}/homepage.html`)
    await ready(p)
    await p.locator('.review-toggle:visible').first().click()
    await expect(p.locator('.review-card.expanded')).toHaveCount(1)
  }
  await sameScreenshot(original, page, 'review-expanded')
  for (const p of [original, page]) await p.getByRole('button', { name: 'Read less' }).click()
  await sameScreenshot(original, page, 'review-collapsed')
})

for (const name of ['water-damage', 'fire-damage', 'mold-removal', 'full-restoration']) {
  test(`${name} FAQs match and close other items`, async ({ page, context }) => {
    const original = await context.newPage()
    for (const [p, base] of [[page, ''], [original, reference]] as const) {
      await p.goto(`${base}/${name}.html`)
      await ready(p)
      await p.locator('details.faq summary').nth(0).click()
      await expect(p.locator('details.faq').nth(0)).toHaveAttribute('open', '')
      await p.locator('details.faq summary').nth(1).click()
      await expect(p.locator('details.faq[open]')).toHaveCount(1)
      await expect(p.locator('details.faq').nth(1)).toHaveAttribute('open', '')
    }
    await sameScreenshot(original, page, `${name}-faq-open`)
  })
}

for (const width of [1440, 390]) {
  test(`request flow, validation, persistence and summary match at ${width}px`, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 900 })
    const original = await context.newPage()
    await original.setViewportSize({ width, height: 900 })
    for (const [p, base] of [[page, ''], [original, reference]] as const) {
      await p.goto(`${base}/request-service.html`)
      await p.locator('#rs-step1-form button[type="submit"]').click()
      await expect(p).toHaveURL(/\/request-service.html$/)
      for (const [key, value] of Object.entries(sample)) await p.locator(`#rs-step1-form [name="${key}"]`).fill(value)
      await p.locator('[name="sms_opt_in"]').check()
    }
    await sameScreenshot(original, page, `request-filled-${width}`)
    for (const p of [page, original]) {
      await p.locator('[name="phone"]').fill('123')
      await p.locator('#rs-step1-form button[type="submit"]').click()
      await expect(p).toHaveURL(/\/request-service.html$/)
      await p.locator('[name="phone"]').fill(sample.phone)
      await p.locator('#rs-step1-form button[type="submit"]').click()
      await expect(p).toHaveURL(/\/request-service-step2.html$/)
      await p.locator('#rs-step2-form button[type="submit"]').click()
      await expect(p).toHaveURL(/\/request-service-step2.html$/)
      await p.locator('[name="service_scope"][value="commercial"]').check()
      await p.locator('[name="service_type"]').selectOption('water')
      await p.locator('[name="referral_source"]').selectOption('google')
      await p.getByText('Back', { exact: true }).click()
      await expect(p.locator('[name="first_name"]')).toHaveValue('Alex')
      await expect(p.locator('[name="sms_opt_in"]')).toBeChecked()
      await p.reload()
      await expect(p.locator('[name="state"]')).toHaveValue('CA')
      await p.locator('#rs-step1-form button[type="submit"]').click()
      // Step-two selections are saved on submit, as in the original.
      await p.locator('[name="service_scope"][value="commercial"]').check()
      await p.locator('[name="service_type"]').selectOption('water')
      await p.locator('[name="referral_source"]').selectOption('google')
    }
    await sameScreenshot(original, page, `request-step2-filled-${width}`)
    for (const p of [page, original]) {
      await p.locator('#rs-step2-form button[type="submit"]').click()
      await expect(p).toHaveURL(/\/request-service-complete.html$/)
      await expect(p.locator('#summary-name')).toHaveText('Alex Test')
      await expect(p.locator('#summary-service-scope')).toHaveText('Commercial')
      await expect(p.locator('#summary-lead-source')).toHaveText('Google / Online Search')
      await p.reload()
      await expect(p.locator('#summary-email')).toHaveText('alex@example.com')
    }
    await sameScreenshot(original, page, `request-complete-filled-${width}`)
    for (const p of [page, original]) {
      await p.goBack()
      await expect(p.locator('[name="service_type"]')).toHaveValue('water')
      await expect(p.locator('[name="service_scope"][value="commercial"]')).toBeChecked()
      await p.goForward()
      await expect(p.locator('#summary-name')).toHaveText('Alex Test')
    }
  })
}

test('corrupt cache, empty direct access and stored HTML remain safe', async ({ page }) => {
  for (const value of ['broken-json', 'null', '[]', '42']) {
    await page.goto('/request-service.html')
    await page.evaluate(value => sessionStorage.setItem('gp_request_service', value), value)
    await page.goto('/request-service-step2.html')
    await expect(page.locator('[name="service_scope"][value="residential"]')).toBeChecked()
    await page.goto('/request-service-complete.html')
    await expect(page.locator('#summary-name')).toHaveText('')
  }
  await page.evaluate(() => sessionStorage.setItem('gp_request_service', JSON.stringify({ ...{ street: '<img src=x onerror="window.injected=1">', city: 'Brea', state: 'CA', zip: '92821' } })))
  await page.reload()
  await expect(page.locator('#summary-address')).toContainText('<img src=x')
  await expect(page.locator('#summary-address img')).toHaveCount(0)
  expect(await page.evaluate(() => (window as any).injected)).toBeUndefined()
})

test('approved alignment fixes hold at desktop, tablet and mobile boundaries', async ({ page }) => {
  for (const width of [375, 390, 640, 641, 720, 721, 768, 1024, 1025, 1100, 1179, 1180, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/homepage.html')
    await ready(page)
    const reviews = await page.locator('.review-card').evaluateAll(cards => cards.map(card => {
      const rect = card.getBoundingClientRect()
      const meta = card.querySelector('.review-meta')!.getBoundingClientRect()
      return { top: rect.top, width: rect.width, center: rect.left + rect.width / 2, metaBottom: meta.bottom }
    }))
    for (let i = 1; i < reviews.length; i++) {
      if (reviews[i]!.top === reviews[0]!.top) expect(Math.abs(reviews[i]!.metaBottom - reviews[0]!.metaBottom), `review metadata at ${width}`).toBeLessThan(0.1)
    }
    if (reviews[2]!.top !== reviews[0]!.top) expect(Math.abs(reviews[2]!.center - width / 2), `last review centered at ${width}`).toBeLessThan(0.1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `homepage overflow at ${width}`).toBe(true)

    await page.goto('/contact.html')
    await ready(page)
    const offset = await page.locator('.contact-callout').evaluate(callout => {
      const outer = callout.getBoundingClientRect()
      const center = callout.querySelector('.callout-center')!.getBoundingClientRect()
      return Math.abs(center.left + center.width / 2 - outer.left - outer.width / 2)
    })
    expect(offset, `contact center at ${width}`).toBeLessThan(0.1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `contact overflow at ${width}`).toBe(true)
  }
})

test('color roles, text contrast and focus states match the design plan', async ({ page }) => {
  const contrastChecks: unknown[] = []
  await page.goto('/homepage.html')
  await expect(page.locator('body')).toHaveClass('page-home')
  await expect(page.locator('.reviews-link')).toHaveCSS('color', 'rgb(42, 56, 144)')
  await expect(page.locator('.service-link').first()).toHaveCSS('color', 'rgb(255, 255, 255)')
  await page.locator('.service-card').first().hover()
  await expect(page.locator('.service-link').first()).toHaveCSS('opacity', '1')
  await expect(page.locator('.cta-btn').first()).toHaveCSS('background-color', 'rgb(191, 30, 45)')
  await expect(page.locator('.site-footer')).toHaveCSS('background-color', 'rgb(23, 37, 84)')
  await expect(page.locator('.footer-bottom')).toHaveCSS('background-color', 'rgb(17, 28, 66)')
  for (const selector of ['.reviews-link', '.cta-btn', '.footer-newsletter button', '.footer-newsletter input']) {
    const result = await page.locator(selector).first().evaluate((el, selector) => {
      const rgba = (value: string) => value.match(/[\d.]+/g)!.map(Number)
      const blend = (front: number[], back: number[]) => front.slice(0, 3).map((v, i) => v * (front[3] ?? 1) + back[i]! * (1 - (front[3] ?? 1)))
      function background(element: Element | null): number[] {
        if (!element) return [255, 255, 255]
        return blend(rgba(getComputedStyle(element).backgroundColor), background(element.parentElement))
      }
      const bg = background(el)
      const fg = blend(rgba(getComputedStyle(el, selector.endsWith('input') ? '::placeholder' : null).color), bg)
      const luminance = (rgb: number[]) => rgb.map(v => v / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i]!, 0)
      return { selector, ratio: (Math.max(luminance(fg), luminance(bg)) + 0.05) / (Math.min(luminance(fg), luminance(bg)) + 0.05) }
    }, selector)
    expect(result.ratio, selector).toBeGreaterThanOrEqual(4.5)
    contrastChecks.push(result)
  }
  await page.locator('.footer-links a').first().hover()
  await expect(page.locator('.footer-links a').first()).toHaveCSS('color', 'rgb(255, 255, 255)')
  for (const [route, selector] of [['contact', '.contact-form [name="first_name"]'], ['request-service', '#rs-step1-form [name="first_name"]'], ['request-service-step2', '[name="service_type"]']]) {
    await page.goto(`/${route}.html`)
    const field = page.locator(selector!)
    await field.focus()
    await expect(field).toHaveCSS('border-color', 'rgb(42, 56, 144)')
  }
  await page.goto('/request-service.html')
  await expect(page.locator('.rs-error')).toHaveCSS('color', 'rgb(185, 28, 28)')
  await page.goto('/request-service-complete.html')
  await expect(page.locator('.rs-final-check span')).toHaveCSS('color', 'rgb(21, 128, 61)')
  await mkdir('docs/color-optimization', { recursive: true })
  await writeFile('docs/color-optimization/contrast-results.json', JSON.stringify(contrastChecks, null, 2))
})

test('About RICH badges remain visible and clear of the text at responsive widths', async ({ page, context }) => {
  const results = []
  const original = await context.newPage()
  for (const width of [320, 360, 375, 390, 480, 640, 641, 767, 768, 769, 800, 900, 1000, 1023, 1024, 1025, 1100, 1280, 1366, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/about.html')
    await ready(page)
    const blocks = await page.locator('.value-block').evaluateAll(elements => elements.map(block => {
      const rect = block.getBoundingClientRect()
      const badge = block.querySelector('.value-letter-badge')!.getBoundingClientRect()
      const body = block.querySelector('.value-body')!.getBoundingClientRect()
      return {
        letter: block.querySelector('.value-letter-badge')!.textContent!.trim(),
        visible: badge.width > 0 && badge.height > 0,
        gap: innerWidth <= 768 ? body.top - badge.bottom : body.left - badge.right,
        contained: badge.left >= rect.left && badge.right <= rect.right && badge.top >= rect.top && badge.bottom <= rect.bottom,
        photoHidden: getComputedStyle(block.querySelector('.value-media img')!).display === 'none',
      }
    }))
    expect(blocks.map(block => block.letter)).toEqual(['R', 'I', 'C', 'H'])
    for (const block of blocks) {
      expect(block.visible, `${block.letter} visible at ${width}`).toBe(true)
      expect(block.contained, `${block.letter} inside card at ${width}`).toBe(true)
      expect(block.gap, `${block.letter} text gap at ${width}`).toBeGreaterThanOrEqual(width <= 768 ? 15.9 : 17.9)
      expect(block.photoHidden).toBe(width <= 768)
    }
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
    await original.setViewportSize({ width, height: 900 })
    await original.goto(`${reference}/about.html`)
    const originalScrollWidth = await original.evaluate(() => document.documentElement.scrollWidth)
    expect(scrollWidth, `no new page overflow at ${width}`).toBeLessThanOrEqual(originalScrollWidth)
    results.push({ width, blocks, scrollWidth, originalScrollWidth })
  }
  await mkdir('docs/about-responsive', { recursive: true })
  await writeFile('docs/about-responsive/layout-results.json', JSON.stringify(results, null, 2))
})
