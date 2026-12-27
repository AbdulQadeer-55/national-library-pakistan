import { expect, test } from '@playwright/test'

test('the Library picture and status follow the time in Islamabad', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-28T16:10:00+05:00') })
  await page.goto('/#/')
  const scene = page.locator('.library-scene')
  await scene.scrollIntoViewIfNeeded()
  await expect(scene).toHaveAttribute('data-scene', 'day')
  await expect(scene).toContainText('It is 4:10 PM in Islamabad.')
  await expect(scene).toContainText('Usually open now')
  // The page stays open while evening comes.
  await page.clock.fastForward('20:00')
  await expect(scene).toHaveAttribute('data-scene', 'sunset')
  await page.clock.fastForward('05:00:00')
  await expect(scene).toHaveAttribute('data-scene', 'night')
  await expect(scene).toContainText('Closed, opens tomorrow at 8 AM')
  await scene.getByRole('button', { name: 'Dawn' }).click()
  await expect(scene).toHaveAttribute('data-scene', 'dawn')
  await expect(scene.locator('img').last()).toHaveAttribute('src', /nlp-dawn/)
  await expect(scene).toContainText('Closed, opens tomorrow at 8 AM')
})
