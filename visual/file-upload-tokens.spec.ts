import { expect, test } from '@playwright/test'

const storyUrl = (story: string) =>
  `/iframe.html?id=organisms-filedropzone--${story}&viewMode=story`

const widths = [375, 768, 1024, 1440]

widths.forEach((width) => {
  test(`File upload preserves selection at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto('/iframe.html?id=organisms-fileupload--token-bindings&viewMode=story')
    const upload = page.locator('#file-token-empty')
    await upload.setInputFiles({
      name: 'example.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('Document'),
    })
    await expect(upload.locator('..')).toContainText('example.pdf')
    await expect(page.locator('#file-token-disabled')).toBeDisabled()
  })
})

test('File upload reads live DS tokens', async ({ page }) => {
  await page.goto('/iframe.html?id=organisms-fileupload--token-overrides&viewMode=story')
  const upload = page.locator('#file-token-empty').locator('..')
  await expect(upload).toHaveCSS('background-color', 'rgb(255, 250, 240)')
  await expect(upload).toHaveCSS('border-radius', '12px')
})

widths.forEach((width) => {
  test(`FileDropzone appends and removes files at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 })
    await page.goto(storyUrl('dropzone-with-files'))

    // The file list is a sibling of the upload area, not inside it.
    const fileList = page.locator('#dropzone-files')
    await expect(fileList.getByRole('listitem')).toHaveCount(3)

    await page.locator('#dropzone').setInputFiles({
      name: 'example.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('Document'),
    })

    const rows = fileList.getByRole('listitem')
    await expect(rows).toHaveCount(4)
    await expect(rows.last()).toContainText('example.pdf')

    const removeButton = rows.last().getByRole('button')
    const box = await removeButton.boundingBox()
    const minTarget = width < 600 ? 44 : 24
    expect(box?.width).toBeGreaterThanOrEqual(minTarget)
    expect(box?.height).toBeGreaterThanOrEqual(minTarget)

    await removeButton.click()
    await expect(rows).toHaveCount(3)
    await expect(fileList).not.toContainText('example.pdf')
  })
})

test('FileDropzone reads DS tokens', async ({ page }) => {
  await page.goto(storyUrl('dropzone-rest'))
  const dropzone = page.locator('#dropzone').locator('..')
  await expect(dropzone).toHaveCSS('border-style', 'dashed')
  await expect(dropzone).toHaveCSS('border-color', 'rgb(197, 202, 209)')
  await expect(dropzone).toHaveCSS('padding-left', '32px')
  await expect(dropzone).toHaveCSS('padding-top', '24px')

  await page.goto(storyUrl('dropzone-drag-over'))
  await expect(page.locator('#dropzone').locator('..')).toHaveCSS(
    'background-color',
    'rgb(243, 251, 254)',
  )
})

test('FileDropzone limit makes the upload area inactive', async ({ page }) => {
  await page.goto(storyUrl('dropzone-limit-reached'))
  const input = page.locator('#dropzone')
  await expect(input).toBeDisabled()
  await expect(input.locator('..')).toHaveAttribute('aria-disabled', 'true')
})

test('FileDropzone disabled state', async ({ page }) => {
  await page.goto(storyUrl('dropzone-disabled'))
  await expect(page.locator('#dropzone')).toBeDisabled()
})
