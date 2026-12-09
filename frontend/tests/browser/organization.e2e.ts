import { expect, test } from '@playwright/test'

const path = '/#/administration/organizational-structure'

test('administration links to the chart and preserves the service directory', async ({
  page,
}) => {
  await page.goto('/#/administration')
  await expect(
    page.getByRole('link', { name: /National Bibliographical Unit/ }),
  ).toBeVisible()
  await page
    .locator('main')
    .getByRole('link', { name: /Organizational Structure/ })
    .click()
  await expect(page).toHaveURL(/\/administration\/organizational-structure$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Organizational Structure',
  )
})

test('branch controls, search and keyboard highlighting expose reporting context', async ({
  page,
}) => {
  await page.goto(path)
  const hierarchy = page.getByRole('region', {
    name: 'Reporting hierarchy',
    exact: true,
  })
  const director = hierarchy.getByRole('button', {
    name: /Director \(HRDC\).*Basic pay scale 19/,
  })
  const programmer = hierarchy.getByRole('button', {
    name: /Computer Programmer.*Basic pay scale 17/,
  })
  await expect(director).toBeVisible()
  await expect(programmer).toBeVisible()
  await expect(
    hierarchy.getByRole('button', {
      name: /Security Officer.*Basic pay scale 18/,
    }),
  ).toBeVisible()
  await director.focus()
  await page.keyboard.press('Enter')
  await expect(director).toHaveAttribute('aria-pressed', 'true')
  await hierarchy.getByRole('button', { name: 'Collapse all' }).click()
  await expect(director).toHaveCount(0)
  await hierarchy.getByRole('button', { name: 'Expand all' }).click()
  await expect(director).toBeVisible()

  const search = hierarchy.getByRole('searchbox')
  await search.fill('Computer Programmer')
  await expect(
    hierarchy.getByRole('status', { name: 'Search results' }),
  ).toHaveText('1 match')
  await expect(programmer).toBeVisible()
  await expect(
    hierarchy.getByRole('button', {
      name: /System Analyst.*Basic pay scale 18/,
    }),
  ).toBeVisible()
  await search.fill('unknown unit')
  await expect(
    hierarchy.getByText('No designations or sections match your search.'),
  ).toBeVisible()
  await search.clear()
  await expect(programmer).toBeVisible()
})

test('chart uses a responsive layout and prints the full tree independent of search', async ({
  page,
}, testInfo) => {
  await page.goto(path)
  const viewport = page.getByRole('region', { name: 'Directorates view' })
  await expect(viewport).toBeVisible()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  if (testInfo.project.name === 'mobile') {
    await expect(page.getByRole('button', { name: 'Zoom in' })).toHaveCount(0)
  } else {
    const chart = page.getByRole('region', {
      name: 'Reporting hierarchy',
      exact: true,
    })
    await chart.getByRole('button', { name: 'Zoom in' }).click()
    await expect(chart.getByLabel('Chart zoom')).toHaveText('125%')
    await chart.getByRole('button', { name: 'Pan right' }).click()
    await expect
      .poll(() => viewport.evaluate((node) => node.scrollLeft))
      .toBeGreaterThan(0)
    await chart.getByRole('button', { name: 'Reset chart view' }).click()
    await expect(chart.getByLabel('Chart zoom')).toHaveText('100%')
  }
  await page
    .getByRole('region', { name: 'Reporting hierarchy', exact: true })
    .getByRole('searchbox')
    .fill('unknown')
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' })
  await expect(
    page
      .locator('.org-print-tree')
      .getByText('Director (HRDC)', { exact: true }),
  ).toBeVisible()
  await expect(
    page
      .locator('.org-print-tree')
      .getByText('Computer Programmer', { exact: true }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'Distribution of Posts', exact: true }),
  ).toBeVisible()
  await expect(
    page
      .getByRole('table', { name: 'Listed posts by designation' })
      .getByRole('row', { name: 'Total listed posts 30' }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Print chart' })).toHaveCount(0)
})

test('branch reveals follow the existing motion preference', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(path)
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-motion', 'full')
  const branch = page
    .getByRole('region', { name: 'Directorates view' })
    .locator('.org-children > .org-node')
    .first()
  await expect(branch).toHaveCSS('animation-name', 'org-reveal')
  await expect
    .poll(() =>
      branch.evaluate(
        (node) => getComputedStyle(node, '::before').animationName,
      ),
    )
    .toBe('org-draw')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(html).toHaveAttribute('data-motion', 'reduced')
  await expect(branch).toHaveCSS('animation-name', 'none')
})
