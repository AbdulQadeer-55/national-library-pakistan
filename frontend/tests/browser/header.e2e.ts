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
