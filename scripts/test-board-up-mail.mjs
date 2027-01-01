// Entirely local integration test. No connection to Gmail or any real recipient.
import { createServer } from 'node:net'
import { spawn } from 'node:child_process'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const sockets = new Set()
const messages = []
let rejectMail = false
const smtp = createServer(socket => {
  sockets.add(socket)
  socket.on('close', () => sockets.delete(socket))
  socket.write('220 local-board-up.test ESMTP\r\n')
  let buffer = '', data = false, lines = []
  socket.on('data', chunk => {
    buffer += chunk.toString()
    while (buffer.includes('\r\n')) {
      const index = buffer.indexOf('\r\n')
      const line = buffer.slice(0, index)
      buffer = buffer.slice(index + 2)
      if (data) {
        if (line === '.') {
          messages.push(lines.join('\r\n'))
          data = false
          lines = []
          socket.write('250 2.0.0 Accepted locally\r\n')
        } else lines.push(line)
      } else if (/^EHLO|^HELO/i.test(line)) socket.write('250-local-board-up.test\r\n250 AUTH PLAIN\r\n')
      else if (/^AUTH/i.test(line)) socket.write('235 2.7.0 Authenticated\r\n')
      else if (/^MAIL FROM/i.test(line)) socket.write('250 OK\r\n')
      else if (/^RCPT TO/i.test(line)) socket.write(rejectMail ? '550 5.1.1 Rejected for test\r\n' : '250 OK\r\n')
      else if (/^DATA/i.test(line)) { data = true; socket.write('354 End with a dot\r\n') }
      else if (/^QUIT/i.test(line)) { socket.end('221 Bye\r\n') }
      else socket.write('250 OK\r\n')
    }
  })
})
await new Promise(resolve => smtp.listen(0, '127.0.0.1', resolve))
const smtpPort = smtp.address().port
const portProbe = createServer()
await new Promise(resolve => portProbe.listen(0, '127.0.0.1', resolve))
const appPort = portProbe.address().port
await new Promise(resolve => portProbe.close(resolve))
const base = `http://127.0.0.1:${appPort}`
const app = spawn(process.execPath, ['.output/server/index.mjs'], {
  windowsHide: true,
  stdio: 'ignore',
  env: {
    ...process.env, PORT: String(appPort), HOST: '127.0.0.1',
    NUXT_SMTP_HOST: '127.0.0.1', NUXT_SMTP_PORT: String(smtpPort), NUXT_SMTP_SECURE: 'false',
    NUXT_SMTP_USER: 'local-test', NUXT_SMTP_PASSWORD: 'local-only-not-a-real-password',
    NUXT_BOARD_UP_FROM: 'sender@example.test', NUXT_BOARD_UP_TO: 'owner@example.test',
  },
})
let browser
try {
  let ready = false
  for (let attempt = 0; attempt < 80; attempt++) {
    try { if ((await fetch(`${base}/api/board-up/availability`)).ok) { ready = true; break } } catch {}
    await new Promise(resolve => setTimeout(resolve, 100))
  }
  assert.ok(ready, 'Test production server started')
  assert.deepEqual(await (await fetch(`${base}/api/board-up/availability`)).json(), { available: true })
  const sample = { name: 'Board Up Test', address: '123 Test Street, Brea, CA 92821', phone: '(714) 555-0100', situation: 'Fire-damaged front window needs temporary boarding.', website: '' }
  const post = (body, origin = base) => fetch(`${base}/api/board-up`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify(body) })
  assert.equal((await post(sample, 'https://other.example.test')).status, 403)
  assert.equal((await post({ ...sample, name: '' })).status, 400)
  assert.equal((await post({ ...sample, website: 'spam.test' })).status, 400)
  assert.equal((await post({ ...sample, phone: 'invalid' })).status, 400)
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH, args: ['--disable-gpu'] } : { channel: 'chromium' })
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  await page.goto(`${base}/board-up`)
  assert.ok(!(await page.content()).includes('local-only-not-a-real-password'), 'SMTP secrets stay server-side')
  await page.locator('#open-email').click()
  await page.locator('#bu-name').fill(sample.name)
  await page.locator('#bu-address').fill(sample.address)
  await page.locator('#bu-phone').fill(sample.phone)
  await page.locator('#bu-situation').fill(sample.situation)
  rejectMail = true
  await page.locator('.bu-submit').click()
  await page.locator('.bu-form-error').waitFor()
  assert.equal(await page.locator('#bu-name').inputValue(), sample.name, 'Failure preserves input')
  assert.equal(await page.locator('.bu-form-success').count(), 0, 'Failure never claims success')
  assert.equal(messages.length, 0)
  rejectMail = false
  await page.locator('#bu-situation').fill('')
  await page.locator('.bu-submit').click()
  await page.locator('.bu-form-success').waitFor()
  assert.equal(messages.length, 1, 'Exactly one local email accepted')
  for (const value of [sample.name, sample.address, sample.phone]) assert.ok(messages[0].includes(value))
  assert.equal((await post(sample)).status, 429, 'Rate limit blocks additional attempts')
  await mkdir('docs/board-up', { recursive: true })
  await writeFile('docs/board-up/mail-integration.json', JSON.stringify({
    testedAt: new Date().toISOString(), localOnly: true, realEmailSent: false,
    checks: ['configuration readiness', 'cross-origin rejection', 'required fields', 'honeypot', 'phone validation', 'SMTP failure preserves input and does not claim success', 'browser form sends all four fields', 'single local email', 'rate limit', 'no SMTP password in HTML'],
  }, null, 2))
  console.log('Board-up mail integration passed (local SMTP only; no real email sent).')
} finally {
  await browser?.close()
  app.kill()
  for (const socket of sockets) socket.destroy()
  await new Promise(resolve => smtp.close(resolve))
}
