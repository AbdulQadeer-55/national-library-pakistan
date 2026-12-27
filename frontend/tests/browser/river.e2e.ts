import { expect, test } from '@playwright/test'

test.describe('with full motion', () => {
  test.use({ reducedMotion: 'no-preference' })

  test('the boats sail on, wait under the pointer and can be paused', async ({ page }) => {
    await page.goto('/#/')
    const fleet = page.locator('.fleet > div')
    const place = () => fleet.evaluate((node) => new DOMMatrix(getComputedStyle(node).transform).m41)
    const before = await place()
    await expect.poll(place).toBeGreaterThan(before)
    await page.getByRole('button', { name: 'Pause animation' }).click()
    await expect.poll(() => fleet.evaluate((node) => getComputedStyle(node).animationPlayState)).toBe('paused')
  })

  test('a passing boat opens its story where it is clicked', async ({ page }) => {
    await page.goto('/#/')
    await page.waitForTimeout(600)
    const point = await page.locator('.fleet button').evaluateAll((all) => {
      const box = all.map((node) => node.getBoundingClientRect()).find((rect) => rect.left > 0 && rect.right < innerWidth)!
      return { x: box.left + box.width / 2, y: box.top + 40 }
    })
    await page.mouse.click(point.x, point.y)
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.mouse.click(4, 4)
    await expect(page.getByRole('dialog')).toHaveCount(0)
  })
})

test('every symbol tells its story, by keyboard too', async ({ page }) => {
  await page.goto('/#/')
  const boats = page.getByRole('list', { name: 'Symbols of Pakistan' }).getByRole('button')
  await expect(boats).toHaveCount(8)
  await boats.filter({ hasText: 'Yaktaro' }).focus()
  await page.keyboard.press('Enter')
  const story = page.getByRole('dialog')
  const seen = new Set<string>()
  for (let i = 0; i < 8; i++) {
    seen.add((await story.getByRole('heading').textContent())!)
    await expect.poll(() => story.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    await story.getByRole('button', { name: 'Next story' }).click()
  }
  expect(seen.size).toBe(8)
  await expect(story.getByRole('heading', { name: 'Yaktaro' })).toBeVisible()
  expect(await story.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true)
  await page.keyboard.press('Escape')
  // Gone from the page, not only closed: the next press must open a new one.
  await expect(page.locator('dialog')).toHaveCount(0)
  await expect(boats.filter({ hasText: 'Yaktaro' })).toBeFocused()
  await page.keyboard.press('Enter')
  await story.getByRole('link', { name: 'Explore Sindh' }).click()
  await expect(page.locator('main')).toHaveAttribute('data-path', '/cultures/sindh')
})
