# Gharnata Kabul Office Website — Design

Date: 2026-12-15
Status: Draft for approval

## 1. Intent and why

Gharnata Construction and Engineering Consulting is the Afghanistan (Kabul) office of Gharnata
Consultant Engineers (GCE), founded in Doha in 2011 with sister offices abroad, each with its own
website. This project builds the Kabul office's website.

The site's job is to **win institutional work**: ministries, donors/NGOs, and private developers
should come away convinced the Kabul office combines GCE's international standing with local
capability, and then contact the office. Secondary jobs: recruit engineers (careers), and publish
news. Clients are institutions, not homeowners — no "instant quote" flows.

The site must be **fully functional and dynamic**: all content is managed by staff from an admin
dashboard and stored in a database; visitor submissions are stored and worked from an inbox.
It must look and behave like a **professional international firm's site**.

## 2. Goals, non-goals, anti-goals

**Goals**
- Public site in **English (default)**, with a language switcher to **Dari** and **Pashto** (RTL).
- Every content section editable from an admin dashboard, per language.
- Inquiry (request a proposal), job application (with CV upload), and profile-download lead capture,
  all stored in the database with email notification to staff.
- Seeded with the real content from the company profile (5 projects, services, team, structure).
- Runs entirely on the developer's PC (localhost) now; deployable to a server/domain later
  without code changes (configuration only).

**Non-goals (this phase)**
- Hosting, domain, production email domain setup (later phase).
- Client portal / project tracking for clients.
- Online payments, e-tendering, mobile app.
- Re-building the sister offices' sites; we only link to them.

**Anti-goals (failure even if it "works")**
- Looks like a generic template or a cheap theme.
- Dari/Pashto pages that are broken in RTL (mirrored layout, fonts, numbers wrong) or show blank
  content.
- Staff need a developer to change text, projects, team members, or jobs.
- Lost inquiries (a submission that isn't saved or that nobody is notified of).

## 3. Constraints

- Development target: Windows/macOS/Linux PC, localhost. Requires Node.js 22 LTS, pnpm, and
  Docker Desktop (for PostgreSQL and a local mail catcher). A no-Docker path (local PostgreSQL
  install) is documented as a fallback.
- All technology current and mainstream for 2026–2027.
- Content languages: `en` (default), `fa` (Dari), `ps` (Pashto).

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| **A (chosen)** | Next.js + **Payload CMS 3** embedded in the same app, PostgreSQL | Admin, auth, roles, field-level localization, uploads, drafts/versions come built-in and tested. Admin UI follows Payload's design (brandable). |
| B | Next.js with a fully custom-built admin | Full control of admin look, but much more code to build and maintain for no visitor-facing gain. |
| C | Separate NestJS API + Next.js frontend + custom admin | Only pays off with a mobile app or other API consumers; doubles setup and hosting. |

**Picked: A**, chosen by the client on the developer's recommendation: it delivers a professional,
multilingual, fully dynamic site with the least custom code and risk.

## 5. Technology stack

- **Next.js 15** (App Router, React 19, Server Components), **TypeScript** (strict).
- **Payload CMS 3** (admin at `/admin`, REST + Local API), **PostgreSQL 17** via
  `@payloadcms/db-postgres` (Drizzle under the hood, with migrations).
- **Tailwind CSS v4** + **shadcn/ui** components; **Motion** for restrained animations.
- **next-intl** for locale routing (`/en`, `/fa`, `/ps`) and UI-string translations.
- Fonts: **Inter** (Latin), **Vazirmatn** (Dari/Pashto), self-hosted via `next/font`.
- Email: **Nodemailer** adapter → **Mailpit** locally (catches all mail at `localhost:8025`);
  swappable to **Resend**/SMTP in production by env vars.
- Uploads: local disk in development; S3-compatible storage (R2/S3) via `@payloadcms/storage-s3`
  in production, switched by env vars.
- Validation: **Zod** on all public forms. Spam: honeypot field + rate limiting per IP;
  **Cloudflare Turnstile** wired in but disabled unless keys are set.
- Maps: OpenStreetMap embed (no API key).
- Testing: **Vitest** (unit/integration), **Playwright** (end-to-end, incl. RTL checks).
- Tooling: pnpm, ESLint, Prettier, Docker Compose (Postgres + Mailpit).

## 6. Public website

All pages exist under each locale prefix: `/en/...` (default; `/` redirects to `/en`), `/fa/...`,
`/ps/...`. `<html lang dir>` set per locale; layout mirrors in RTL using Tailwind logical
properties (`ms-`, `pe-`, `start-`, etc.).

**Header:** logo, navigation, language switcher (English / دری / پښتو) that keeps the current
page, "Request a Proposal" button. **Footer:** Kabul office contact, GCE global offices, social
links, quick links.

| Page | Content |
|---|---|
| Home | Hero (headline + flagship project imagery), key figures (est. 2011, offices, projects, staff), sectors/services, featured projects, "Part of GCE international" strip with sister-office links, latest news, call to action |
| About | GCE story, Afghanistan expansion (2023), approach & philosophy, sustainability commitment, organisational structure diagram (CEO → 3 units, matrix PM model) |
| Services | List + detail page per service (5 areas of expertise + engineering disciplines: transport, surveying, geotechnical, QA/QC, cost estimation, E&S) |
| Projects | Grid filterable by sector and province; detail page: client, location, scope, purpose, key achievements, gallery, key facts (e.g. 40,000 m² plot / 240,000 m² GFA), related projects |
| Team | Leadership + department heads, grouped by unit; name, role, qualification, years of experience, photo |
| Careers | Open positions list + detail; application form (name, email, phone, position, cover note, CV PDF/DOCX ≤ 5 MB) |
| News | Paginated list + article pages |
| Contact / Request a Proposal | Inquiry form (name, organisation, organisation type: Ministry / NGO-Donor / Private developer / Other, email, phone, sector, message), office address, map, phone/email |
| Company profile download | Button opens a short form (name, organisation, email) then serves the PDF; stored as a lead |
| Legal | Privacy policy page (editable) |

**Fallback rule:** if a field has no Dari/Pashto translation, the English text is shown (Payload
`fallback: true`). UI strings (buttons, labels) are fully translated in `messages/{en,fa,ps}.json`.

**SEO:** per-page title/description per locale, `hreflang` alternates, sitemap.xml, robots.txt,
Open Graph images, JSON-LD (`Organization`, `LocalBusiness`). Images via `next/image`.

**Design direction:** architectural, restrained, premium — generous whitespace, strong
photography, refined typography. The goal is a flagship site that outclasses the sister offices'
sites and showcases the Kabul team's web capability.

**Colour palette (client-chosen, may change later):** deep/dark red (burgundy family, not bright
red) as the brand colour, on off-white backgrounds, with charcoal text and a darker red for hover/
footer surfaces. All colours are defined as design tokens (CSS variables in one theme file) so a
later palette change is a one-file edit. No logo supplied yet: a clean typographic wordmark
"GHARNATA" is used as a placeholder, replaceable from `site-settings`.

**Images:** no photos supplied yet. Every image slot (hero, project covers, galleries, team photos,
news covers) renders a branded placeholder (subtle architectural pattern + label) until staff
upload real images from the admin — no layout depends on images being present.

## 7. Admin dashboard (`/admin`, Payload)

**Collections** (fields marked *L* are localized en/fa/ps):
- `projects`: title*L*, slug, summary*L*, client*L*, location/province, sector (rel), status
  (completed/ongoing/proposal), scope*L*, purpose*L*, achievements*L* (array), key facts (array:
  label*L*, value), cover image, gallery, featured flag, order, draft/published.
- `services`: title*L*, slug, summary*L*, body*L* (rich text), icon, image, order.
- `sectors`: name*L*, slug (healthcare, transport, residential, commercial, religious, mixed-use,
  education, heritage, ...).
- `team-members`: name*L*, role*L*, unit (enum), qualification*L*, years of experience, photo,
  bio*L*, show-on-site flag, order.
- `jobs`: title*L*, department, location, type, description*L*, requirements*L*, deadline,
  open/closed.
- `news`: title*L*, slug, excerpt*L*, body*L*, cover, published date.
- `offices`: name*L*, city, country, address*L*, phone, email, website URL, is-this-office flag.
- `inquiries` (submissions; admin read-only content): form data + status (new / in progress /
  closed) + internal notes.
- `applications`: form data + CV file + linked job + status (new / shortlisted / rejected / hired).
- `profile-downloads`: lead data + timestamp.
- `media`: images/files with alt text*L*.
- `users`: email, name, role.

**Globals:** `site-settings` (contact details, socials, key figures, profile PDF file, notification
email addresses), `home-page` (hero text*L*, featured selections), `about-page` (sections*L*).

**Roles & access:**
- Admin: everything, incl. users and settings.
- Editor: content collections + media; no users/settings/submissions.
- HR: jobs + applications only.
- Public (API): read published content only; create-only on submissions (via server actions).

**Admin UX:** admin interface language selectable (English/فارسی), localization tabs on each
document, live preview of pages, drafts & version history on projects/news/services.

**Notifications:** new inquiry → email to configured sales address; new application → HR address;
submitter gets a confirmation email in the language they used.

## 8. Seed data

A seed script loads the company profile content: services, 5 projects (Wardak hospital, Torghondy–
Shindad railway, commercial/residential nationwide, masjids, Balkh mixed-use), sectors, team
members (names, roles, qualifications as in the profile), org structure text, offices, and
site settings. Placeholder images are used until real photos are supplied. Seed creates one admin
user from env vars. Dari/Pashto seed translations: see §11.

## 9. Security & quality

- Server-side Zod validation; file uploads restricted by MIME type and size; CVs not publicly
  listed (served only to authenticated Admin/HR).
- Rate limiting on form endpoints; honeypot; optional Turnstile.
- Security headers (CSP, HSTS in prod, X-Frame-Options), secure cookies, env-based secrets
  (`.env.example` provided, `.env` git-ignored).
- Accessibility: WCAG 2.2 AA target (contrast, keyboard nav, labels, alt text).
- Performance target: Lighthouse ≥ 90 on Home and Project pages (mobile).
- Tests: unit tests for validation/utilities; integration tests for access control and form
  submission; Playwright E2E for navigation, language switching (incl. RTL `dir` and layout),
  inquiry and application submission, and admin login/content edit → visible on site.

## 10. Local development & later deployment

- `docker compose up -d` → PostgreSQL + Mailpit. `pnpm install`, `pnpm seed`, `pnpm dev` →
  site at `http://localhost:3000`, admin at `/admin`, emails at `http://localhost:8025`.
- README with step-by-step setup for Windows and macOS, incl. no-Docker fallback.
- Deployment later is config-only: production DB URL, S3/R2 keys, mail provider, site URL.
  A production `Dockerfile` is included so it can run on any VPS or platform.

## 11. Decided by the builder (marked as calls)

- Payload's built-in Nodemailer + Mailpit locally (instead of Resend now) — no account needed
  for localhost.
- Local disk uploads in development.
- Calendar: Gregorian dates displayed with locale formatting; numerals follow locale
  (Persian digits in fa/ps) — *builder's call, client can change*.
- Dari/Pashto: all UI strings and seed content translated into **Afghan Dari** (Afghan
  vocabulary and conventions, not Iranian Farsi) and **Afghan (Kabul-standard) Pashto**, as
  directed by the client. A native-speaker review before launch is still recommended.

## 12. Client decisions (2026-12-15)

- Code lives in a new, separate GitHub repository under the client's account; work happens there.
- Palette: dark red + off-white (see §6); changeable later.
- No photos yet: placeholders everywhere, real assets added later.
- Translations: Afghan Dari and Afghan Pashto.
- Offices (per profile): Doha, Qatar (headquarters); Turkey; Spain; Germany; Canada;
  Kabul, Afghanistan (this site). Sister-office URLs to be filled in via admin.
