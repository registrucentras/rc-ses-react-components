import { expect, test } from '@playwright/test'

import expectNoSeriousA11yIssues from './a11y'

const widths = [375, 768, 1440]
const sizes = [
  { story: 'icons-left', icon: 20 },
  { story: 'icons-small', icon: 16 },
]

widths.forEach((width) => {
  sizes.forEach(({ story, icon }) => {
    test(`${story}: responsive layout, icon geometry and a11y at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(
        `/iframe.html?id=molecules-segmentedcontrol--${story}&viewMode=story`,
      )
      const group = page.getByRole('radiogroup')
      const buttons = group.getByRole('radio')
      await expect(buttons).toHaveCount(3)
      const boxes = await buttons.evaluateAll((elements) =>
        elements.map((element) => {
          const { width: w, y } = element.getBoundingClientRect()
          return { width: w, y, overflow: element.scrollWidth > element.clientWidth }
        }),
      )
      boxes.forEach((box) => {
        expect(box.overflow).toBe(false)
      })
      const first = buttons.first()
      await expect(first).toHaveAccessibleName('Asmuo')
      const svg = first.locator('svg')
      await expect(svg).toHaveCSS('width', `${icon}px`)
      await expect(svg).toHaveCSS('height', `${icon}px`)
      await expect(svg).toHaveAttribute('width', `${icon}`)
      await expect(svg).toHaveAttribute('height', `${icon}`)
      await expect(svg.locator('..')).toHaveAttribute('aria-hidden', 'true')
      expect(await svg.evaluate((element) => element.innerHTML.length)).toBeGreaterThan(0)
      await expect(first).toHaveCSS('column-gap', '8px')
      await expectNoSeriousA11yIssues(page, '#storybook-root')
    })
  })
})

test('right icons follow the text and share its colour', async ({ page }) => {
  await page.goto(
    '/iframe.html?id=molecules-segmentedcontrol--icons-right&viewMode=story',
  )
  const radio = page.getByRole('radio', { name: 'Asmuo' })
  const label = radio.getByText('Asmuo')
  await expect(label).toBeVisible()
  const textBox = (await label.boundingBox())!
  const iconBox = (await radio.locator('svg').boundingBox())!
  expect(iconBox.x).toBeGreaterThanOrEqual(textBox.x + textBox.width + 7)
  const textColour = await radio.evaluate((element) => getComputedStyle(element).color)
  await expect(radio.locator('svg')).toHaveCSS('color', textColour)
})

test('disabled icon segments retain disabled and selected-disabled styling', async ({
  page,
}) => {
  await page.goto(
    '/iframe.html?id=molecules-segmentedcontrol--icons-disabled&viewMode=story',
  )
  const selected = page.getByRole('radio', { name: 'Selected disabled' })
  const disabled = page.getByRole('radio', { name: 'Disabled', exact: true })
  await expect(selected).toBeDisabled()
  await expect(disabled).toBeDisabled()
  await expect(selected).toHaveAttribute('aria-checked', 'true')
  await expect(selected.locator('svg')).toHaveCSS('color', 'rgb(107, 116, 127)')
  await expect(disabled.locator('svg')).toHaveCSS('color', 'rgb(142, 149, 158)')
  await disabled.click({ force: true })
  await expect(selected).toHaveAttribute('aria-checked', 'true')
})

const iconOnlyStories = ['icon-only', 'icon-only-small']

const naturalLabelStories = [
  'default',
  'icons-left',
  'regular-with-disabled',
  'small-with-disabled',
]
naturalLabelStories.forEach((story) => {
  test(`${story}: natural labels stay on one line when there is room`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(`/iframe.html?id=molecules-segmentedcontrol--${story}&viewMode=story`)
    const buttons = page.getByRole('radio')
    await expect(buttons.first()).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    const heights = await buttons.evaluateAll((elements) =>
      elements.map((element) => element.lastElementChild!.getBoundingClientRect().height),
    )
    heights.forEach((height) => expect(height).toBe(20))
  })
})

test('track hugs its segments when the consumer container grows', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/iframe.html?id=molecules-segmentedcontrol--icons-left&viewMode=story')
  const group = page.getByRole('radiogroup')
  await expect(group).toBeVisible()
  const before = (await group.boundingBox())!.width
  await group.evaluate((element) => {
    element.parentElement!.style.width = '900px'
  })
  expect((await group.boundingBox())!.width).toBeCloseTo(before, 0)
  expect(before).toBeLessThan(560)
})

const wrappingHeights = [
  { story: 'regular-with-disabled', height: 44 },
  { story: 'small-with-disabled', height: 36 },
]
wrappingHeights.forEach(({ story, height }) => {
  test(`${story}: wrapped label does not stretch other segments`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 900 })
    await page.goto(`/iframe.html?id=molecules-segmentedcontrol--${story}&viewMode=story`)
    const selected = page.getByRole('radio').first()
    await expect(selected).toBeVisible()
    const labelHeight = (await selected.locator('span').first().boundingBox())!.height
    expect((await selected.boundingBox())!.height).toBe(
      Math.max(height, labelHeight + height - 20),
    )
    const disabled = page.getByRole('radio').nth(1)
    const disabledLabelHeight = (await disabled.locator('span').first().boundingBox())!
      .height
    expect((await disabled.boundingBox())!.height).toBe(
      Math.max(height, disabledLabelHeight + height - 20),
    )
  })
})

iconOnlyStories.forEach((story) => {
  test(`${story} has names, keyboard selection and a visible selected focus ring`, async ({
    page,
  }) => {
    await page.goto(`/iframe.html?id=molecules-segmentedcontrol--${story}&viewMode=story`)
    const person = page.getByRole('radio', { name: 'Asmuo' })
    const list = page.getByRole('radio', { name: 'Įrašų sąrašas' })
    await expect(person).toBeVisible()
    await expect(person).toHaveAttribute('aria-label', 'Asmuo')
    expect(await person.textContent()).toBe('')
    await page.keyboard.press('Tab')
    await expect(person).toBeFocused()
    await expect(person).toHaveCSS('box-shadow', 'rgb(0, 121, 173) 0px 0px 0px 2px')
    await expect(person).toHaveAttribute('aria-checked', 'true')
    await page.keyboard.press('ArrowRight')
    await expect(list).toBeFocused()
    await expect(list).toHaveAttribute('aria-checked', 'true')
    await expect(list).toHaveCSS('box-shadow', 'rgb(0, 121, 173) 0px 0px 0px 2px')
    await expectNoSeriousA11yIssues(page, '#storybook-root')
  })
})

test('selected focus adds the token ring without changing selection or geometry', async ({
  page,
}) => {
  await page.goto('/iframe.html?id=molecules-segmentedcontrol--icons-left&viewMode=story')
  const selected = page.getByRole('radio', { name: 'Asmuo' })
  const available = page.getByRole('radio', { name: 'Įrašų sąrašas' })
  await expect(selected).toBeVisible()
  const before = await selected.boundingBox()
  await page.keyboard.press('Tab')
  await expect(selected).toBeFocused()
  await expect(selected).toHaveCSS('box-shadow', 'rgb(0, 121, 173) 0px 0px 0px 2px')
  await expect(selected).toHaveCSS('border-top-width', '2px')
  await expect(selected).toHaveCSS('background-color', 'rgb(243, 251, 254)')
  expect(await selected.boundingBox()).toEqual(before)
  await expect(page.getByRole('radiogroup')).toHaveScreenshot(
    'segmented-selected-focus.png',
  )
  await page.evaluate(() =>
    document.documentElement.style.setProperty(
      '--rc-focus-ring-default',
      '0 0 0 3px rgb(1, 2, 3)',
    ),
  )
  await expect(selected).toHaveCSS('box-shadow', 'rgb(1, 2, 3) 0px 0px 0px 3px')
  await available.focus()
  await expect(available).toHaveCSS('box-shadow', 'rgb(1, 2, 3) 0px 0px 0px 3px')
  await expect(selected).toHaveAttribute('aria-checked', 'true')
  await expect(selected).toHaveCSS('box-shadow', 'none')
})
