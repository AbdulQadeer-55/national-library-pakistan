// Production browser audit. Uses the existing Playwright installation, no new dependency.
import { createRequire } from 'node:module'
import { mkdir, writeFile, rename } from 'node:fs/promises'
const require = createRequire(
  new URL('../frontend/package.json', import.meta.url),
)
const { chromium } = require('@playwright/test')
const base = process.env.NLP_AUDIT_URL || 'http://127.0.0.1:4173/'
const out = 'docs/ui-review/motion'
await mkdir(`${out}/screenshots`, { recursive: true })
await mkdir(`${out}/recordings`, { recursive: true })
const browser = await chromium.launch()
const context = await browser.newContext({ reducedMotion: 'no-preference' })
const page = await context.newPage()
const errors = []
const failedRequests = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error')
    errors.push({ message: message.text(), location: message.location() })
})
page.on('response', (response) => {
  if (response.status() >= 400)
    failedRequests.push({ url: response.url(), status: response.status() })
})
await page.goto(`${base}#/site-directory`)
await page.locator('main h1').waitFor()
const routes = await page
  .locator('main a[href^="#/"]')
  .evaluateAll((links) => [
    ...new Set([
      '/',
      '/site-directory',
      ...links.map((a) => a.getAttribute('href').slice(1)),
    ]),
  ])
await page.goto(`${base}#/events`)
await page.locator('.news-card').first().waitFor()
routes.push(
  ...(await page
    .locator('.news-card a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href').slice(1)))),
)
const checks = [],
  failures = []
for (const width of [375, 768, 1440]) {
  await page.setViewportSize({ width, height: 900 })
  for (const route of routes) {
    await page.goto(`${base}#${route}`)
    await page.locator('main h1').waitFor()
    // Exercise observer registration on route changes and newly loaded lazy components.
    for (const progress of [0.35, 0.7, 1]) {
      await page.evaluate(
        (p) =>
          scrollTo(
            0,
            (document.documentElement.scrollHeight - innerHeight) * p,
          ),
        progress,
      )
      await page.waitForTimeout(80)
    }
    await page.waitForTimeout(1200)
    const result = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      running: document
        .querySelector('main')
        .getAnimations({ subtree: true })
        .filter((a) => a.playState === 'running').length,
      sacredAnimations:
        document.querySelector('.kb-literary')?.getAnimations({ subtree: true })
          .length || 0,
      brokenImages: [...document.images].filter(
        (i) => i.complete && !i.naturalWidth,
      ).length,
      motion: document.documentElement.dataset.motion,
    }))
    checks.push({ route, width, ...result })
    if (
      result.overflow ||
      result.running ||
      result.sacredAnimations ||
      result.brokenImages
    )
      failures.push({ route, width, ...result })
    if (
      [
        '/',
        '/about',
        '/website-design-development',
        '/digital-transformation',
      ].includes(route)
    ) {
      await page.evaluate(async () => {
        document
          .querySelectorAll('img[loading=lazy]')
          .forEach((i) => (i.loading = 'eager'))
        await document.fonts.ready
        await Promise.all(
          [...document.images].map((i) => i.decode().catch(() => {})),
        )
        scrollTo(0, 0)
      })
      await page.waitForTimeout(1200)
      const slug = route === '/' ? 'home' : route.slice(1)
      await page.screenshot({
        path: `${out}/screenshots/motion-${slug}-${width}.png`,
        fullPage: true,
        timeout: 60000,
      })
      if (route === '/') {
        await page.locator('footer').scrollIntoViewIfNeeded()
        await page.locator('footer').screenshot({
          path: `${out}/screenshots/footer-${width}.png`,
          style: '.kb-inspired-header { visibility: hidden !important; }',
        })
      }
    }
  }
  console.log(`Full motion: ${routes.length} routes at ${width}px`)
}
// One local frame-timing sample, not a field Core Web Vitals or physical-device benchmark.
await page.setViewportSize({ width: 1440, height: 900 })
await page.goto(`${base}#/`)
await page.evaluate(() => document.fonts.ready)
const frames = await page.evaluate(
  () =>
    new Promise((resolve) => {
      const gaps = []
      let previous = performance.now(),
        start = previous
      function tick(now) {
        gaps.push(now - previous)
        previous = now
        scrollTo(0, (now - start) * 1.5)
        if (now - start < 2400) requestAnimationFrame(tick)
        else {
          gaps.sort((a, b) => a - b)
          resolve({
            samples: gaps.length,
            medianMs: gaps[Math.floor(gaps.length * 0.5)],
            p95Ms: gaps[Math.floor(gaps.length * 0.95)],
            over33ms: gaps.filter((v) => v > 33.34).length,
            hardwareConcurrency: navigator.hardwareConcurrency,
          })
        }
      }
      requestAnimationFrame(tick)
    }),
)
await context.close()
// Record a representative normal-motion journey, including menu and calendar interactions.
const recording = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'no-preference',
  recordVideo: { dir: `${out}/recordings`, size: { width: 1440, height: 900 } },
})
const videoPage = await recording.newPage()
await videoPage.goto(`${base}#/`)
await videoPage.waitForTimeout(1400)
await videoPage.locator('.heritage-service').first().scrollIntoViewIfNeeded()
await videoPage.locator('.heritage-service').first().hover()
await videoPage.waitForTimeout(800)
await videoPage
  .locator('header')
  .getByRole('button', { name: 'Research & find', exact: true })
  .click()
await videoPage.waitForTimeout(500)
await videoPage.keyboard.press('Escape')
await videoPage.goto(`${base}#/about`)
await videoPage.locator('.heritage-timeline').scrollIntoViewIfNeeded()
await videoPage.waitForTimeout(1200)
await videoPage.goto(`${base}#/calendar`)
await videoPage.getByRole('button', { name: 'Next month' }).click()
await videoPage.waitForTimeout(800)
const video = videoPage.video()
await recording.close()
await rename(await video.path(), `${out}/recordings/institutional-motion.webm`)
await browser.close()
await writeFile(
  `${out}/browser-motion.json`,
  JSON.stringify(
    {
      routes: routes.length,
      widths: [375, 768, 1440],
      checks: checks.length,
      failures,
      errors,
      failedRequests,
      frames,
    },
    null,
    2,
  ) + '\n',
)
console.log(
  JSON.stringify({
    checks: checks.length,
    failures,
    errors,
    failedRequests,
    frames,
  }),
)
