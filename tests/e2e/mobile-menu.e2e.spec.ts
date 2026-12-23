import { expect, test, type Page } from '@playwright/test'

// Phone-sized screen (iPhone 14 / Galaxy S-class width).
test.use({ viewport: { width: 390, height: 844 }, hasTouch: true })

const W = 390

async function box(page: Page) {
  return page.locator('#mobile-menu').boundingBox()
}

test('English: the menu slides in from the left as a side panel and slides away on a second tap', async ({ page }) => {
  await page.goto('/en')
  await page.getByRole('button', { name: 'Open menu' }).click()

  const drawer = page.locator('#mobile-menu')
  const about = drawer.getByRole('link', { name: 'About', exact: true })
  await expect(about).toBeInViewport()
  await expect(drawer.getByRole('link', { name: 'Contact', exact: true })).toBeInViewport()

  // A side panel attached to the left edge, tall, not a full-width drop-down.
  await expect.poll(async () => Math.round((await box(page))!.x)).toBe(0)
  const open = (await box(page))!
  expect(open.width).toBeLessThan(W)
  expect(open.height).toBeGreaterThan(600)

  await page.getByRole('button', { name: 'Close menu' }).click()
  await expect(about).not.toBeInViewport()
  // It left towards the left.
  await expect.poll(async () => (await box(page))!.x).toBeLessThan(0)
})

test('Dari: the menu slides in from the right', async ({ page }) => {
  await page.goto('/fa')
  await page.getByRole('button', { name: 'باز کردن مینو' }).click()

  const drawer = page.locator('#mobile-menu')
  await expect(drawer.getByRole('link', { name: 'درباره ما', exact: true })).toBeInViewport()
  await expect.poll(async () => { const b = (await box(page))!; return Math.round(b.x + b.width) }).toBe(W)

  await page.getByRole('button', { name: 'بستن مینو' }).click()
  await expect(drawer.getByRole('link', { name: 'درباره ما', exact: true })).not.toBeInViewport()
  await expect.poll(async () => (await box(page))!.x).toBeGreaterThanOrEqual(W)
})

test('Pashto: the menu slides in from the right and a link opens its page', async ({ page }) => {
  await page.goto('/ps')
  await page.getByRole('button', { name: 'مینو پرانیستل' }).click()
  const drawer = page.locator('#mobile-menu')
  await expect(drawer.getByRole('link', { name: 'زموږ په اړه', exact: true })).toBeInViewport()
  await expect.poll(async () => { const b = (await box(page))!; return Math.round(b.x + b.width) }).toBe(W)
  expect((await box(page))!.width).toBeLessThan(W)
  await drawer.getByRole('link', { name: 'زموږ په اړه', exact: true }).click()
  await page.waitForURL(/\/ps\/about/)
  await expect(drawer.getByRole('link', { name: 'زموږ په اړه', exact: true })).not.toBeInViewport()
})
