import { expect, test } from '@playwright/test'

const regions = ['punjab', 'sindh', 'balochistan', 'khyber-pakhtunkhwa', 'gilgit-baltistan', 'azad-jammu-kashmir', 'islamabad']

test('homepage introduces every region and each page fits the viewport', async ({ page }) => {
  await page.goto('/#/')
  for (const slug of regions)
    await expect(page.locator(`.regions a.region-card[href$="/cultures/${slug}"]`)).toHaveCount(1)
  for (const slug of regions) {
    await page.goto('/#/cultures/' + slug)
    await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/' + slug)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})

test('section pills move focus within a region page and keep its address', async ({ page }) => {
  await page.goto('/#/cultures/sindh')
  await page.getByRole('navigation', { name: 'On this page' }).getByRole('button', { name: 'Places' }).click()
  await expect(page.locator('#culture-places')).toBeFocused()
  await expect(page).toHaveURL(/#\/cultures\/sindh$/)
  await expect(page.getByText('A vast necropolis near Thatta')).toBeVisible()
})

test('region slideshow changes photograph from its thumbnails and the keyboard', async ({ page }) => {
  await page.goto('/#/cultures/punjab')
  const show = page.getByRole('region', { name: 'Photographs of Punjab' })
  await expect(show.getByRole('img')).toHaveCount(1)
  await show.getByRole('button', { name: /Show photograph 3/ }).click()
  await expect(show.getByRole('button', { name: /Show photograph 3/ })).toHaveAttribute('aria-current', 'true')
  await expect(show.locator('.slideshow-caption')).toContainText('phulkari')
  await page.keyboard.press('ArrowRight')
  await expect(show.getByRole('button', { name: /Show photograph 4/ })).toHaveAttribute('aria-current', 'true')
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

  test('hero slideshow can be paused', async ({ page }) => {
    await page.goto('/#/')
    await page.getByRole('button', { name: 'Show Sindh' }).click()
    await expect(page.getByRole('button', { name: 'Show Sindh' })).toHaveAttribute('aria-current', 'true')
    await page.getByRole('button', { name: 'Play slideshow' }).click()
    await page.getByRole('button', { name: 'Pause slideshow' }).click()
    await expect(page.getByRole('button', { name: 'Play slideshow' })).toBeVisible()
  })
})
