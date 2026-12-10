export function useReviews() {
  let dispose = () => {}
  onMounted(() => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>('.review-card').forEach(card => {
        const text = card.querySelector<HTMLElement>('.review-text')
        const button = card.querySelector<HTMLButtonElement>('.review-toggle')
        if (!text || !button) return
        if (text.scrollHeight <= text.clientHeight + 2) {
          button.style.display = 'none'
          text.classList.add('no-clamp')
          return
        }
        button.addEventListener('click', () => {
          button.textContent = card.classList.toggle('expanded') ? 'Read less' : 'Read more'
        }, { signal: controller.signal })
      })
    }, 50)
    dispose = () => { window.clearTimeout(timer); controller.abort() }
  })
  onBeforeUnmount(() => dispose())
}
