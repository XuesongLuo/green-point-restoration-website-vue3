interface LegacyPageOptions {
  title: string
  styles: string[]
  bodyClass?: string
  canonical?: string
}

/** Keep original per-page stylesheet order; head entries are disposed with the page. */
export function useLegacyPage(options: LegacyPageOptions) {
  useHead({
    title: options.title,
    htmlAttrs: { lang: 'en' },
    bodyAttrs: { class: options.bodyClass || '' },
    link: [
      ...[...options.styles, 'color-theme'].map((name, index) => ({
        key: `page-css-${index}`,
        rel: 'stylesheet' as const,
        href: `/css/${name}.css${name === 'homepage' ? '?v=20261210-nav-gutter' : name === 'board-up' ? '?v=20261212-readable' : ''}`,
      })),
      ...(options.canonical ? [{ rel: 'canonical' as const, href: options.canonical }] : []),
    ],
  })
}
