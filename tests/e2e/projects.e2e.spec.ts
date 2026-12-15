import { expect, test } from '@playwright/test'

test('filtering by sector shows only matching projects', async ({ page }) => {
  await page.goto('/en/projects')
  await expect(page.getByTestId('project-register').locator('li')).toHaveCount(5)
  await page.getByRole('link', { name: 'Healthcare', exact: true }).click()
  await expect(page).toHaveURL(/sector=healthcare/)
  const rows = page.getByTestId('project-register').locator('li')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('Wardak')
})

test('filtering by province updates the list', async ({ page }) => {
  await page.goto('/en/projects')
  await page.getByLabel('Province').selectOption('balkh')
  await expect(page).toHaveURL(/province=balkh/)
  await expect(page.getByTestId('project-register').locator('li')).toHaveCount(1)
})

test('a filter with no matches explains and offers a reset', async ({ page }) => {
  await page.goto('/en/projects?sector=healthcare&province=balkh')
  await expect(page.getByText('No projects match these filters.')).toBeVisible()
  await page.getByRole('link', { name: 'Clear filters' }).click()
  await expect(page.getByTestId('project-register').locator('li')).toHaveCount(5)
})

test('a project without photos shows placeholders and still renders', async ({ page }) => {
  const res = await page.goto('/en/projects/balkh-mixed-use-development')
  expect(res?.status()).toBe(200)
  await expect(page.getByTestId('image-placeholder').first()).toBeVisible()
  await expect(page.getByRole('complementary', { name: 'Key facts' })).toContainText('240,000 m²')
})
