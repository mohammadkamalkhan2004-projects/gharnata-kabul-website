import { readFileSync } from 'node:fs'
import { expect, test, type APIRequestContext, type Page } from '@playwright/test'
import { adminApi, findByEmail } from './api'

let api: APIRequestContext
let jobSlug: string
let jobId: number

test.beforeAll(async () => {
  api = await adminApi()
  const res = await api.post('/api/jobs', {
    data: { title: `E2E Site Engineer ${Date.now()}`, open: true, department: 'Building Department' },
  })
  const { doc } = (await res.json()) as { doc: { id: number; slug: string } }
  jobId = doc.id
  jobSlug = doc.slug
})

test.afterAll(async () => {
  await api.delete(`/api/jobs/${jobId}`)
  await api.dispose()
})

const pdf = readFileSync(new URL('../fixtures/cv.pdf', import.meta.url))
const inquiryForm = (page: Page) => page.locator('section[aria-labelledby="inquiry"] form')

const unique = (prefix: string) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}@example.com`

test('a proposal request sent in Dari is saved and confirmed', async ({ page }) => {
  const email = unique('inquiry')
  await page.goto('/fa/contact')
  const form = inquiryForm(page)
  await form.getByLabel('نام کامل').fill('آزمایش خودکار')
  await form.getByLabel('اداره یا سازمان').fill('وزارت صحت عامه')
  await form.getByLabel('آدرس ایمیل').fill(email)
  await form.getByLabel('نوع اداره').selectOption('ministry')
  await form.getByLabel('در باره پروژه به ما بگویید').fill('شفاخانه ۲۰۰ بستری در کندهار')
  await form.getByRole('button', { name: 'فرستادن درخواست' }).click()
  await expect(page.getByTestId('form-success')).toContainText('درخواست فرستاده شد')

  const docs = await findByEmail(api, 'inquiries', email)
  expect(docs).toHaveLength(1)
  expect(docs[0]).toMatchObject({ organisation: 'وزارت صحت عامه', organisationType: 'ministry', locale: 'fa', status: 'new' })
})

test('a proposal request with a bad email keeps the text and explains the problem', async ({ page }) => {
  await page.goto('/en/contact')
  const form = inquiryForm(page)
  await form.getByLabel('Full name').fill('Test Person')
  await form.getByRole('textbox', { name: /^Organisation/ }).fill('Test NGO')
  await form.getByLabel('Email address').fill('not-an-email')
  await form.getByLabel('Tell us about the project').fill('Water supply study')
  await form.getByRole('button', { name: 'Send request' }).click()
  await expect(page.getByText('Enter a valid email address, like name@example.com.')).toBeVisible()
  await expect(form.getByLabel('Tell us about the project')).toHaveValue('Water supply study')
})

test('a job application with a PDF CV is linked to the job', async ({ page }) => {
  const email = unique('applicant')
  await page.goto(`/en/careers/${jobSlug}`)
  await page.getByLabel('Full name').fill('Applicant Test')
  await page.getByLabel('Email address').fill(email)
  await page.getByLabel('CV').setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: pdf })
  await page.getByRole('button', { name: 'Send application' }).click()
  await expect(page.getByTestId('form-success')).toContainText('Application sent')

  const docs = await findByEmail(api, 'applications', email)
  expect(docs).toHaveLength(1)
  expect((docs[0].job as { id: number }).id).toBe(jobId)
  expect(docs[0].cv).toBeTruthy()
})

test('a CV of the wrong type is rejected with a translated message', async ({ page }) => {
  await page.goto('/ps/careers')
  await page.getByLabel('بشپړ نوم').fill('Test')
  await page.getByLabel('برېښنالیک پته').fill(unique('bad-cv'))
  await page.getByLabel('سوانح (CV)').setInputFiles({ name: 'cv.exe', mimeType: 'application/x-msdownload', buffer: Buffer.from('MZ') })
  await page.getByRole('button', { name: 'غوښتنلیک ولېږئ' }).click()
  await expect(page.getByText('سوانح باید PDF، DOC یا DOCX فایل وي.')).toBeVisible()
})

test('a corrupt PDF is reported as a CV problem, not a server error', async ({ page }) => {
  await page.goto('/en/careers')
  await page.getByLabel('Full name').fill('Test')
  await page.getByLabel('Email address').fill(unique('corrupt-cv'))
  await page.getByLabel('CV').setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4 broken') })
  await page.getByRole('button', { name: 'Send application' }).click()
  await expect(page.getByText('The CV must be a PDF, DOC or DOCX file.')).toBeVisible()
})

test('CVs are not publicly downloadable', async ({ request }) => {
  const res = await request.get('/api/cvs')
  expect(res.status()).toBe(403)
})

test('downloading the company profile records who asked', async ({ page }) => {
  const email = unique('profile')
  await page.goto('/en/about')
  await page.getByRole('button', { name: 'Download company profile' }).click()
  const dialog = page.getByRole('dialog', { name: 'Download our company profile' })
  await dialog.getByLabel('Full name').fill('Donor Officer')
  await dialog.getByLabel('Organisation').fill('Example Foundation')
  await dialog.getByLabel('Email address').fill(email)
  await dialog.getByRole('button', { name: 'Download profile' }).click()
  await expect(dialog.getByTestId('profile-success')).toBeVisible()
  expect(await findByEmail(api, 'profile-downloads', email)).toHaveLength(1)
})
