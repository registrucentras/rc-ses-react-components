import { expect, test } from '@playwright/test'

import expectNoSeriousA11yIssues from './a11y'

test('native link, hover and keyboard focus', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-bottomnavitem--rest&viewMode=story')
  const link = page.getByRole('link')
  await expect(link).toBeVisible()
  const bounds = (await link.boundingBox())!
  expect(bounds.width).toBe(72)
  expect(bounds.height).toBe(62)
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(249, 250, 251)')
  await page.mouse.move(500, 500)
  await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-width', '2px')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#home$/)
})

test('menu keyboard toggling and current semantics', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-bottomnavitem--public&viewMode=story')
  const menu = page.getByRole('button', { name: 'Paslaugos', exact: true })
  await expect(menu).toBeVisible()
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(menu).not.toHaveAttribute('aria-current')
  await expect(menu).toHaveCSS('color', 'rgb(14, 103, 144)')
  await expect(page.locator('#menu-services')).toBeVisible()
  await expectNoSeriousA11yIssues(page, '#storybook-root')
  await page.keyboard.press('Space')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

const widths = [320, 375, 768, 1440]
const mobileWidths = [320, 375]
mobileWidths.forEach((width) => {
  test(`standard private labels stay whole and Current stays clean at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/iframe.html?id=molecules-bottomnavitem--private&viewMode=story')
    await expect(page.getByRole('navigation')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const items = page.getByRole('navigation').locator(':scope > *')
    await expect(items).toHaveCount(5)
    const dimensions = await items.evaluateAll((elements) =>
      elements.map((element) => {
        const { width: w, height } = element.getBoundingClientRect()
        const label = element.lastElementChild!
        return {
          width: w,
          height,
          labelHeight: label.getBoundingClientRect().height,
          overflow: element.scrollWidth > element.clientWidth,
        }
      }),
    )
    dimensions.forEach((item) => {
      expect(item.height).toBe(62)
      expect(item.labelHeight).toBe(20)
      expect(item.overflow).toBe(false)
      expect(Math.abs(item.width - dimensions[0].width)).toBeLessThan(1)
    })
    const current = page.getByRole('link', { name: 'Pradžia' })
    await expect(current).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await expect(current.locator('svg')).toHaveAttribute('width', '20')
    await expect(current.locator('svg')).toHaveAttribute('height', '20')
    await expectNoSeriousA11yIssues(page, '#storybook-root')
  })
})

test('router link navigates without a document reload and keeps focus semantics', async ({
  page,
}) => {
  await page.goto(
    '/iframe.html?id=molecules-bottomnavitem--client-side-routing&viewMode=story',
  )
  const help = page.getByRole('link', { name: 'Pagalba' })
  await expect(help).toBeVisible()
  const initialUrl = page.url()
  await help.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('status')).toHaveText('Puslapis: /help')
  await expect(help).toHaveAttribute('aria-current', 'page')
  await expect(help).toBeFocused()
  expect(page.url()).toBe(initialUrl)
})

widths.forEach((width) => {
  test(`equal widths and untruncated labels at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/iframe.html?id=molecules-bottomnavitem--long-labels&viewMode=story')
    const items = page.getByRole('navigation').locator(':scope > *')
    await expect(items).toHaveCount(5)
    const boxes = await items.evaluateAll((elements) =>
      elements.map((element) => {
        const { width: w, height, right } = element.getBoundingClientRect()
        return {
          width: w,
          height,
          right,
          overflow: element.scrollWidth > element.clientWidth,
        }
      }),
    )
    boxes.forEach((box) => {
      expect(box.width).toBeGreaterThanOrEqual(44)
      expect(Math.abs(box.width - boxes[0].width)).toBeLessThan(1)
      expect(box.height).toBe(boxes[0].height)
      expect(box.right).toBeLessThanOrEqual(width)
      expect(box.overflow).toBe(false)
    })
    await expectNoSeriousA11yIssues(page, '#storybook-root')
  })
})

test('touch press uses hover appearance and activates the menu', async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 375, height: 812 },
  })
  const page = await context.newPage()
  try {
    await page.goto(
      'http://127.0.0.1:6007/iframe.html?id=molecules-bottomnavitem--public&viewMode=story',
    )
    const menu = page.getByRole('button', { name: 'Paslaugos', exact: true })
    await expect(menu).toBeVisible()
    const bounds = (await menu.boundingBox())!
    const client = await context.newCDPSession(page)
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }],
    })
    await expect(menu).toHaveCSS('background-color', 'rgb(249, 250, 251)')
    await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
  } finally {
    await context.close()
  }
})
