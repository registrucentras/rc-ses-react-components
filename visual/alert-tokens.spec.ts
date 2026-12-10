/* eslint-disable no-restricted-syntax, no-await-in-loop -- Sequential scoped token mutations keep each assertion isolated. */
import { expect, test } from '@playwright/test'

test('outlined alerts consume scoped semantic status tokens', async ({ page }) => {
  await page.goto('/iframe.html?id=molecules-alert--outlined&viewMode=story')
  for (const severity of ['info', 'success', 'warning', 'error']) {
    const alert = page.locator(
      `.MuiAlert-color${severity[0].toUpperCase()}${severity.slice(1)}`,
    )
    await expect(alert).toBeVisible()
    await alert.evaluate((element, status) => {
      const root = element as HTMLElement
      root.style.setProperty(`--rc-color-status-${status}-bg`, '#112233')
      root.style.setProperty(`--rc-color-status-${status}-border`, '#223344')
      root.style.setProperty(`--rc-color-status-${status}-icon`, '#334455')
      root.style.setProperty(`--rc-color-status-${status}-text`, '#445566')
    }, severity)
    await expect(alert).toHaveCSS('background-color', 'rgb(17, 34, 51)')
    await expect(alert).toHaveCSS('border-top-color', 'rgb(34, 51, 68)')
    await expect(alert).toHaveCSS('color', 'rgb(68, 85, 102)')
    await expect(alert.locator('.MuiAlert-icon')).toHaveCSS('color', 'rgb(51, 68, 85)')
  }
})

for (const width of [390, 768, 1280]) {
  test(`icons align with single-line message text and actions at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(
      '/iframe.html?id=molecules-alert--with-action-and-close&viewMode=story',
    )
    const alerts = page.locator('.MuiAlert-outlined')
    await expect(alerts).toHaveCount(5)
    for (const alert of await alerts.all()) {
      const icon = (await alert.locator('.MuiAlert-icon').boundingBox())!
      const text = (await alert.locator('.MuiAlert-icon + div').boundingBox())!
      expect(icon.y).toBeCloseTo(text.y, 0)
      const close = (await alert.locator('.MuiAlert-action button').boundingBox())!
      const bounds = (await alert.boundingBox())!
      expect(close.y + close.height / 2).toBeCloseTo(bounds.y + bounds.height / 2, 0)
      if (width === 1280) {
        const action = (await alert.locator('.MuiAlert-message button').boundingBox())!
        expect(action.y + action.height / 2).toBeCloseTo(bounds.y + bounds.height / 2, 0)
        expect(action.height).toBeCloseTo(36, 0)
      } else {
        const action = (await alert.locator('.MuiAlert-message button').boundingBox())!
        expect(action.x).toBeCloseTo(text.x, 0)
        expect(action.y).toBeGreaterThan(text.y)
      }
    }
  })

  test(`multiline icons align with the message top at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/iframe.html?id=molecules-alert--multiline&viewMode=story')
    const alerts = page.locator('.MuiAlert-outlined')
    await expect(alerts).toHaveCount(5)
    for (const alert of await alerts.all()) {
      const icon = (await alert.locator('.MuiAlert-icon').boundingBox())!
      const message = (await alert.locator('.MuiAlert-message').boundingBox())!
      expect(message.height).toBeGreaterThan(20)
      expect(icon.y).toBeCloseTo(message.y, 0)
      const text = (await alert.locator('.MuiAlert-icon + div').boundingBox())!
      expect(icon.y).toBeCloseTo(text.y, 0)
      const close = (await alert.locator('.MuiAlert-action button').boundingBox())!
      const bounds = (await alert.boundingBox())!
      expect(close.y + close.height / 2).toBeCloseTo(bounds.y + bounds.height / 2, 0)
      if (width === 1280) {
        const action = (await alert.locator('.MuiAlert-message button').boundingBox())!
        expect(action.y + action.height / 2).toBeCloseTo(bounds.y + bounds.height / 2, 0)
      } else {
        const action = (await alert.locator('.MuiAlert-message button').boundingBox())!
        expect(action.x).toBeCloseTo(text.x, 0)
        expect(action.y).toBeGreaterThan(text.y)
      }
    }
  })

  test(`outlined alert uses Body/Small and 20px icons at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/iframe.html?id=molecules-alert--outlined&viewMode=story')
    const alert = page.locator('.MuiAlert-colorInfo')
    await expect(alert).toHaveCSS('font-size', '14px')
    await expect(alert).toHaveCSS('line-height', '20px')
    await expect(alert).toHaveCSS('gap', '12px')
    await expect(alert).toHaveCSS('padding', '12px 16px')
    await expect(alert.locator('.MuiAlert-icon svg')).toHaveCSS('width', '20px')
    await expect(alert.locator('.MuiAlert-icon')).toHaveCSS('height', '20px')
  })
}
