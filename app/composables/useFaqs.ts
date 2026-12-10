export function useFaqs() {
  function closeOtherFaqs(event: MouseEvent) {
    const target = event.target
    if (!(target instanceof Element) || !target.matches('details.faq summary')) return
    const current = target.parentElement
    document.querySelectorAll<HTMLDetailsElement>('details.faq[open]').forEach(details => {
      if (details !== current) details.open = false
    })
  }
  return { closeOtherFaqs }
}
