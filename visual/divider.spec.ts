import { expect, test } from '@playwright/test'

import expectNoSeriousA11yIssues from './a11y'

const widths = [320, 375, 768, 1440]

widths.forEach((width) => {
  test(`divider geometry and inset at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 600 })
    await page.goto('/iframe.html?id=atoms-divider--variants&viewMode=story')
    const dividers = page.locator('#storybook-root [aria-hidden="true"]')
    await expect(dividers).toHaveCount(2)
    await expect(page.getByRole('separator')).toHaveCount(0)
    const geometry = await dividers.evaluateAll((elements) =>
      elements.map((el) => {
        const line = getComputedStyle(el, '::after')
        return {
          height: el.getBoundingClientRect().height,
          lineHeight: line.height,
          top: line.top,
          start: line.insetInlineStart,
          end: line.insetInlineEnd,
          color: line.backgroundColor,
        }
      }),
    )
    expect(geometry).toEqual([
      {
        height: 16,
        lineHeight: '1px',
        top: '8px',
        start: '0px',
        end: '0px',
        color: 'rgb(220, 224, 229)',
      },
      {
        height: 16,
        lineHeight: '1px',
        top: '8px',
        start: '16px',
        end: '16px',
        color: 'rgb(220, 224, 229)',
      },
    ])
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true)
    await expect(page).toHaveScreenshot(`divider-${width}.png`, { fullPage: true })
  })
})

test('semantic separator and token overrides', async ({ page }) => {
  await page.goto('/iframe.html?id=atoms-divider--semantic&viewMode=story')
  const separator = page.getByRole('separator')
  await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  await expect(separator).not.toHaveAttribute('aria-hidden')
  await separator.evaluate((el) =>
    (el as HTMLElement).style.setProperty('--rc-color-border-subtle', '#123456'),
  )
  expect(
    await separator.evaluate((el) => getComputedStyle(el, '::after').backgroundColor),
  ).toBe('rgb(18, 52, 86)')
  await expectNoSeriousA11yIssues(page, '#storybook-root')
})

test('menu groups and BottomSheet composition', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/iframe.html?id=atoms-divider--menu-panel&viewMode=story')
  await expect(page.getByRole('separator', { name: 'Seanso veiksmai' })).toBeVisible()
  await expectNoSeriousA11yIssues(page, '#storybook-root')
  await page.goto('/iframe.html?id=atoms-divider--bottom-sheet&viewMode=story')
  await page.getByRole('button', { name: 'Atidaryti paskyros veiksmus' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByRole('separator')).toBeVisible()
  await expectNoSeriousA11yIssues(page, '[role="dialog"]')
  await expect(page).toHaveScreenshot('divider-bottom-sheet.png', { fullPage: true })
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
})
