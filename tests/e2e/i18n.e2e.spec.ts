import { expect, test } from '@playwright/test'

test('Dari and Pashto pages are right-to-left', async ({ page }) => {
  await page.goto('/fa')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa')
  await page.goto('/ps/about')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('html')).toHaveAttribute('lang', 'ps')
})

test('switching language keeps the same project', async ({ page }) => {
  await page.goto('/en/projects/wardak-university-teaching-hospital')
  await page.locator('header').getByRole('link', { name: 'پښتو' }).first().click()
  await expect(page).toHaveURL(/\/ps\/projects\/wardak-university-teaching-hospital$/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('وردګ')
})

test('the switcher shows the current language', async ({ page }) => {
  await page.goto('/fa/services')
  await expect(page.locator('header [data-locale="fa"]').first()).toHaveAttribute('aria-current', 'true')
})

test('Dari pages use Eastern Arabic-Indic digits for key figures', async ({ page }) => {
  await page.goto('/fa')
  await expect(page.getByText('۲۰۱۱').first()).toBeVisible()
})
