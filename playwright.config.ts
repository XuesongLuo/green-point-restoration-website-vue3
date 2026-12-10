import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  workers: 2,
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: 'chromium',
    launchOptions: { args: ['--disable-gpu'] },
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    trace: 'retain-on-failure',
  },
  reporter: [['list'], ['json', { outputFile: 'docs/board-up/functional-results.json' }]],
  webServer: [
    { command: 'node scripts/serve-legacy.mjs', url: 'http://127.0.0.1:4174/homepage.html', reuseExistingServer: true },
    { command: 'node .output/server/index.mjs', url: 'http://127.0.0.1:4173', env: { PORT: '4173', HOST: '127.0.0.1' }, reuseExistingServer: true },
  ],
})
