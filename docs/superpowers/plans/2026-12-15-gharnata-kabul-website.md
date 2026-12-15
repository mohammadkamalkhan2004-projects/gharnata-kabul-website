# Gharnata Kabul Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A trilingual (EN default, Dari, Pashto) dynamic company website with a Payload admin, running on localhost.

**Architecture:** One Next.js app. Payload CMS 3 lives in route group `(payload)` (admin at `/admin`, API at `/api`); the public site lives in `(frontend)/[locale]`, reads content via Payload's Local API in Server Components, and submits forms through Server Actions. next-intl handles locale routing and UI strings; Payload field-level localization (with English fallback) handles content.

**Tech Stack:** Next.js 16, React 19, TypeScript, Payload 3.96 (db-postgres, richtext-lexical, email-nodemailer), PostgreSQL 17, next-intl 4, Tailwind CSS 4, Zod 4, Vitest, Playwright, Docker Compose (Postgres + Mailpit).

**Spec:** `docs/superpowers/specs/2026-12-15-gharnata-kabul-website-design.md`

## Global Constraints

- Locales: `en` (default), `fa` (Dari), `ps` (Pashto); `fa`/`ps` are RTL. URL prefix always present (`/en/...`); `/` redirects to `/en`.
- Content fallback: missing fa/ps field shows English.
- Translations are Afghan Dari and Afghan Pashto, not Iranian Farsi.
- Palette (tokens in `src/app/(frontend)/globals.css` only): brand `#7A1F2B` (deep red), brand-dark `#4E1219`, off-white `#F7F4EF`, surface `#FFFFFF`, ink `#1F1B1A`, muted `#6B6461`, line `#E4DDD3`. No bright red.
- Fonts: Inter (Latin) and Vazirmatn (Arabic script) via `next/font`.
- Images optional everywhere: a missing image renders `<ImagePlaceholder>`, never a broken layout.
- CV uploads: PDF/DOC/DOCX only, ≤ 5 MB, readable only by Admin/HR.
- Roles: `admin`, `editor`, `hr`.
- Localhost: `docker compose up -d`, `pnpm seed`, `pnpm dev`; mail visible at `http://localhost:8025`.

## Review Focus

- Switching language on a detail page (e.g. a project) keeps the same item in the new language, not the home page — e2e test in Task 6.
- Dari/Pashto page with an untranslated field shows English text, not empty — integration test in Task 3.
- Form submitted with a honeypot filled, or the 6th submission in a minute from one IP, is rejected without being stored — unit test in Task 7.
- CV with a disallowed type (e.g. `.exe`) or > 5 MB is rejected with a localized message — unit test in Task 7.
- A project with no cover/gallery images renders placeholders and the page still loads — e2e test in Task 6.

---

### Task 1: Scaffold, local infrastructure, theme and locale routing

**Files:** `package.json`, `docker-compose.yml`, `.env.example`, `next.config.ts`, `src/payload.config.ts`, `src/app/(payload)/**` (from Payload template), `src/i18n/routing.ts`, `src/i18n/request.ts`, `src/proxy.ts`, `messages/{en,fa,ps}.json`, `src/app/(frontend)/[locale]/layout.tsx`, `src/app/(frontend)/globals.css`, `vitest.config.mts`, `playwright.config.ts`, `tests/unit/i18n.test.ts`

**Produces:** `routing` (next-intl `defineRouting({ locales: ['en','fa','ps'], defaultLocale: 'en', localePrefix: 'always' })`), `isRtl(locale: Locale): boolean`, `Locale` type, `Link`/`redirect`/`usePathname`/`useRouter` from `createNavigation(routing)` in `src/i18n/navigation.ts`.

- [ ] Write `tests/unit/i18n.test.ts`: `isRtl('fa') === true`, `isRtl('ps') === true`, `isRtl('en') === false`; every key in `messages/en.json` exists in `fa.json` and `ps.json` (recursive key compare).
- [ ] Run `pnpm test:unit` — fails (modules missing).
- [ ] Scaffold from Payload blank template (Postgres), add next-intl, Tailwind 4, Docker Compose (postgres:17, axllent/mailpit), `.env.example` (`DATABASE_URI`, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`, `SMTP_HOST/PORT`, `MAIL_FROM`, `SEED_ADMIN_EMAIL/PASSWORD`), locale layout setting `<html lang dir>`, fonts and palette tokens.
- [ ] Run `pnpm test:unit` and `pnpm build` — pass.
- [ ] Commit.

### Task 2: Content model, access control, localization

**Files:** `src/collections/{Users,Media,Projects,Services,Sectors,TeamMembers,Jobs,News,Offices,Inquiries,Applications,ProfileDownloads,CVs}.ts`, `src/globals/{SiteSettings,HomePage,AboutPage}.ts`, `src/access/roles.ts`, `tests/int/access.int.spec.ts`, `tests/int/localization.int.spec.ts`

**Produces:** collection slugs exactly: `users, media, projects, services, sectors, team-members, jobs, news, offices, inquiries, applications, profile-downloads, cvs`; global slugs `site-settings, home-page, about-page`. Access helpers `isAdmin`, `isAdminOrEditor`, `isAdminOrHR`, `publishedOrAuthenticated`. Fields per spec §7. Payload `localization: { locales: [en, fa, ps], defaultLocale: 'en', fallback: true }` with `rtl: true` on fa/ps.

- [ ] Write int tests: editor cannot read `inquiries`/`applications`/`cvs`; HR can read `applications` and `cvs` but cannot update `projects`; anonymous can read published `projects` but not drafts; a project created with only `en` title returns the en title when read with `locale: 'fa'`.
- [ ] Run — fail.
- [ ] Implement collections, globals, access; generate types (`pnpm generate:types`) and migration.
- [ ] Run — pass. Commit.

### Task 3: Seed data in three languages

**Files:** `src/seed/{index.ts,data/*.ts}`, `package.json` script `seed`, `tests/int/seed.int.spec.ts`

**Produces:** `seed(payload: Payload): Promise<void>` — idempotent (wipes and re-creates content collections, keeps users), creates admin from `SEED_ADMIN_*`.

- [ ] Test: after seed, 5 projects, ≥ 9 services, 6 offices (Doha HQ, Turkey, Spain, Germany, Canada, Kabul with `isThisOffice`), team members include "Wahidullah Halimi"; Wardak project `fa` title is not equal to its `en` title; running seed twice keeps 5 projects.
- [ ] Run — fail. Implement with content from the company profile and Afghan Dari/Pashto translations. Run — pass. Commit.

### Task 4: Shell — header, footer, language switcher, placeholders, UI kit

**Files:** `src/components/layout/{Header,Footer,LanguageSwitcher,MobileNav}.tsx`, `src/components/ui/*` (Button, Container, SectionHeading, Badge), `src/components/ImagePlaceholder.tsx`, `src/components/CmsImage.tsx`, `src/lib/payload.ts`

**Produces:** `getPayloadClient(): Promise<Payload>`; `<CmsImage media={Media|number|null|undefined} label alt sizes className />` that falls back to `<ImagePlaceholder label />`; `LanguageSwitcher` uses `router.replace(pathname, { locale })` so the current page is kept.

- [ ] Covered by e2e in Task 6 (language switch keeps page, placeholders). Implement, `pnpm build` passes, commit.

### Task 5: Public pages

**Files:** `src/app/(frontend)/[locale]/{page,about/page,services/page,services/[slug]/page,projects/page,projects/[slug]/page,team/page,careers/page,careers/[slug]/page,news/page,news/[slug]/page,contact/page,privacy/page,not-found}.tsx`, `src/components/sections/*`, `src/lib/queries.ts`

**Produces:** queries `getProjects({locale, sector?, province?})`, `getProjectBySlug(slug, locale)`, `getServices`, `getService`, `getTeam`, `getJobs`, `getJob`, `getNews({page})`, `getArticle`, `getOffices`, `getSiteSettings`, `getHomePage`, `getAboutPage` — all `locale: Locale` + `fallbackLocale: 'en'`. Project filter via `?sector=&province=` search params. Org-structure diagram as an HTML/CSS component.

- [ ] Implement pages per spec §6; unknown slug → `notFound()`. `pnpm build` passes. Commit.

### Task 6: End-to-end tests for the site

**Files:** `tests/e2e/{navigation,i18n,projects}.e2e.spec.ts`

- [ ] Tests: `/` → `/en`; every nav link returns 200 and shows its `h1`; `/fa` has `html[dir=rtl][lang=fa]`; on `/en/projects/<wardak-slug>` choosing Pashto lands on `/ps/projects/<wardak-slug>`; projects filter by sector "Healthcare" shows only the Wardak project; a project with no images shows `[data-testid=image-placeholder]`; unknown slug shows 404.
- [ ] Run `pnpm test:e2e` — pass (fix pages as needed). Commit.

### Task 7: Forms — inquiry, job application, profile download

**Files:** `src/lib/forms/{schemas.ts,rateLimit.ts,guard.ts}`, `src/app/(frontend)/[locale]/_actions/{inquiry,application,profile}.ts`, `src/components/forms/{InquiryForm,ApplicationForm,ProfileDownloadDialog}.tsx`, `src/lib/email.ts`, `tests/unit/forms.test.ts`, `tests/e2e/forms.e2e.spec.ts`

**Produces:** `inquirySchema`, `applicationSchema`, `profileSchema` (Zod; error messages are message keys); `rateLimit(key: string, limit = 5, windowMs = 60_000): boolean`; `validateCv(file: File): 'ok' | 'type' | 'size'`; actions return `{ ok: true } | { ok: false, errors: Record<string,string> }`. Emails: staff notification to `site-settings.notificationEmails` + localized confirmation to submitter.

- [ ] Unit tests: honeypot filled → rejected; 6th call within window → `false`; `validateCv` for `.exe` → `'type'`, 6 MB pdf → `'size'`, 1 MB pdf → `'ok'`; invalid email → error key `errors.email`.
- [ ] E2E: submitting inquiry in `/fa/contact` shows success and an `inquiries` doc exists; application with PDF creates an `applications` doc linked to the job; profile download form returns the PDF link and stores a lead.
- [ ] Implement; run unit + e2e — pass. Commit.

### Task 8: SEO, security headers, production readiness, docs

**Files:** `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/seo.ts`, `next.config.ts` headers, `Dockerfile`, `README.md`, `tests/unit/seo.test.ts`

**Produces:** `buildMetadata({ locale, path, title, description, image? }): Metadata` with `alternates.languages` for en/fa/ps + `x-default`.

- [ ] Unit test: `buildMetadata` for `/projects` in `fa` has canonical `${SITE}/fa/projects` and three language alternates.
- [ ] Implement sitemap (all locales × all published slugs), robots, JSON-LD Organization on home, CSP/security headers, Dockerfile, README (Windows/macOS setup, no-Docker fallback, admin guide, how to change colours/logo/photos).
- [ ] Run full test suite + `pnpm build` + Lighthouse spot check on `/en`. Commit and push to `main`.
