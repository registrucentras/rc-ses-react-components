import { expect, test } from '@playwright/test'

import expectNoSeriousA11yIssues from './a11y'

test('one named anchor, decorative Icon-tile 40, keyboard and whole-tile activation', async ({
  page,
}) => {
  await page.goto('/iframe.html?id=molecules-linktile--rest&viewMode=story')
  const link = page.getByRole('link', { name: 'D.U.K.', exact: true })
  await expect(link).toBeVisible()
  await expect(page.getByRole('link')).toHaveCount(1)
  const tile = link.locator('.IconWithSquareBackground-root')
  await expect(tile).toHaveCSS('width', '40px')
  await expect(tile).toHaveCSS('height', '40px')
  await expect(tile).toHaveCSS('background-color', 'rgb(243, 251, 254)')
  await expect(tile.locator('svg')).toHaveCSS('width', '22px')
  await expect(tile.locator('svg')).toHaveCSS('height', '22px')
  await expect(link.locator('[aria-hidden="true"]')).toHaveCount(1)
  expect((await link.boundingBox())!.height).toBe(140)
  await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-width', '2px')
  await expect(link).toHaveCSS('outline-offset', '0px')
  await expect(page).toHaveScreenshot('link-tile-focus.png', { fullPage: true })
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#faq$/)
  await page.goto('/iframe.html?id=molecules-linktile--rest&viewMode=story')
  await page.getByRole('link').click({ position: { x: 20, y: 10 } })
  await expect(page).toHaveURL(/#faq$/)
})

test('hover and current focus match Figma without changing the label', async ({
  page,
}) => {
  await page.goto('/iframe.html?id=molecules-linktile--rest&viewMode=story')
  const link = page.getByRole('link', { name: 'D.U.K.' })
  await link.hover()
  await expect(link).toHaveCSS('background-color', 'rgb(249, 250, 251)')
  await expect(link).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)')
  await expect(page).toHaveScreenshot('link-tile-hover.png', { fullPage: true })
  await page.goto('/iframe.html?id=molecules-linktile--current&viewMode=story')
  await expect(link).toBeVisible()
  await expect(link).toHaveAttribute('aria-current', 'page')
  await expect(link).toHaveCSS('background-color', 'rgb(243, 251, 254)')
  await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  await expect(link).toHaveCSS('outline-width', '2px')
  await expect(link).toHaveAttribute('aria-current', 'page')
  await expect(page).toHaveScreenshot('link-tile-current-focus.png', { fullPage: true })
  await expectNoSeriousA11yIssues(page, '#storybook-root')
})

const widths = [320, 375, 768, 1440]
widths.forEach((width) => {
  test(`help grid, long labels and a11y at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/iframe.html?id=molecules-linktile--mobile-help&viewMode=story')
    const links = page.getByRole('navigation').getByRole('link')
    await expect(links).toHaveCount(5)
    const first = (await links.nth(0).boundingBox())!
    const second = (await links.nth(1).boundingBox())!
    expect(first.y).toBe(second.y)
    expect(first.height).toBe(second.height)
    expect(second.x).toBeGreaterThan(first.x)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true)
    await expectNoSeriousA11yIssues(page, '#storybook-root')
    await expect(page).toHaveScreenshot(`link-tile-help-${width}.png`, { fullPage: true })
    await page.goto('/iframe.html?id=molecules-linktile--long-label&viewMode=story')
    await expect(page.getByRole('link')).toBeVisible()
    expect((await page.getByRole('link').boundingBox())!.height).toBeGreaterThan(140)
    expect(
      await page.getByRole('link').evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true)
    await expectNoSeriousA11yIssues(page, '#storybook-root')
  })
})

test('touch press matches hover and supports cancellation and activation', async ({
  browser,
}) => {
  const context = await browser.newContext({
    hasTouch: true,
    viewport: { width: 375, height: 812 },
  })
  try {
    const page = await context.newPage()
    await page.goto(
      'http://127.0.0.1:6007/iframe.html?id=molecules-linktile--rest&viewMode=story',
    )
    const link = page.getByRole('link', { name: 'D.U.K.' })
    await expect(link).toBeVisible()
    const bounds = (await link.boundingBox())!
    const client = await context.newCDPSession(page)
    const x = bounds.x + bounds.width / 2
    const y = bounds.y + bounds.height / 2
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x, y }],
    })
    await expect(link).toHaveCSS('background-color', 'rgb(249, 250, 251)')
    await client.send('Input.dispatchTouchEvent', {
      type: 'touchCancel',
      touchPoints: [],
    })
    await expect(link).not.toHaveAttribute('data-touch-pressed')
    await page.goto(
      'http://127.0.0.1:6007/iframe.html?id=molecules-linktile--rest&viewMode=story',
    )
    await page.getByRole('link').tap()
    await expect(page).toHaveURL(/#faq$/)
    await expect(page.getByRole('link')).not.toHaveAttribute('data-touch-pressed')
  } finally {
    await context.close()
  }
})
