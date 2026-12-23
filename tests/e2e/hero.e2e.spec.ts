import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, test, type Locator } from '@playwright/test'
import { adminApi } from './api'

const top = async (l: Locator) => (await l.boundingBox())!.y

test.describe('home hero', () => {
  test.describe.configure({ mode: 'serial' })

  test('on a phone: headline, then the picture area, then the description and buttons, then the figures', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/en')
    const heading = page.locator('h1')
    const visual = page.getByTestId('hero-visual')
    const text = page.getByTestId('hero-text')
    const button = page.getByRole('link', { name: 'See our projects' })
    const figures = page.locator('section[aria-labelledby="figures"]')
    const [h, v, d, b, f] = await Promise.all([heading, visual, text, button, figures].map(top))
    expect(h).toBeLessThan(v)
    expect(v).toBeLessThan(d)
    expect(d).toBeLessThan(b)
    expect(b).toBeLessThan(f)
  })

  test('the slider shows the uploaded photos and moves between them', async ({ page }) => {
    const api = await adminApi()
    const ids: number[] = []
    for (const n of [1, 2]) {
      const res = await api.post('/api/media', {
        multipart: {
          file: { name: `slide-${n}.jpg`, mimeType: 'image/jpeg', buffer: readFileSync(path.resolve(`tests/fixtures/slide-${n}.jpg`)) },
          _payload: JSON.stringify({ alt: `Test slide ${n}` }),
        },
      })
      expect(res.ok()).toBeTruthy()
      ids.push(((await res.json()) as { doc: { id: number } }).doc.id)
    }
    try {
      expect((await api.post('/api/globals/home-page', { data: { heroImages: ids } })).ok()).toBeTruthy()

      await page.goto('/en')
      const slider = page.getByRole('region', { name: 'Project photos' })
      await expect(slider.getByRole('img', { name: 'Test slide 1' })).toBeVisible()
      await expect(slider.locator('[data-slide]')).toHaveCount(2)

      await slider.getByRole('button', { name: 'Slide 2 of 2' }).click()
      await expect(slider.locator('[data-slide="1"]')).toHaveAttribute('data-active', 'true')
      await expect(slider.locator('[data-slide="0"]')).toHaveAttribute('data-active', 'false')

      await slider.getByRole('button', { name: 'Next photo' }).click()
      await expect(slider.locator('[data-slide="0"]')).toHaveAttribute('data-active', 'true')
    } finally {
      await api.post('/api/globals/home-page', { data: { heroImages: [] } })
      for (const id of ids) await api.delete(`/api/media/${id}`)
      await api.dispose()
    }
  })

  test('an uploaded company logo appears in the header', async ({ page }) => {
    const api = await adminApi()
    const res = await api.post('/api/media', {
      multipart: {
        file: { name: 'logo-test.jpg', mimeType: 'image/jpeg', buffer: readFileSync(path.resolve('tests/fixtures/slide-1.jpg')) },
        _payload: JSON.stringify({ alt: 'Logo test' }),
      },
    })
    const id = ((await res.json()) as { doc: { id: number } }).doc.id
    try {
      expect((await api.post('/api/globals/site-settings', { data: { logo: id } })).ok()).toBeTruthy()
      await page.goto('/en/about')
      await expect(page.locator('header').getByRole('img', { name: 'Gharnata' })).toBeVisible()
    } finally {
      await api.post('/api/globals/site-settings', { data: { logo: null } })
      await api.delete(`/api/media/${id}`)
      await api.dispose()
    }
  })
})
