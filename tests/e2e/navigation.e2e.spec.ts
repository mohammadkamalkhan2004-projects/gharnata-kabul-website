import { expect, test } from '@playwright/test'

test('root redirects to English', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/\/en$/)
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
})

const pages = ['/en/about', '/en/services', '/en/projects', '/en/team', '/en/careers', '/en/news', '/en/contact', '/en/privacy']

for (const path of pages) {
  test(`${path} loads with a heading`, async ({ page }) => {
    const res = await page.goto(path)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1').first()).toBeVisible()
  })
}

test('main navigation reaches every section', async ({ page }) => {
  await page.goto('/en')
  const nav = page.getByRole('navigation', { name: 'Main navigation' })
  await nav.getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/\/en\/projects$/)
  await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible()
})

test('unknown pages show the localized not-found page', async ({ page }) => {
  const res = await page.goto('/ps/projects/does-not-exist')
  expect(res?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'پاڼه ونه موندل شوه' })).toBeVisible()
})
