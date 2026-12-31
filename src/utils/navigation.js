/**
 * Smoothly navigates to an in-page section, triggers a subtle page sweep cue,
 * and highlights the arriving section.
 */
export const navigateToSection = (href) => {
  if (!href || !href.startsWith('#')) return

  window.dispatchEvent(new CustomEvent('sv-page-navigate', { detail: { href } }))

  if (href === '#home') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const target = document.querySelector(href)
  if (!target) return

  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  target.classList.remove('section-arrival-flash')
  void target.offsetWidth
  target.classList.add('section-arrival-flash')
  window.setTimeout(() => {
    target.classList.remove('section-arrival-flash')
  }, 1100)
}
