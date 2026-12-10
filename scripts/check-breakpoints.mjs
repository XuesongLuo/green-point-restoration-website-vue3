import { chromium } from '@playwright/test'
import { writeFile, readFile, mkdir } from 'node:fs/promises'

const approvedFixes = process.argv.includes('--approved-fixes')
const colorTheme = process.argv.includes('--color-theme')
const boardUpNav = process.argv.includes('--board-up-nav')
const reportRoot = boardUpNav ? 'docs/board-up/regression' : colorTheme ? 'docs/color-optimization' : approvedFixes ? 'docs/alignment-fixes' : 'docs/migration'
const approvedCss = approvedFixes ? (await readFile('public/css/alignment-fixes.css', 'utf8')) + (colorTheme ? '\n' + await readFile('public/css/color-theme.css', 'utf8') : '') : null
await mkdir(reportRoot, { recursive: true })

const pageFilter = process.argv.find(arg => arg.startsWith('--pages='))?.slice(8).split(',')
const names = ['homepage', 'water-damage', 'fire-damage', 'mold-removal', 'full-restoration', 'about', 'customer-testimonials', 'contact', 'request-service', 'request-service-step2', 'request-service-complete'].filter(name => !pageFilter || pageFilter.includes(name))
const widths = [...new Set([480, 640, 720, 768, 900, 960, 1000, 1024, ...(approvedFixes ? [1180] : [])].flatMap(width => [width - 1, width, width + 1]))]
const browser = await chromium.launch({ channel: 'chromium', args: ['--disable-gpu'] })
const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' })
await context.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, route => route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body style="margin:0;background:#fff"></body></html>' }))
const original = await context.newPage(), migrated = await context.newPage()
const results = []
async function snapshot(page) {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach(img => { img.loading = 'eager' })
    await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
    await document.fonts.ready
  })
  await page.waitForTimeout(60)
  return page.evaluate(() => {
    const properties = ['display', 'position', 'font', 'color', 'backgroundColor', 'padding', 'margin', 'gap', 'gridTemplateColumns', 'flexDirection', 'borderRadius', 'boxShadow', 'overflow', 'objectFit', 'objectPosition']
    const elements = [document.body, ...document.querySelectorAll('body *')].filter(el => !el.matches('script, style, link, #__nuxt, #teleports, #teleports *'))
    return {
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      elements: elements.map(el => {
        const rect = el.getBoundingClientRect()
        const computed = getComputedStyle(el)
        return {
          tag: el.tagName,
          rect: [rect.x, rect.y, rect.width, rect.height],
          styles: Object.fromEntries(properties.map(name => [name, name === 'margin'
            // Preserve auto keywords; bounding boxes already verify used spacing.
            ? ['top', 'right', 'bottom', 'left'].map(side => el.computedStyleMap().get(`margin-${side}`).toString()).join(' ')
            : computed[name]])),
          ...(el instanceof HTMLIFrameElement ? { embed: el.getAttribute('src') } : {}),
        }
      }),
    }
  })
}
for (const name of names) {
  // Every listed breakpoint is checked on every page to cover shared styles as well.
  for (const width of widths) {
    await Promise.all([original.setViewportSize({ width, height: 900 }), migrated.setViewportSize({ width, height: 900 })])
    await Promise.all([original.goto(`http://127.0.0.1:4174/${name}.html`), migrated.goto(`http://127.0.0.1:4173/${name}.html`)])
    if (approvedCss) await original.addStyleTag({ content: approvedCss })
    if (colorTheme && name === 'homepage') await original.evaluate(() => document.body.classList.add('page-home'))
    if (boardUpNav) await original.evaluate(() => {
      for (const selector of ['.dropdown-menu', '.site-footer nav[aria-label="Services"] .footer-links']) {
        const list = document.querySelector(selector)
        if (list && !list.querySelector('a[href="/board-up"]')) {
          const item = document.createElement('li'), link = document.createElement('a')
          link.href = '/board-up'
          link.textContent = 'Emergency Board-Up'
          item.append(link)
          list.append(item)
        }
      }
    })
    const [left, right] = await Promise.all([snapshot(original), snapshot(migrated)])
    const differences = []
    if (left.overflow !== right.overflow) differences.push({ reason: 'new overflow', original: left.overflow, migrated: right.overflow })
    if (left.elements.length !== right.elements.length) differences.push({ reason: 'element count', original: left.elements.length, migrated: right.elements.length })
    for (let index = 0; index < Math.max(left.elements.length, right.elements.length); index++) {
      if (JSON.stringify(left.elements[index]) !== JSON.stringify(right.elements[index])) differences.push({ index, original: left.elements[index], migrated: right.elements[index] })
    }
    results.push({ page: name, width, originalOverflow: left.overflow, migratedOverflow: right.overflow, differences })
  }
  console.log(`${name}: ${widths.length} breakpoint widths checked`)
}
await writeFile(`${reportRoot}/breakpoint-results.json`, JSON.stringify({ reference: boardUpNav ? 'original HTML plus approved alignment, colors and Board-Up navigation' : colorTheme ? 'original HTML plus approved alignment and color theme' : approvedFixes ? 'original HTML plus user-approved alignment CSS' : 'original HTML', browser: browser.version(), dpr: 1, results }, null, 2))
await browser.close()
const failed = results.filter(result => result.differences.length)
console.log(`${results.length} comparisons; ${failed.length} failed`)
if (failed.length) process.exitCode = 1
