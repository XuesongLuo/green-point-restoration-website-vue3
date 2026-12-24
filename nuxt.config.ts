// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-09',
  devtools: { enabled: false },
  vue: { compilerOptions: { whitespace: 'preserve' } },
  runtimeConfig: {
    public: { openaiPixelId: 'AgdQCn25iw3G1bMtUU9CvE' },
    smtpHost: '',
    smtpPort: 587,
    smtpSecure: false,
    smtpUser: '',
    smtpPassword: '',
    boardUpTo: '',
    boardUpFrom: '',
  },
  routeRules: {
    '/index.html': { redirect: { to: '/', statusCode: 301 } },
    '/smoke-fire-damage.html': { redirect: { to: '/fire-damage.html', statusCode: 301 } },
    '/about copy.html': { redirect: { to: '/about.html', statusCode: 301 } }
  }
})
