import { expect, test } from '@playwright/test'

test('homepage catalogue and keyboard site search surface common tasks', async ({ page }) => {
  await page.goto('/#/')
  const catalogue = page.getByRole('region', { name: 'Search the catalogue' })
  await expect(catalogue.getByRole('searchbox')).toBeVisible()
  expect(await page.locator('html').evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true)
  await page.keyboard.press('Control+k')
  const search = page.getByRole('searchbox', { name: 'Find a page or service' })
  await expect(search).toBeFocused()
  await page.locator('.nav-search-results').getByRole('link', { name: 'Opening hours & directions' }).click()
  await expect(page).toHaveURL(/#\/contact$/)
  await expect(page.locator('main')).toBeFocused()
})

test('service search understands visitor vocabulary and explains empty results', async ({
  page,
}) => {
  await page.goto('/#/')
  await page
    .locator('header')
    .getByRole('button', { name: 'Search', exact: true })
    .click()
  const search = page.getByRole('searchbox', { name: 'Find a page or service' })
  await expect(search).toBeFocused()
  await search.fill('opening hours')
  await expect(
    page
      .locator('.nav-search-results')
      .getByRole('link', { name: 'Contact us' }),
  ).toBeVisible()
  await search.fill('no-such-service')
  await expect(page.getByText('Try a service name such as')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(
    page.locator('header').getByRole('button', { name: 'Search', exact: true }),
  ).toBeFocused()
})

test('navigation supports keyboard disclosure and focuses the destination', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'mobile')
    await page.setViewportSize({ width: 320, height: 812 })
  await page.goto('/#/')
  if (testInfo.project.name !== 'desktop')
    await page.getByRole('button', { name: 'Menu', exact: true }).click()
  const trigger = page.getByRole('button', {
    name: 'Collections',
    exact: true,
  })
  await trigger.focus()
  await page.keyboard.press('ArrowDown')
  const catalogue = page
    .locator('#nav-panel-0')
    .getByRole('link', { name: 'Online catalogue', exact: true })
  await expect(catalogue).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveAttribute('aria-expanded', 'false')
  await trigger.click()
  if (testInfo.project.name !== 'desktop') {
    const menu = await page.locator('#site-nav').boundingBox()
    expect(menu!.y + menu!.height).toBeLessThanOrEqual(
      page.viewportSize()!.height,
    )
  }
  await catalogue.click()
  await expect(page.locator('main')).toHaveAttribute('data-path', '/catalogue')
  await expect(page.locator('main')).toBeFocused()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Search the catalogue',
  )
})

test('skip link bypasses the header without changing the hash route', async ({
  page,
}) => {
  await page.goto('/#/infrastructure')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('main')).toBeFocused()
  await expect(page).toHaveURL(/#\/infrastructure$/)
})

test('directory and calendar filters give meaningful empty states', async ({
  page,
}) => {
  await page.goto('/#/contact')
  await page.getByRole('searchbox', { name: 'Search offices' }).fill('ISBN')
  await expect(page.locator('.office-directory .office')).toHaveCount(1)
  await page
    .getByRole('searchbox', { name: 'Search offices' })
    .fill('no-office')
  await expect(page.getByText('No offices match your search.')).toBeVisible()
  await page.goto('/#/calendar')
  await page.getByRole('button', { name: 'Next month' }).click()
  await expect(
    page.getByRole('heading', { name: 'February 2027' }),
  ).toBeVisible()
  await page
    .getByRole('combobox', { name: 'Status', exact: true })
    .selectOption('Confirmed NLP event')
  await expect(page.getByText('No matching calendar entries.')).toBeVisible()
})

test('feedback announces failure, retries and confirms a successful mock response', async ({
  page,
}) => {
  let succeed = false
  await page.route('**/api/feedback.php', (route) =>
    route.fulfill({
      status: succeed ? 200 : 503,
      contentType: 'application/json',
      body: JSON.stringify(
        route.request().method() === 'GET'
          ? { csrf: 'local-test' }
          : { ok: true, reference: 'LOCAL-TEST' },
      ),
    }),
  )
  await page.goto('/#/feedback')
  await page.getByRole('textbox', { name: 'Full name' }).fill('Test Reader')
  await page
    .getByRole('textbox', { name: 'Email address' })
    .fill('reader@example.com')
  await page
    .getByRole('combobox', { name: 'Category' })
    .selectOption('General enquiry')
  await page.getByRole('textbox', { name: 'Subject' }).fill('Local test')
  await page
    .locator('textarea[name=message]')
    .fill('A local browser test. No email should be sent.')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Submit feedback' }).click()
  await expect(page.getByRole('status')).toContainText(
    'Online submission is currently unavailable',
  )
  succeed = true
  await page.getByRole('button', { name: 'Submit feedback' }).click()
  await expect(page.getByRole('status')).toContainText('LOCAL-TEST')
  await expect(page.locator('input[name=name]')).toHaveValue('')
  await expect(page.locator('form')).toHaveAttribute('aria-busy', 'false')
})

test('missing editorial images keep their layout and accessible description', async ({ page }) => {
  await page.route('**/images/**/classic-library*.webp', (route) => route.abort())
  await page.goto('/#/who-we-are')
  const fallback = page.getByRole('img', { name: 'Wooden shelves around a reading hall. Image unavailable.', exact: true })
  await fallback.scrollIntoViewIfNeeded()
  await expect(fallback).toBeVisible()
  expect((await fallback.boundingBox())!.height).toBeGreaterThan(100)
})

test('membership application moves through its steps, sends once and explains failure', async ({ page }) => {
  let succeed = false
  let sent: Record<string, string> = {}
  await page.route('**/api/feedback.php', async (route) => {
    if (route.request().method() === 'POST') sent = route.request().postDataJSON()
    await route.fulfill({
      status: succeed ? 200 : 503,
      contentType: 'application/json',
      body: JSON.stringify(route.request().method() === 'GET' ? { csrf: 'local-test' } : { ok: true, reference: 'LOCAL-TEST' }),
    })
  })
  await page.goto('/#/membership')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'About you' })).toBeVisible()
  await page.getByLabel('Full name').fill('Test Reader')
  await page.getByLabel('Email address').fill('reader@example.com')
  await page.getByLabel('City').fill('Quetta')
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.getByRole('heading', { name: 'Your reading' })).toBeFocused()
  await page.getByLabel('Which describes you best?').selectOption('Student')
  await page.getByText('Literature', { exact: true }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await expect(page.locator('.summary')).toContainText('Quetta')
  await page.getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Send application' }).click()
  await expect(page.getByRole('alert')).toContainText('currently unavailable')
  succeed = true
  await page.getByRole('button', { name: 'Send application' }).click()
  await expect(page.getByText('LOCAL-TEST')).toBeVisible()
  expect(sent.category).toBe('Membership application')
  expect(sent.message).toContain('Interests: Literature')
})

test('manuscript viewer zooms, pans and turns pages from the keyboard', async ({ page }) => {
  await page.goto('/#/manuscripts')
  const viewer = page.getByRole('region', { name: 'Manuscript viewer' })
  await viewer.locator('.viewer-stage').focus()
  await page.keyboard.press('+')
  await expect(viewer.getByLabel('Zoom level')).toHaveText('160%')
  await page.keyboard.press('ArrowRight')
  await expect(viewer.locator('.viewer-leaf img')).toHaveAttribute('style', /translate\(-70px, 0px\)/)
  await viewer.getByRole('button', { name: 'Next folio' }).click()
  await expect(viewer.getByRole('heading')).toHaveText('A great hornbill')
  await expect(viewer.getByLabel('Zoom level')).toHaveText('100%')
})

test('every page fits the viewport without sideways scrolling', async ({ page }) => {
  await page.goto('/#/site-directory')
  await page.locator('.index-list a').first().waitFor()
  const paths = await page.locator('.index-list a').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))
  expect(paths.length).toBeGreaterThan(50)
  test.slow()
  const wide: string[] = []
  for (const path of paths) {
    await page.goto('/' + path)
    await page.locator(`main[data-path="${path.replace('#', '')}"] h1`).waitFor()
    if (!(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))) wide.push(path)
  }
  expect(wide).toEqual([])
})

test('carousels move with their buttons and stop at both ends', async ({ page }) => {
  await page.goto('/#/')
  const carousel = page.getByRole('group', { name: 'The Library in action' })
  const back = carousel.getByRole('button', { name: 'Previous, The Library in action' })
  const next = carousel.getByRole('button', { name: 'Next, The Library in action' })
  await carousel.scrollIntoViewIfNeeded()
  await expect(back).toBeDisabled()
  await next.click()
  await expect(back).toBeEnabled()
  await carousel.getByRole('list').evaluate((node) => { node.scrollLeft = node.scrollWidth })
  await expect(next).toBeDisabled()
})

test('every news story shows its own photograph', async ({ page }) => {
  await page.goto('/#/events')
  await page.locator('.story').first().waitFor()
  const missing = await page.locator('.story').evaluateAll((stories) => stories.filter((story) => !story.querySelector('img')).map((story) => story.textContent))
  expect(missing).toEqual([])
  await page.goto('/#/events/indonesian-corner')
  await page.getByRole('button', { name: /Show photograph 2/ }).click()
  await expect(page.locator('.slideshow-caption')).toContainText('signed agreement')
})

test('question bars open and close from the keyboard', async ({ page }) => {
  await page.goto('/#/library-directory')
  const bar = page.locator('.faq details').filter({ hasText: 'Punjab Public Library' })
  await bar.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(bar.getByText('Baradari of Wazir Khan')).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(bar.getByText('Baradari of Wazir Khan')).toBeHidden()
})

test('the floating bar appears on scroll and moves between sections', async ({ page }) => {
  await page.goto('/#/isbn')
  const bar = page.locator('.page-bar')
  await expect(bar).toHaveAttribute('data-hidden', 'true')
  await page.mouse.move(200, 400)
  await page.evaluate(() => window.scrollTo(0, innerHeight))
  await expect(bar).toHaveAttribute('data-hidden', 'false')
  await bar.getByRole('button', { name: 'Questions' }).click()
  await expect(page.locator('[data-tab="Questions"]')).toBeFocused()
  await expect(bar.getByRole('button', { name: 'Questions' })).toHaveAttribute('aria-current', 'true')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect(bar).toHaveAttribute('data-hidden', 'true')
})

test('news filters and pages keep every story reachable', async ({ page }) => {
  // Count the written stories only; the live feed grows by itself.
  await page.route('**/media/news/feed.json', (route) => route.fulfill({ status: 404 }))
  await page.goto('/#/events')
  await expect(page.locator('.story')).toHaveCount(9)
  await page.getByRole('button', { name: 'Page 2' }).click()
  await expect(page.locator('.story')).toHaveCount(5)
  await page.getByRole('button', { name: 'Education', exact: true }).click()
  await expect(page.locator('.story')).toHaveCount(1)
})

test('the homepage collections show their figures and lead to their pages', async ({ page }) => {
  await page.goto('/#/')
  const treasures = page.getByRole('region', { name: 'Half a million reasons to come in' })
  await expect(treasures.getByRole('link')).toHaveCount(6)
  for (const [figure, path] of [['580', '/manuscripts'], ['10,000', '/rare-books'], ['56,000', '/newspapers'], ['7 to 13', '/children-library'], ['6,000', '/catalogue'], ['1947', '/bibliography']])
    await expect(treasures.locator(`a[href="#${path}"]`)).toContainText(figure)
  await treasures.locator('a[href="#/bibliography"]').click()
  await expect(page.locator('main')).toHaveAttribute('data-path', '/bibliography')
})
