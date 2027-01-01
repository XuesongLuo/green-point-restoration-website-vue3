import { test, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'

test('board-up has a permanent server-rendered URL and honest pending states', async ({ page, request }) => {
  const response = await request.get('/board-up')
  expect(response.status()).toBe(200)
  const html = await response.text()
  expect(html).toContain('Emergency Board-Up')
  expect(html).toContain('Email for Help')
  expect(html).toContain('https://greenpointrestore.com/board-up')
  expect(html).not.toContain('smtpPassword')
  await page.goto('/board-up')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Emergency Board-Up')
  await expect(page.locator('#open-email')).toBeVisible()
  await page.locator('#open-rates').click()
  await expect(page.getByRole('dialog', { name: 'Board-Up Pricing' })).toBeVisible()
  await expect(page.locator('.bu-header-phone')).toHaveAttribute('href', 'tel:+17148829008')
  await expect(page.locator('#pricing')).toContainText('Santa Monica, CA')
  await expect(page.locator('.bu-price-item dt')).toHaveText(['Board-Up', 'Labor & Materials', 'Night Work', 'Residential', 'Commercial', 'Mobilization'])
  await expect(page.locator('.bu-price-item dd')).toHaveText(['$10 / sq. ft.', '$150 / hour', '$225 / hour', '$550 / job', '$850 / job', '$200 / each'])
  await page.locator('#pricing .close').click()
  await page.locator('#open-email').click()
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
    await page.setViewportSize({ width, height: width <= 640 ? 740 : 900 })
    await page.goto('/board-up')
    await page.locator('.bu-brand img').evaluate(img => (img as HTMLImageElement).decode())
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`).toBe(true)
    await expect(page.locator('.bu-header-phone')).toBeVisible()
    if (width <= 640) {
      const bounds = await page.locator('#open-rates').boundingBox()
      expect(bounds!.y + bounds!.height).toBeLessThan(740)
    }
    const buttons = await page.locator('.actions .action').evaluateAll(nodes => nodes.map(el => ({ width: el.getBoundingClientRect().width, height: el.getBoundingClientRect().height })))
    expect(Math.abs(buttons[0]!.width - buttons[1]!.width)).toBeLessThan(1)
    expect(Math.abs(buttons[0]!.height - buttons[1]!.height)).toBeLessThan(1)
    if ([320, 390, 768, 1440].includes(width)) await page.screenshot({ path: `docs/board-up/evidence/${width}.png`, fullPage: true, animations: 'disabled' })
    await page.locator('#open-email').click()
    await expect(page.getByRole('dialog', { name: 'Email for Help' })).toBeVisible()

    await expect(page.locator('#bu-situation')).not.toHaveAttribute('required')
    await expect(page.locator('.bu-mobile-call')).toHaveCount(0)
    const fieldWidths = await page.locator('#request-service input:not(#bu-website), #request-service textarea').evaluateAll(elements => elements.map(el => {
      const rect = el.getBoundingClientRect()
      return { left: rect.left, right: rect.right, fontSize: getComputedStyle(el).fontSize }
    }))
    for (const field of fieldWidths) {
      expect(field.left).toBeGreaterThanOrEqual(0)
      expect(field.right).toBeLessThanOrEqual(width)
      expect(field.fontSize).toBe('16px')
    }
    await page.locator('#request-service .close').click()
    results.push({ width, noOverflow: true, fieldWidths })
  }
  expect(errors).toEqual([])
  await writeFile('docs/board-up/layout-results.json', JSON.stringify(results, null, 2))
})

test('board-up can be reached from existing site navigation', async ({ page }) => {
  await page.goto('/homepage.html')
  await page.locator('#services').getByRole('link', { name: 'Emergency Board-Up' }).click()
  await expect(page).toHaveURL(/\/board-up$/)
  await page.locator('.bu-brand').click()
  await expect(page).toHaveURL('http://127.0.0.1:4173/')
  await expect(page.locator('link[href^="/css/board-up.css"]')).toHaveCount(0)
})
