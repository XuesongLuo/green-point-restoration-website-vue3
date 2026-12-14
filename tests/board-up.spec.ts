import { test, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

test('board-up has a permanent server-rendered URL and honest pending states', async ({ page, request }) => {
  const response = await request.get('/board-up')
  expect(response.status()).toBe(200)
  const html = await response.text()
  expect(html).toContain('Emergency Board-Up')
  expect(html).toContain('Request Board-Up Service')
  expect(html).toContain('https://greenpointrestore.com/board-up')
  expect(html).not.toContain('smtpPassword')
  await page.goto('/board-up')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Emergency Board-Up')
  for (const name of ['Our Services', 'Board-Up Pricing', 'Request Board-Up Service']) await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
  await expect(page.locator('.bu-header-phone')).toHaveAttribute('href', 'tel:+17148829008')
  await expect(page.locator('.bu-service-card')).toHaveCount(3)
  await expect(page.locator('#pricing')).toContainText('Santa Monica, CA')
  await expect(page.locator('.bu-price-item dt')).toHaveText(['Board-Up', 'Labor & Materials', 'Night Work', 'Residential', 'Commercial', 'Mobilization'])
  await expect(page.locator('.bu-price-item dd')).toHaveText(['$10 / sq. ft.', '$150 / hour', '$225 / hour', '$550 / job', '$850 / job', '$200 / each'])
  await expect(page.locator('#bu-form-unavailable')).toBeVisible()
  await expect(page.locator('.bu-submit')).toBeDisabled()
  expect(await (await request.get('/api/board-up/availability')).json()).toEqual({ available: false })
  const unavailable = await request.post('/api/board-up', { data: { name: 'Test', address: 'Test', phone: '7145550100', situation: 'Test' } })
  expect(unavailable.status()).toBe(503)
  expect((await unavailable.json()).statusMessage).toContain('currently unavailable')
})

test('board-up is usable at narrow mobile widths and across breakpoints', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  const results = []
  await mkdir('docs/board-up/evidence', { recursive: true })
  for (const width of [320, 360, 375, 390, 640, 641, 768, 900, 901, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/board-up')
    await page.locator('.bu-brand img').evaluate(img => (img as HTMLImageElement).decode())
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`).toBe(true)
    await expect(page.locator('.bu-header-phone')).toBeVisible()
    if (width <= 640) {
      const field = await page.locator('#bu-name').boundingBox()
      expect(field!.y + field!.height).toBeLessThan(650)
    }
    await expect(page.locator('#bu-situation')).not.toHaveAttribute('required')
    await expect(page.locator('.bu-mobile-call')).toHaveCount(0)
    const fieldWidths = await page.locator('.bu-field input, .bu-field textarea').evaluateAll(elements => elements.map(el => {
      const rect = el.getBoundingClientRect()
      return { left: rect.left, right: rect.right, fontSize: getComputedStyle(el).fontSize }
    }))
    for (const field of fieldWidths) {
      expect(field.left).toBeGreaterThanOrEqual(0)
      expect(field.right).toBeLessThanOrEqual(width)
      expect(field.fontSize).toBe('16px')
    }
    if ([320, 390, 768, 1440].includes(width)) await page.screenshot({ path: `docs/board-up/evidence/${width}.png`, fullPage: true, animations: 'disabled' })
    results.push({ width, noOverflow: true, fieldWidths })
  }
  expect(errors).toEqual([])
  await writeFile('docs/board-up/layout-results.json', JSON.stringify(results, null, 2))
})

test('board-up can be reached from existing site navigation', async ({ page }) => {
  await page.goto('/homepage.html')
  await page.locator('.nav-item-has-dropdown').hover()
  await page.locator('.dropdown-menu').getByRole('link', { name: 'Emergency Board-Up' }).click()
  await expect(page).toHaveURL(/\/board-up$/)
  await page.locator('.bu-brand').click()
  await expect(page).toHaveURL('http://127.0.0.1:4173/')
  await expect(page.locator('link[href^="/css/board-up.css"]')).toHaveCount(0)
})
