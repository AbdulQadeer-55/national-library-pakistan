// Uses the project's Playwright and an optional external axe-core installation.
// Example: NLP_AXE_PATH=/tmp/audit/node_modules/axe-core/axe.min.js node scripts/audit-ui.mjs after
import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const require = createRequire(new URL('../frontend/package.json', import.meta.url))
const { chromium } = require('@playwright/test')
const phase = process.argv[2] || 'after'
const menusOnly = process.argv.includes('--menus-only')
if (!['before', 'after'].includes(phase)) throw new Error('Use before or after')
const base = process.env.NLP_AUDIT_URL || 'http://127.0.0.1:5173/'
const output = resolve(process.env.NLP_AUDIT_OUTPUT || 'docs/ui-review')
const captures = resolve(process.env.NLP_AUDIT_CAPTURES || 'frontend/test-results/ui-review')
await mkdir(`${output}/screenshots`, { recursive: true })
await mkdir(captures, { recursive: true })
const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({ reducedMotion: 'reduce' })
const page = await context.newPage()
const errors = []
page.on('pageerror', error => errors.push(error.message))
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text())
})
const failedRequests = []
page.on('response', response => {
  if (response.status() >= 400 && response.url().startsWith(base)) {
    failedRequests.push({ url: response.url(), status: response.status() })
  }
})
await page.goto(`${base}#/site-directory`)
await page.locator('main h1').waitFor()
const routes = await page.locator('main a[href^="#/"]').evaluateAll(links =>
  [...new Set(['/', '/site-directory', ...links.map(a => a.getAttribute('href').slice(1))])])
await page.goto(`${base}#/events`)
await page.locator('.news-card').first().waitFor()
routes.push(...await page.locator('.news-card a').evaluateAll(links => links.map(a => a.getAttribute('href').slice(1))))
const widths = menusOnly ? [] : phase === 'before' ? [375, 768, 1440] : [320, 375, 425, 768, 1024, 1280, 1440, 1920, 2560]
const representatives = new Set(['/', '/collections', '/website-design-development', '/feedback'])
const results = []
const violations = []
for (const width of widths) {
  await page.setViewportSize({ width, height: 900 })
  for (const path of routes) {
    await page.goto(`${base}#${path}`)
    await page.waitForTimeout(100)
    await page.locator('main h1').waitFor()
    if (path === '/library-rates') await page.locator('.nlp-rate-select').waitFor()
    // Resolve all local assets, including below-the-fold editorial images.
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager' })
      await document.fonts.ready
      await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
    })
    const state = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      h1: document.querySelectorAll('main h1').length,
      brokenImages: [...document.images].filter(img => img.complete && !img.naturalWidth).map(img => img.getAttribute('src')),
      title: document.title,
    }))
    results.push({ path, width, ...state })
    if ([375, 1440].includes(width) && process.env.NLP_AXE_PATH) {
      await page.addScriptTag({ path: process.env.NLP_AXE_PATH })
      const audit = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'] },
        })
        return result.violations.map(rule => ({
          id: rule.id, impact: rule.impact, description: rule.description,
          nodes: rule.nodes.map(node => ({ target: node.target, summary: node.failureSummary })),
        }))
      })
      if (audit.length) violations.push({ path, width, rules: audit })
    }
    if ([375, 768, 1440].includes(width)) {
      const slug = path === '/' ? 'home' : path.slice(1).replaceAll('/', '-')
      if (representatives.has(path)) {
        // Load below-the-fold images before capturing a full page.
        await page.evaluate(async () => {
          document.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager' })
          await document.fonts.ready
          await Promise.all([...document.images].map(img => img.decode().catch(() => {})))
        })
        await page.screenshot({ path: `${output}/screenshots/${phase}-${slug}-${width}.png`, fullPage: true })
      }
      if (phase === 'after' && process.env.NLP_AUDIT_CAPTURE_ALL !== 'false') await page.screenshot({ path: `${captures}/${slug}-${width}.png`, fullPage: true })
    }
  }
  console.log(`${phase}: ${routes.length} routes checked at ${width}px`)
}
if (phase === 'after') {
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(`${base}#/`)
    if (width < 1101) await page.getByRole('button', { name: 'Menu', exact: true }).click()
    const trigger = page.getByRole('button', { name: 'Research & find', exact: true })
    if (await trigger.getAttribute('aria-expanded') !== 'true') await trigger.click()
    await page.locator('#kb-panel-0').waitFor({ state: 'visible' })
    await page.screenshot({ path: `${output}/screenshots/after-navigation-${width}.png` })
    if (process.env.NLP_AXE_PATH) {
      await page.addScriptTag({ path: process.env.NLP_AXE_PATH })
      const rules = await page.evaluate(async () => (await window.axe.run(document)).violations.map(rule => ({
        id: rule.id, impact: rule.impact, nodes: rule.nodes.map(node => ({ target: node.target, summary: node.failureSummary })),
      })))
      if (rules.length) violations.push({ path: '/ (open navigation)', width, rules })
    }
    await page.keyboard.press('Escape')
  }
}
const report = {
  phase, routes: routes.length, widths, checks: results.length,
  layoutFailures: results.filter(r => r.scrollWidth > r.width + 1 || r.h1 !== 1),
  brokenImages: results.filter(r => r.brokenImages.length),
  errors: [...new Set(errors)], failedRequests, violations,
}
if (!menusOnly) await writeFile(`${output}/${phase}.json`, JSON.stringify(report, null, 2) + '\n')
console.log(JSON.stringify({ ...report, violations: report.violations.length, failedRequests: failedRequests.length }))
await browser.close()
