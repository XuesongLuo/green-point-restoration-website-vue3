type PixelQueue = ((...args: unknown[]) => void) & { q: IArguments[] }
declare global { interface Window { oaiq?: PixelQueue } }

export default defineNuxtPlugin(() => {
  const pixelId = useRuntimeConfig().public.openaiPixelId
  if (!pixelId || window.oaiq) return
  const queue = function () { queue.q.push(arguments) } as PixelQueue
  queue.q = []
  window.oaiq = queue
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js'
  document.head.appendChild(script)
  queue('init', { pixelId })
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element) || !target.closest('a[href^="tel:"]')) return
    try { window.oaiq?.('measure', 'custom', { type: 'custom' }, { custom_event_name: 'phone_click' }) } catch { /* Measurement must not block calls. */ }
  })
})
