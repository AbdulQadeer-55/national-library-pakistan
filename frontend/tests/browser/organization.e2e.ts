import { expect, test } from '@playwright/test'

const path = '/#/administration/organizational-structure'

test('departments link to the organogram and to each section', async ({ page }) => {
  await page.goto('/#/administration')
  await expect(page.locator('main').getByRole('link', { name: /National Bibliographical Unit/ })).toBeVisible()
  await page.locator('main').getByRole('link', { name: 'Open the organogram' }).click()
  await expect(page).toHaveURL(/organizational-structure$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Organogram')
})

test('choosing a post lights its reporting line and shows its details', async ({ page }) => {
  await page.goto(path)
  const chart = page.getByRole('group', { name: 'Reporting structure' })
  const programmer = chart.getByRole('button', { name: /Computer Programmer.*Basic pay scale 17/ })
  await programmer.focus()
  await page.keyboard.press('Enter')
  await expect(programmer).toHaveAttribute('aria-pressed', 'true')
  await expect(chart.getByRole('button', { name: /System Analyst/ })).toHaveAttribute('data-dim', 'false')
  await expect(chart.getByRole('button', { name: /Director \(HRDC\)/ })).toHaveAttribute('data-dim', 'true')
  const details = page.getByRole('complementary', { name: 'Selected post' })
  await expect(details.getByRole('listitem')).toHaveCount(4)
  await expect(details.getByRole('link', { name: 'Computer Section' })).toBeVisible()
  await details.getByRole('button', { name: 'Close details' }).click()
  await expect(details).toHaveCount(0)
})

test('search and pay scale filters narrow the chart', async ({ page }) => {
  await page.goto(path)
  const status = page.getByRole('status', { name: 'Search results' })
  await page.getByRole('searchbox').fill('rare books')
  await expect(status).toHaveText('1 match')
  await page.getByRole('searchbox').fill('unknown unit')
  await expect(status).toHaveText('No post or section matches.')
  await page.getByRole('searchbox').clear()
  await page.getByRole('button', { name: 'BS-19', exact: true }).click()
  await expect(status).toHaveText('2 matches')
})

test('the full chart and post list print whatever is selected', async ({ page }) => {
  await page.goto(path)
  await page.getByRole('searchbox').fill('unknown')
  await page.emulateMedia({ media: 'print' })
  const post = page.getByRole('group', { name: 'Reporting structure' }).getByRole('button', { name: /Rare Books Collection/ })
  await expect(post).toBeVisible()
  await expect(post).toHaveCSS('opacity', '1')
  await expect(page.getByRole('table', { name: 'Listed posts by designation' }).getByRole('row', { name: 'Total listed posts 30' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Print chart' })).toBeHidden()
})

test('every office address can be found and written to', async ({ page }) => {
  await page.goto('/#/contact')
  await expect(page.getByRole('region', { name: 'Main public number' }).getByRole('link', { name: '+92 51 9213928' })).toHaveAttribute('href', 'tel:+92519213928')
  await page.getByLabel('Search offices').fill('accounts')
  await expect(page.getByRole('link', { name: 'ad.a&f@nlp.gov.pk' })).toHaveAttribute('href', 'mailto:ad.a%26f@nlp.gov.pk')
  await page.getByLabel('Search offices').fill('store')
  await expect(page.getByRole('link', { name: 'store.officer@nlp.gov.pk' })).toBeVisible()
  await page.goto('/#' + path.split('#')[1])
  await page.getByRole('group', { name: 'Reporting structure' }).getByRole('button', { name: /System Analyst/ }).click()
  await expect(page.getByRole('complementary', { name: 'Selected post' }).getByRole('link', { name: 'system.analyst@nlp.gov.pk' })).toBeVisible()
})
