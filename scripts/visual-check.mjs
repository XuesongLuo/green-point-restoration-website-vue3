import { chromium } from '@playwright/test'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
import { mkdir, writeFile, readFile, rm } from 'node:fs/promises'

const baselineOnly = process.argv.includes('--baseline')
const approvedFixes = process.argv.includes('--approved-fixes')
const colorTheme = process.argv.includes('--color-theme')
const boardUpNav = process.argv.includes('--board-up-nav')
const reportRoot = boardUpNav ? 'docs/board-up/regression' : colorTheme ? 'docs/color-optimization' : approvedFixes ? 'docs/alignment-fixes' : 'docs/migration'
const approvedCss = approvedFixes ? (await readFile('public/css/alignment-fixes.css', 'utf8')) + (colorTheme ? '\n' + await readFile('public/css/color-theme.css', 'utf8') : '') : null
const pageFilter = process.argv.find(arg => arg.startsWith('--page='))?.slice(7)
const pages = ['homepage', 'water-damage', 'fire-damage', 'mold-removal', 'full-restoration', 'about', 'customer-testimonials', 'contact', 'request-service', 'request-service-step2', 'request-service-complete'].filter(name => !pageFilter || name === pageFilter)
const viewports = [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 768, height: 1024 }, { width: 390, height: 844 }, { width: 375, height: 812 }]
if (approvedFixes) viewports.push({ width: 1100, height: 900 }, { width: 721, height: 900 })
const browser = await chromium.launch({ channel: 'chromium', args: ['--disable-gpu'] })
const context = await browser.newContext({ deviceScaleFactor: 1, colorScheme: 'light', reducedMotion: 'reduce' })
// External embeds are kept in the app. In comparisons only, make their contents deterministic.
await context.route(/https?:\/\/(?!127\.0\.0\.1|localhost)/, route => route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body style="margin:0;background:#fff"></body></html>' }))
const errors = []
const page = await context.newPage()
page.on('pageerror', error => errors.push(String(error)))
const results = []
for (const name of pages) {
  for (const viewport of viewports) {
    await page.setViewportSize(viewport)
    const dir = `${reportRoot}/evidence/${name}/${viewport.width}x${viewport.height}`
    await mkdir(dir, { recursive: true })
    for (const [label, port] of baselineOnly ? [['original', 4174]] : [['migrated', 4173]]) {
      const response = await page.goto(`http://127.0.0.1:${port}/${name}.html`, { waitUntil: 'networkidle' })
      if (response.status() !== 200) throw new Error(`${name}: ${response.status()}`)
      if (label === 'original' && approvedCss) await page.addStyleTag({ content: approvedCss })
      if (label === 'original' && colorTheme && name === 'homepage') await page.evaluate(() => document.body.classList.add('page-home'))
      if (label === 'original' && boardUpNav) await page.evaluate(() => {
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
      await page.evaluate(async () => {
        document.querySelectorAll('img').forEach(img => { img.loading = 'eager' })
        await Promise.all([...document.images].map(img => img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r })))
        await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
        await document.fonts.ready
      })
      await page.waitForTimeout(100)
      await page.screenshot({ path: `${dir}/${label}.png`, fullPage: true, animations: 'disabled', mask: [page.locator('iframe')], maskColor: '#ffffff' })
      if (baselineOnly) results.push({ page: name, viewport, path: `${dir}/original.png` })
    }
    if (!baselineOnly) {
      const original = PNG.sync.read(await readFile(`${dir}/original.png`))
      const migrated = PNG.sync.read(await readFile(`${dir}/migrated.png`))
      const sameSize = original.width === migrated.width && original.height === migrated.height
      let differentPixels = null
      let nonAntialiasedPixels = null
      if (sameSize) {
        const diff = new PNG({ width: original.width, height: original.height })
        differentPixels = pixelmatch(original.data, migrated.data, diff.data, original.width, original.height, { threshold: 0, includeAA: true })
        nonAntialiasedPixels = pixelmatch(original.data, migrated.data, null, original.width, original.height, { threshold: 0, includeAA: false })
        if (differentPixels) await writeFile(`${dir}/diff.png`, PNG.sync.write(diff))
        else await rm(`${dir}/diff.png`, { force: true })
      }
      results.push({ page: name, viewport, original: [original.width, original.height], migrated: [migrated.width, migrated.height], differentPixels, nonAntialiasedPixels })
      console.log(name, viewport.width, sameSize ? `${differentPixels} different pixels; ${nonAntialiasedPixels} excluding edge antialiasing` : 'SIZE MISMATCH')
    }
  }
  if (baselineOnly) console.log(`Baseline captured: ${name}`)
}
await writeFile(`${reportRoot}/${baselineOnly ? 'baseline' : 'visual-results'}${pageFilter ? `-${pageFilter}` : ''}.json`, JSON.stringify({ date: new Date().toISOString(), reference: boardUpNav ? 'original HTML plus approved alignment, colors and Board-Up navigation' : colorTheme ? 'original HTML plus approved alignment and color theme' : approvedFixes ? 'original HTML plus user-approved alignment CSS' : 'original HTML', browser: browser.version(), dpr: 1, gpu: 'disabled', externalEmbeds: 'blank network response and white screenshot mask in test only; dimensions and src checked separately', results, errors }, null, 2))
await browser.close()
if (errors.length || (!baselineOnly && results.some(result => result.nonAntialiasedPixels !== 0))) process.exitCode = 1
