import { expect, test } from '@playwright/test'

const regions = ['punjab', 'sindh', 'balochistan', 'khyber-pakhtunkhwa', 'gilgit-baltistan', 'azad-jammu-kashmir', 'islamabad']

test('homepage introduces every region and each page fits the viewport', async ({ page }) => {
  await page.goto('/#/')
  for (const slug of regions)
    await expect(page.locator(`.journey-track a[href$="/cultures/${slug}"]`)).toHaveCount(1)
  for (const slug of regions) {
    await page.goto('/#/cultures/' + slug)
    await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/' + slug)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('the floating bar moves focus within a region page and keeps its address', async ({ page }) => {
  await page.goto('/#/cultures/sindh')
  await page.locator('main[data-path="/cultures/sindh"] h1').waitFor()
  await page.evaluate(() => window.scrollTo(0, innerHeight))
  await page.getByRole('navigation', { name: 'On this page' }).getByRole('button', { name: 'Places' }).click()
  await expect(page.locator('[data-tab="Places"]')).toBeFocused()
  await expect(page).toHaveURL(/#\/cultures\/sindh$/)
  await expect(page.getByText('A vast necropolis near Thatta')).toBeVisible()
})

test('region slideshow changes photograph from its thumbnails and the keyboard', async ({ page }) => {
  await page.goto('/#/cultures/punjab')
  const show = page.getByRole('region', { name: 'Photographs of Punjab' })
  await expect(show.getByRole('img')).toHaveCount(1)
  await show.getByRole('button', { name: /Show photograph 2/ }).click()
  await expect(show.getByRole('button', { name: /Show photograph 2/ })).toHaveAttribute('aria-current', 'true')
  await expect(show.locator('.slideshow-caption')).toContainText('Wazir Khan')
  await page.keyboard.press('ArrowRight')
  await expect(show.getByRole('button', { name: /Show photograph 3/ })).toHaveAttribute('aria-current', 'true')
})

test.describe('with full motion', () => {
  test.use({ reducedMotion: 'no-preference' })

  test('the curtain clears, moves focus and survives a quick return', async ({ page }) => {
    await page.goto('/#/cultures')
    await page.locator('.region-card').first().click()
    await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/punjab')
    await expect(page.locator('main')).toBeFocused()
    await expect(page.locator('.curtain')).toHaveCount(0)
    await page.evaluate(() => { location.hash = '#/cultures/sindh' })
    await page.waitForTimeout(150)
    await page.evaluate(() => { location.hash = '#/cultures/punjab' })
    await expect(page.locator('.curtain')).toHaveCount(0)
    await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/punjab')
  })

  test('the skyline can be paused', async ({ page }) => {
    await page.goto('/#/')
    const river = () => page.locator('.skyline-river > svg').first().evaluate((node) => getComputedStyle(node).animationPlayState)
    await expect.poll(river).toBe('running')
    await page.getByRole('button', { name: 'Pause animation' }).click()
    await expect.poll(river).toBe('paused')
    await page.getByRole('button', { name: 'Play animation' }).click()
    await expect.poll(river).toBe('running')
  })

  for (const motion of ['no-preference', 'reduce'] as const)
    test(`the journey travels to a chosen region (${motion})`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: motion })
      await page.goto('/#/')
      const stops = page.getByRole('list', { name: 'Stops' })
      await stops.scrollIntoViewIfNeeded()
      await stops.getByRole('button', { name: 'Punjab' }).click()
      await expect(stops.getByRole('button', { name: 'Punjab' })).toHaveAttribute('aria-current', 'true')
      const link = page.getByRole('link', { name: 'Explore Punjab' })
      await expect(link).toBeInViewport({ ratio: 1 })
      // The page glides there, so let it settle squarely on the region.
      await expect
        .poll(() => page.locator('.journey-track > li').nth(2).evaluate((node) => Math.abs(Math.round(node.getBoundingClientRect().left))))
        .toBeLessThanOrEqual(1)
      await link.click()
      await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/punjab')
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
    })
})

test('the footer shelf opens one book at a time and leads to its region', async ({ page }) => {
  await page.goto('/#/isbn')
  const shelf = page.getByRole('region', { name: 'The regions of Pakistan as books' })
  await expect(shelf.locator('.tome[data-open="true"]')).toHaveCount(1)
  const spine = shelf.getByRole('button', { name: 'Gilgit-Baltistan' })
  await spine.focus()
  await page.keyboard.press('Enter')
  await expect(spine).toHaveAttribute('aria-expanded', 'true')
  await expect(shelf.locator('.tome[data-open="true"]')).toHaveCount(1)
  await page.keyboard.press('Tab')
  await expect(shelf.getByRole('link', { name: 'Open Gilgit-Baltistan' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/gilgit-baltistan')
})
