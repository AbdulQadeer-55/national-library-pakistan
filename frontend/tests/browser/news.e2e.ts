import { expect, test } from '@playwright/test'

const today = new Date().toISOString().slice(0, 10)
const post = (id: string, text: string[], width = 1920) => ({
  id, from: 'facebook', name: 'National Library of Pakistan', url: 'https://www.facebook.com/' + id, date: today, text,
  photos: [{ src: 'images/events/beyond-the-syllabus.webp', thumb: 'images/events/beyond-the-syllabus.webp', width, height: 1080 }],
})

test('new posts appear by themselves, and important ones are announced', async ({ page }) => {
  await page.route('**/media/news/feed.json', (route) => route.fulfill({ json: { items: [
    post('p1', ['The National Library opens a new reading hall', 'It has two hundred seats.']),
    post('p2', ['The Library is closed on Friday #Important']),
  ] } }))
  await page.goto('/#/')
  await expect(page.locator('.lead-story')).toContainText('The National Library opens a new reading hall')
  const notice = page.locator('.notice-strip')
  await expect(notice).toContainText('The Library is closed on Friday')
  await expect(notice).not.toContainText('#')
  await page.locator('.lead-story').click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The National Library opens a new reading hall')
  await expect(page.getByText('It has two hundred seats.')).toBeVisible()
  await expect(page.getByRole('link', { name: 'National Library of Pakistan on Facebook' }).first()).toHaveAttribute('href', 'https://www.facebook.com/p1')
  await expect(page).toHaveTitle(/reading hall/)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The National Library opens a new reading hall')
})

test('the written news remains when the feed is missing', async ({ page }) => {
  await page.route('**/media/news/feed.json', (route) => route.fulfill({ status: 404 }))
  await page.goto('/#/')
  await expect(page.locator('.lead-story h3')).not.toBeEmpty()
  await expect(page.locator('.front-page > ul > li')).toHaveCount(4)
  await expect(page.locator('.notice-strip')).toHaveCount(0)
  await page.goto('/#/events/live-gone')
  await expect(page.getByRole('heading', { name: 'Story not found' })).toBeVisible()
})

test('a small photograph is never stretched past its size', async ({ page }) => {
  await page.goto('/#/')
  const pictures = page.locator('.home-news .print img, .event-print img')
  await expect(pictures.first()).toBeAttached()
  await page.locator('.prints').scrollIntoViewIfNeeded()
  const stretched = await pictures.evaluateAll((all) => (all as HTMLImageElement[]).filter((img) => img.clientWidth > Number(img.getAttribute('width'))).length)
  expect(stretched).toBe(0)
})
