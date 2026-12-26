import { useEffect } from 'react'
import { useMotionPreferences } from './preferences'
import { quietDevice } from './tokens'

/**
 * Page-wide behaviour: the header's compact state, elements marked data-reveal,
 * and the perspective tilt of elements marked data-tilt.
 */
export function useMotionSystem(pathname: string) {
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return
    const header = document.querySelector<HTMLElement>('header')
    const quiet = quietDevice()
    document.documentElement.dataset.motionQuality = quiet ? 'quiet' : 'full'
    let frame = 0
    const update = () => {
      frame = 0
      if (header) header.dataset.scrolled = String(window.scrollY > 24)
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', scroll, { passive: true })

    let observer: IntersectionObserver | undefined
    const show = (node: Element) => node.classList.add('is-in')
    const scan = () => {
      main.querySelectorAll('[data-reveal]:not(.is-in)').forEach((node) => {
        if (observer && !reduced) observer.observe(node)
        else show(node)
      })
    }
    if ('IntersectionObserver' in window)
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries)
            // Anything already scrolled past counts as seen.
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              show(entry.target)
              observer?.unobserve(entry.target)
            }
        },
        { threshold: 0.08 },
      )
    scan()
    const mutations = new MutationObserver(scan)
    mutations.observe(main, { childList: true, subtree: true })

    let tilted: HTMLElement | null = null
    const flatten = () => {
      tilted?.style.removeProperty('--tilt-x')
      tilted?.style.removeProperty('--tilt-y')
      tilted = null
    }
    const tilt = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const node = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-tilt]') : null
      if (node !== tilted) flatten()
      if (!node) return
      tilted = node
      const box = node.getBoundingClientRect()
      node.style.setProperty('--tilt-y', `${(((event.clientX - box.left) / box.width - 0.5) * 13).toFixed(2)}deg`)
      node.style.setProperty('--tilt-x', `${((0.5 - (event.clientY - box.top) / box.height) * 11).toFixed(2)}deg`)
    }
    if (!reduced && !quiet) main.addEventListener('pointermove', tilt, { passive: true })
    main.addEventListener('pointerleave', flatten)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', scroll)
      main.removeEventListener('pointermove', tilt)
      main.removeEventListener('pointerleave', flatten)
      flatten()
      observer?.disconnect()
      mutations.disconnect()
    }
  }, [pathname, reduced])
}
