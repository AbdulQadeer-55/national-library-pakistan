import { expect, test } from '@playwright/test'

test('both names stand beside the emblem and nothing in the header collides', async ({ page }, info) => {
  const widths = info.project.name === 'desktop' ? [1181, 1280, 1366, 1401, 1920] : info.project.name === 'tablet' ? [600, 701, 768, 1024, 1180] : [320, 360, 390]
  for (const width of widths) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/#/isbn')
    const brand = page.locator('.nav-brand')
    await expect(brand).toBeVisible()
    for (const top of [0, 900]) {
      await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), top)
      await page.waitForTimeout(850)
      const problem = await page.evaluate(() => {
        const bar = document.querySelector('.nav-bar')!.getBoundingClientRect()
        const parts = [...document.querySelectorAll('.nav-brand > *, .nav-bar > :not(.nav-brand)')]
          .map((node) => ({ name: node.className || node.tagName, box: node.getBoundingClientRect(), position: getComputedStyle(node).position }))
          .filter(({ box, position }) => box.width && position !== 'absolute')
          .sort((a, b) => a.box.left - b.box.left)
        const outside = parts.find(({ box }) => box.left < bar.left || box.right > bar.right + 1)
        const overlap = parts.find(({ box }, i) => i > 0 && box.left < parts[i - 1].box.right - 1)
        return outside?.name ?? overlap?.name ?? ''
      })
      expect(problem, `${width}px at ${top}`).toBe('')
    }
  }
  await expect(page.locator('.nav-brand [lang="ur"]')).toBeVisible()
})

test('the menu steps aside while reading down and returns on the way up or by keyboard', async ({ page }) => {
  await page.goto('/#/isbn')
  // The page itself must be there: content that arrives later moves the reader.
  await page.getByRole('heading', { level: 1 }).waitFor()
  const top = () => page.locator('.nav-bar').evaluate((node) => node.getBoundingClientRect().bottom)
  await expect.poll(top).toBeGreaterThan(40)
  await page.evaluate(() => scrollTo({ top: 900, behavior: 'instant' }))
  await expect.poll(top).toBeLessThanOrEqual(0)
  await page.evaluate(() => scrollTo({ top: 860, behavior: 'instant' }))
  await expect.poll(top).toBeGreaterThan(40)
  await page.evaluate(() => scrollTo({ top: 1000, behavior: 'instant' }))
  await expect.poll(top).toBeLessThanOrEqual(0)
  await page.locator('.nav-brand').evaluate((node) => (node as HTMLElement).focus({ preventScroll: true }))
  await expect.poll(top).toBeGreaterThan(40)
})

test('narrow screens name every landmark without pointing at it', async ({ page }) => {
  await page.setViewportSize({ width: Math.min(page.viewportSize()!.width, 900), height: page.viewportSize()!.height })
  await page.goto('/#/')
  const marks = page.getByRole('list', { name: 'Landmarks of Pakistan' })
  for (const name of ['Mohenjo-daro', 'Ziarat Residency', 'Badshahi Mosque', 'National Library of Pakistan', 'Faisal Mosque', 'Bab-e-Khyber', 'Sharda Peeth', 'Baltit Fort'])
    await expect(marks.locator('.mark-name').getByText(name, { exact: true })).toBeVisible()
  const crowded = await marks.locator('a').evaluateAll((links) => links.filter((link) => link.querySelector('.mark-name')!.scrollWidth > link.clientWidth + 1 || link.querySelector('.mark-name')!.scrollHeight > link.querySelector('.mark-name')!.clientHeight + 1).length)
  expect(crowded).toBe(0)
})

test('a page that changes size above the reader does not call the menu back', async ({ page }) => {
  await page.goto('/#/isbn')
  await page.getByRole('heading', { level: 1 }).waitFor()
  // Room above the reader that will shrink, as when a late font or picture settles.
  await page.evaluate(() => {
    const room = Object.assign(document.createElement('div'), { id: 'room' })
    room.style.height = '300px'
    document.querySelector('main')!.prepend(room)
  })
  await page.evaluate(() => scrollTo({ top: 1200, behavior: 'instant' }))
  const top = () => page.locator('.nav-bar').evaluate((node) => node.getBoundingClientRect().bottom)
  await expect.poll(top).toBeLessThanOrEqual(0)
  await page.evaluate(() => { document.getElementById('room')!.style.height = '100px' })
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(1100)
  await page.waitForTimeout(700)
  expect(await top()).toBeLessThanOrEqual(0)
})

test('pointing at a landmark raises its name above it', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'Narrow and touch screens show the names below.')
  await page.goto('/#/')
  const marks = page.locator('.skyline-marks li')
  await expect(marks).toHaveCount(8)
  await expect(page.locator('.mark-name').first()).toBeHidden()
  for (const index of [0, 3, 5, 7]) {
    const mark = marks.nth(index)
    await mark.locator('a').hover()
    const card = mark.locator('.mark-card')
    await expect(card).toHaveCSS('opacity', '1')
    await page.waitForTimeout(750)
    const [box, art] = [await card.boundingBox(), await mark.locator('.landmark').first().boundingBox()]
    expect(box!.x).toBeGreaterThanOrEqual(0)
    expect(box!.x + box!.width).toBeLessThanOrEqual(page.viewportSize()!.width)
    // The Library's drawing begins lower in its frame, and its card may rest on the roof.
    expect(box!.y + box!.height).toBeLessThanOrEqual(art!.y + (index === 3 ? art!.height * 0.42 : 24))
    const search = await page.locator('.hero-search').boundingBox()
    expect(box!.y).toBeGreaterThanOrEqual(search!.y + search!.height)
  }
  await expect(page.locator('.mark-card').nth(5)).toHaveCSS('opacity', '0')
})
