type PixelQueue = ((...args: unknown[]) => void) & { q: IArguments[] }
declare global { interface Window { oaiq?: PixelQueue } }

export default defineNuxtPlugin(() => {
  const pixelId = useRuntimeConfig().public.openaiPixelId
  if (!pixelId || window.oaiq) return
  const queue = function () { queue.q.push(arguments) } as PixelQueue
  queue.q = []
  window.oaiq = queue
  // Initialize while the original landing URL (and any oppref) is still available.
  // The SDK captures and stores oppref automatically, subject to measurement consent.
  queue('init', { pixelId })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js'
  document.head.prepend(script)

  // Capture both contact actions before navigation to a phone or email handler.
  // A click alone does not imply a completed call, email, or lead submission.
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return
    const href = target.closest('a[href]')?.getAttribute('href')?.trim().toLowerCase()
    const eventName = href?.startsWith('tel:') ? 'phone_click'
      : href?.startsWith('mailto:') ? 'email_click' : null
    if (!eventName) return
    try {
      window.oaiq?.('measure', 'custom', { type: 'custom' }, { custom_event_name: eventName })
    } catch { /* Measurement must not block contact actions. */ }
  }, { capture: true })
})
