import { useEffect } from 'react'
import { useMotionPreferences } from './preferences'
import { quietDevice, readMotionTokens } from './tokens'

const selector = [
  'h1:not(.rise)',
  '.heritage-section h2',
  '.nlp-content > h2',
  '.dp-section > h2',
  '.office-contact-panel > h2',
  '.library-social-panel h2',
  '.heritage-service',
  '.heritage-collection',
  '.news-card',
  '.phase9-card',
  '.phase9-form',
  '.dp-overview-link',
  '.service-link-grid > a',
  '.service-editions > article',
  '.service-documents > article',
  '.service-feature',
  '.nlp-doc-card',
  '.heritage-hours',
  '.library-social-cards > li',
  '.office-card',
  '.cal-entry',
  '.dp-capabilities > *',
  '.dp-details > *',
  '.dp-portrait',
  '.dp-skills li',
  '.heritage-timeline li',
  '.nlp-photo-frame',
  '.service-stats > div',
  '.heritage-stat-grid > div',
].join(',')

export function useMotionSystem(pathname: string) {
  const { reduced } = useMotionPreferences()
  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main) return
    const header = document.querySelector<HTMLElement>('header')
    const footer = document.querySelector<HTMLElement>('.heritage-footer')
    const quiet = quietDevice()
    document.documentElement.dataset.motionQuality = quiet ? 'quiet' : 'full'
    const tokens = readMotionTokens()
    const animations = new Map<Element, Animation>()
    const registered = new WeakSet<Element>()
    let scrollFrame = 0,
      scanFrame = 0
    let observer: IntersectionObserver | undefined
    let mutations: MutationObserver | undefined
    const illustration = main.querySelector<HTMLElement>(
      '[data-motion-hero-image="illustration"] img',
    )
    let timeline: HTMLElement | null = null
    let timelineVisible = false
    let heroVisible = true

    const play = (
      node: Element,
      frames: Keyframe[],
      duration: number,
      delay = 0,
    ) => {
      if (reduced || !node.animate || node.contains(document.activeElement)) {
        return
      }
      try {
        animations.get(node)?.cancel()
        const animation = node.animate(frames, {
          duration,
          delay,
          easing: tokens.ease,
          fill: 'backwards',
        })
        animations.set(node, animation)
        animation.onfinish = () => {
          if (animations.get(node) === animation) animations.delete(node)
          animation.cancel()
        }
      } catch {
        /* CSS leaves the final content visible if an API is unavailable. */
      }
    }
    const reveal = (node: HTMLElement) => {
      node.dataset.motionSeen = 'true'
      const delay =
        Math.min(
          Array.from(node.parentElement?.children || []).indexOf(node),
          4,
        ) * tokens.stagger
      const heading = node.matches('h1, h2')
      if (!quiet && node.matches('.nlp-photo-frame, .dp-portrait')) {
        play(
          node,
          [{ clipPath: 'inset(0 0 12% 0)' }, { clipPath: 'inset(0 0 0% 0)' }],
          tokens.section,
        )
      } else if (!quiet && node.matches('h1')) {
        // Page titles rise out of a mask, like the headings on the homepage.
        play(
          node,
          [
            { transform: 'translateY(70%)', clipPath: 'inset(-10% 0 78% 0)' },
            { transform: 'translateY(0)', clipPath: 'inset(-10% 0 -15% 0)' },
          ],
          tokens.section,
        )
      } else {
        // A short travel distance keeps text readable throughout the reveal.
        const offset = quiet ? 5 : heading ? 12 : 8
        play(
          node,
          [{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0)' }],
          quiet ? tokens.component : tokens.section,
          quiet || heading ? 0 : delay,
        )
      }
      if (node.matches('.heritage-timeline li')) {
        const year = node.querySelector('time')
        if (year)
          play(
            year,
            [
              { transform: 'translateX(-12px)' },
              { transform: 'translateX(0)' },
            ],
            tokens.section,
            tokens.stagger,
          )
      }
    }
    const scan = () => {
      if (!observer) return
      timeline = main.querySelector<HTMLElement>('.heritage-timeline')
      if (timeline && !registered.has(timeline)) {
        registered.add(timeline)
        observer.observe(timeline)
      }
      main.querySelectorAll<HTMLElement>(selector).forEach((node) => {
        if (
          registered.has(node) ||
          node.closest(
            '.kb-literary, [lang="ar"], [lang="ur"], .nlp-photo-contain',
          )
        )
          return
        // Manuscripts, official portraits and logos stay visually unaltered.
        if (
          node.matches('.nlp-photo-frame') &&
          node.querySelector('img[src*="manuscripts/"]')
        )
          return
        registered.add(node)
        observer?.observe(node)
      })
    }
    const updateScroll = () => {
      scrollFrame = 0
      if (header) header.dataset.scrolled = String(window.scrollY > 24)
      if (
        !reduced &&
        !quiet &&
        heroVisible &&
        illustration &&
        window.innerWidth >= 1024
      ) {
        illustration.style.setProperty(
          '--hero-depth',
          `${Math.min(window.scrollY * 0.035, 16)}px`,
        )
      }
      if (timeline && timelineVisible) {
        const rect = timeline.getBoundingClientRect()
        const progress = reduced
          ? 1
          : Math.min(
              1,
              Math.max(0, (innerHeight * 0.75 - rect.top) / rect.height),
            )
        timeline.style.setProperty('--timeline-progress', String(progress))
      }
    }
    const scroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll)
    }
    const focus = (event: FocusEvent) => {
      for (const [node, animation] of animations) {
        if (node.contains(event.target as Node)) {
          animation.cancel()
          animations.delete(node)
        }
      }
    }

    if (
      !reduced &&
      'IntersectionObserver' in window &&
      typeof Element.prototype.animate === 'function'
    ) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const node = entry.target as HTMLElement
            if (node === illustration?.parentElement) {
              heroVisible = entry.isIntersecting
              return
            }
            if (node.matches('.heritage-timeline')) {
              timelineVisible = entry.isIntersecting
              scroll()
              return
            }
            if (entry.isIntersecting) {
              observer?.unobserve(node)
              reveal(node)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
      )
      if (illustration?.parentElement)
        observer.observe(illustration.parentElement)
      scan()
      footer
        ?.querySelectorAll('.footer-masthead, .heritage-footer-grid > *')
        .forEach((node) => {
          if (!node.hasAttribute('data-motion-seen')) observer?.observe(node)
        })
      mutations = new MutationObserver((records) => {
        if (
          !records.some((record) =>
            Array.from(record.addedNodes).some((node) => node.nodeType === 1),
          ) ||
          scanFrame
        )
          return
        scanFrame = requestAnimationFrame(() => {
          scanFrame = 0
          scan()
        })
      })
      mutations.observe(main, { childList: true, subtree: true })
      main
        .querySelectorAll('.motion-line > span')
        .forEach((line, index) =>
          play(
            line,
            [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
            tokens.hero,
            index * tokens.stagger,
          ),
        )
      main
        .querySelectorAll(
          '.hero-intro > .heritage-kicker, .heritage-hero-lead, .hero-links, .hero-catalogue',
        )
        .forEach((node, index) =>
          play(
            node,
            [{ transform: 'translateY(12px)' }, { transform: 'translateY(0)' }],
            tokens.section,
            index * tokens.stagger,
          ),
        )
      if (illustration?.parentElement)
        play(
          illustration.parentElement,
          [{ clipPath: 'inset(0 0 7% 0)' }, { clipPath: 'inset(0)' }],
          tokens.hero,
        )
      main
        .querySelectorAll('.heritage-motif path')
        .forEach((path, index) =>
          play(
            path,
            [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
            tokens.hero,
            index * tokens.stagger,
          ),
        )
    }
    updateScroll()
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll, { passive: true })
    main.addEventListener('focusin', focus)
    footer?.addEventListener('focusin', focus)
    return () => {
      observer?.disconnect()
      mutations?.disconnect()
      cancelAnimationFrame(scrollFrame)
      cancelAnimationFrame(scanFrame)
      animations.forEach((animation) => animation.cancel())
      animations.clear()
      illustration?.style.removeProperty('--hero-depth')
      timeline?.style.removeProperty('--timeline-progress')
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      main.removeEventListener('focusin', focus)
      footer?.removeEventListener('focusin', focus)
    }
  }, [pathname, reduced])
}
