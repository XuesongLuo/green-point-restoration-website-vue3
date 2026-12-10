/** Original menu behavior, with listener cleanup for Vue page changes. */
export function useNavigation() {
  let dispose = () => {}
  onMounted(() => {
    const button = document.querySelector<HTMLButtonElement>('.hamburger')
    const nav = document.getElementById('primary-nav')
    const header = document.querySelector<HTMLElement>('.site-header')
    const backdrop = document.querySelector<HTMLElement>('.nav-backdrop')
    if (!button || !nav || !header || !backdrop) return
    const controller = new AbortController()
    const { signal } = controller
    function closeMenu() {
      nav!.setAttribute('data-collapsed', 'true')
      button!.setAttribute('aria-expanded', 'false')
      button!.classList.remove('is-open')
      backdrop!.hidden = true
      document.body.classList.remove('menu-open')
      nav!.querySelectorAll('.nav-item-has-dropdown.is-open').forEach(item => item.classList.remove('is-open'))
    }
    function setMenuTop() {
      document.documentElement.style.setProperty('--menu-top', `${Math.round(header!.getBoundingClientRect().height)}px`)
    }
    button.addEventListener('click', () => {
      if (nav.getAttribute('data-collapsed') === 'true') {
        setMenuTop()
        nav.setAttribute('data-collapsed', 'false')
        button.setAttribute('aria-expanded', 'true')
        button.classList.add('is-open')
        backdrop.hidden = false
        document.body.classList.add('menu-open')
      } else closeMenu()
    }, { signal })
    const reposition = () => { if (nav.getAttribute('data-collapsed') === 'false') setMenuTop() }
    window.addEventListener('resize', reposition, { signal })
    window.addEventListener('scroll', reposition, { passive: true, signal })
    backdrop.addEventListener('click', closeMenu, { signal })
    nav.querySelectorAll('a').forEach(link => {
      if (!link.closest('.nav-item-has-dropdown')) link.addEventListener('click', closeMenu, { signal })
    })
    const serviceItem = nav.querySelector('.nav-item-has-dropdown')
    serviceItem?.querySelector(':scope > a, :scope > span')?.addEventListener('click', event => {
      if (window.innerWidth <= 1000) {
        event.preventDefault()
        event.stopPropagation()
        serviceItem.classList.toggle('is-open')
      }
    }, { signal })
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.getAttribute('data-collapsed') === 'false') closeMenu()
    }, { signal })
    dispose = () => {
      controller.abort()
      closeMenu()
      document.documentElement.style.removeProperty('--menu-top')
    }
  })
  onBeforeUnmount(() => dispose())
}
