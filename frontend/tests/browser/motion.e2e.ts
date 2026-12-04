import { expect, test } from '@playwright/test'

test.use({ reducedMotion: 'no-preference' })

test.beforeEach(async ({ page }) => {
  // Make the full-quality branch deterministic; quiet-device behavior is tested separately.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      value: 8,
      configurable: true,
    })
    Object.defineProperty(navigator, 'deviceMemory', {
      value: 8,
      configurable: true,
    })
  })
})

test('editorial motion finishes with readable content and accurate, stable statistics', async ({
  page,
}) => {
  await page.goto('/#/')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
  const heading = page.getByRole('heading', { level: 1 })
  await expect(heading).toHaveAccessibleName('Welcome to the National Library.')
  await expect(page.locator('.motion-line')).toHaveCount(2)
  await expect
    .poll(() =>
      page
        .locator('.motion-line > span')
        .first()
        .evaluate((node) => node.getAnimations().length),
    )
    .toBe(0)
  const number = page.locator('.heritage-stat-grid .motion-number').first()
  await number.scrollIntoViewIfNeeded()
  const initialWidth = await number.evaluate(
    (node) => node.getBoundingClientRect().width,
  )
  await expect
    .poll(() => number.locator('.motion-number-visual').textContent())
    .toBe(await number.locator('.motion-number-reserve').textContent())
  expect(
    await number.evaluate((node) => node.getBoundingClientRect().width),
  ).toBe(initialWidth)
  await expect(number.locator('.sr-only')).toHaveText(
    (await number.locator('.motion-number-reserve').textContent()) || '',
  )
  expect(
    await page
      .locator('.kb-literary')
      .evaluate((node) => node.getAnimations({ subtree: true }).length),
  ).toBe(0)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
})

test('saved reduced motion stops animations and persists across routes and reload', async ({
  page,
}) => {
  await page.goto('/#/')
  const toggle = page.getByRole('button', {
    name: 'Reduce motion',
    exact: true,
  })
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  expect(
    await page
      .locator('main')
      .evaluate(
        (node) =>
          node
            .getAnimations({ subtree: true })
            .filter((a) => a.playState === 'running').length,
      ),
  ).toBe(0)
  await page.goto('/#/website-design-development')
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  await expect(page.locator('main')).not.toContainText(
    /3\+ years|public.private|private-sector/i,
  )
  await page.reload()
  await expect(
    page.getByRole('button', { name: 'Reduce motion', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Reduce motion', exact: true }).click()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full')
})

test('live device preference overrides website motion and preserves keyboard navigation', async ({
  page,
}) => {
  await page.goto('/#/')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced')
  await expect(
    page.getByRole('button', { name: 'Motion reduced by device' }),
  ).toBeDisabled()
  await page.getByRole('link', { name: 'Explore your library' }).click()
  await expect(page.locator('#library-services')).toBeFocused()
  await expect(page).toHaveURL(/#\/$/)
  await page
    .locator('footer')
    .getByRole('button', { name: 'Back to top' })
    .click()
  await expect(page.locator('header .kb-brand')).toBeFocused()
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('animated calendar keeps month controls, route focus and reduced-motion fallback usable', async ({
  page,
}) => {
  await page.goto('/#/calendar')
  const next = page.getByRole('button', { name: 'Next month' })
  await next.click()
  await expect(
    page.getByRole('heading', { name: 'February 2027' }),
  ).toBeVisible()
  await expect(next).toBeFocused()
  await next.click()
  await expect(page.getByRole('heading', { name: 'March 2027' })).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.getByRole('button', { name: 'Previous month' }).click()
  await expect(
    page.getByRole('heading', { name: 'February 2027' }),
  ).toBeVisible()
  await page
    .locator('footer')
    .getByRole('link', { name: 'Our history' })
    .click()
  await expect(page.locator('main')).toBeFocused()
  await expect(page.locator('.heritage-timeline')).toBeVisible()
})

test('quiet devices omit image parallax and counters retain their final values', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', {
      value: { saveData: true },
      configurable: true,
    })
  })
  await page.goto('/#/')
  await expect(page.locator('html')).toHaveAttribute(
    'data-motion-quality',
    'quiet',
  )
  const number = page.locator('.heritage-stat-grid .motion-number').first()
  await number.scrollIntoViewIfNeeded()
  expect(await number.locator('.motion-number-visual').textContent()).toBe(
    await number.locator('.motion-number-reserve').textContent(),
  )
  const image = page.locator('[data-motion-hero-image=illustration] img')
  if (await image.count())
    expect(
      await image.evaluate((node) => getComputedStyle(node).transform),
    ).toBe('none')
})

test('native animation API failure leaves headings, services and profile content visible', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Element.prototype.animate = () => {
      throw new Error('Simulated unavailable animation API')
    }
  })
  await page.goto('/#/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('.heritage-service').first()).toBeVisible()
  await page.goto('/#/website-design-development')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('main')).toContainText('Abdul Qadeer')
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
})
