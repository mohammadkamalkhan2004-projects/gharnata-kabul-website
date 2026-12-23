# Gharnata Construction and Engineering Consulting — Kabul office website

The website of the Afghanistan office of Gharnata Consultant Engineers (GCE), in **English** (default), **Dari** and **Pashto**, with an admin dashboard where staff manage all content.

- **Public site:** home, about, services, projects (with filters), team, careers (with online applications), news, contact (proposal requests), privacy policy
- **Admin dashboard** (`/admin`): projects, services, team, jobs, news, offices, page texts, site settings, and an inbox for proposal requests, job applications and profile downloads
- **Languages:** every page exists at `/en/…`, `/fa/…` (Dari) and `/ps/…` (Pashto). Dari and Pashto are right-to-left. Content without a translation falls back to English.

## Technology

| Part | Technology |
|---|---|
| Framework | Next.js 16 (App Router, React 19), TypeScript |
| CMS / admin / API | Payload CMS 3 (inside the same Next.js app) |
| Database | PostgreSQL 17 |
| Styling | Tailwind CSS 4, fonts Archivo + Vazirmatn |
| Languages | next-intl (interface text) + Payload localization (content) |
| Forms | Server actions, Zod validation, honeypot + rate limiting, optional Cloudflare Turnstile |
| Email | SMTP (Mailpit locally) |
| Tests | Vitest (unit + integration), Playwright (end-to-end) |

---

## Preview for review on GitHub Pages (free, read-only)

A snapshot of the public pages in all three languages at
https://mohammadkamalkhan2004-projects.github.io/gharnata-kabul-website/ for clients to review.
Forms show a "preview" note and the admin is not included.

To refresh it after changes:

1. Use a database created with migrations and loaded with content, e.g. an empty database filled with
   `NODE_ENV=production pnpm seed` (a database used by `pnpm dev` asks a question and stalls).
2. `DATABASE_URL=<that database> pnpm preview:static` writes the snapshot to `preview-out/`.
3. Publish `preview-out/` as the `gh-pages` branch (replace its contents and push).

---

## Show it online for free (Vercel + Neon)

A live link you can send to anyone, with the admin panel working. Free tiers are enough for a demo.

1. Sign up at https://vercel.com with your GitHub account.
2. **Add New… → Project** → pick `gharnata-kabul-website` → **Import**. Before clicking Deploy, open **Environment Variables** and add:
   - `PAYLOAD_SECRET`: a long random text (e.g. 40 random letters and numbers)
   - `SEED_ADMIN_EMAIL`: the admin login email, e.g. `admin@gharnata.af`
   - `SEED_ADMIN_PASSWORD`: a strong password for the admin
   - `SITE_NOINDEX`: `true` (keeps Google away while it is a demo)
3. Click **Deploy**. The first build fails because there is no database yet. That is expected.
4. In the project: **Storage → Create Database → Neon (Postgres) → Continue**, choose the region **Frankfurt** (the site runs there), **Connect**. This adds `DATABASE_URL`.
5. **Storage → Create → Blob → Create**, then **Connect** it to the project. This adds `BLOB_READ_WRITE_TOKEN` (photos and CVs are stored there).
6. **Deployments** → the ⋯ menu on the latest deployment → **Redeploy**. The build creates the database tables and loads the company content (only into an empty database; later deploys never overwrite edits).
7. Open the address Vercel shows (e.g. `https://gharnata-kabul.vercel.app`), and `/admin` for the dashboard.

Limits of the free demo: emails are not sent (no mail server is set), but every form is still saved in the admin **Inbox**. Vercel accepts uploads up to about 4.5 MB, so test CVs should be smaller than that.

---

## Run it in GitHub Codespaces (nothing to install)

A Codespace is a computer in the cloud that opens in your browser. The project's `.devcontainer` folder sets everything up there automatically.

1. On the GitHub page of this repository, click the green **Code** button → **Codespaces** tab → **Create codespace on main**.
2. Wait while it builds. The **first time takes about 5–10 minutes**: it installs packages, starts the database and loads the content (you can watch it in the terminal at the bottom).
3. When the terminal shows **`✓ Ready`**, open the **PORTS** tab next to the terminal and click the **globe icon** on the row **Website (3000)**. The site opens in a new browser tab.
4. Add `/admin` to that address for the dashboard (login: `admin@gharnata.af` / `ChangeMe!2026`). The row **Email inbox (8025)** shows the emails the site sends.

Next time: GitHub → **Code** → **Codespaces** → click your existing codespace. The website starts by itself. A codespace stops after 30 minutes without use; your data is kept until you delete the codespace.

The site address is private to your GitHub account. To show it to someone else, right-click port 3000 in the PORTS tab → **Port Visibility** → **Public**.

---

## Run it on your computer (localhost)

### 1. Install the tools (once)

- **Node.js 22 LTS**: https://nodejs.org
- **pnpm**: after installing Node, run `corepack enable pnpm` in a terminal (on Windows, use PowerShell as Administrator)
- **Docker Desktop**: https://www.docker.com/products/docker-desktop, for PostgreSQL and the local mail inbox
- **Git**: https://git-scm.com

### 2. Get the code and install packages

```bash
git clone https://github.com/mohammadkamalkhan2004-projects/gharnata-kabul-website.git
cd gharnata-kabul-website
pnpm install
```

### 3. Settings file

Copy the example settings:

```bash
cp .env.example .env
```

On Windows PowerShell, use `copy .env.example .env` instead.

Open `.env` and change at least `PAYLOAD_SECRET` to a long random string, and `SEED_ADMIN_PASSWORD` to your own password.

### 4. Start the database and mail inbox

```bash
docker compose up -d
```

### 5. Fill the database with the company content

```bash
pnpm seed
```

This loads the services, projects, team, offices, news and page texts from the company profile in all three languages, and creates the admin user from `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`.

> ⚠️ Running `pnpm seed` again **replaces** projects, services, team, news, jobs and offices with the original content. It does not touch users or the inbox. Only run it again if you want to reset the content.

### 6. Start the website

```bash
pnpm dev
```

| What | Address |
|---|---|
| Website | http://localhost:3000 (redirects to `/en`) |
| Admin dashboard | http://localhost:3000/admin |
| Emails sent by the site | http://localhost:8025 (Mailpit) |

### Without Docker

Install PostgreSQL 17 yourself (https://www.postgresql.org/download/), create a database called `gharnata`, and set `DATABASE_URL` in `.env` to match your user and password. Emails will fail quietly without a mail server, but forms still save to the admin inbox.

---

## Using the admin dashboard

Sign in at `/admin` with the seeded admin account.

- **Switch content language:** use the locale selector at the top of any document (English / دری / پښتو). Fill in each language and save.
- **Add photos:** open a project, service, team member or news item and upload an image. Until a photo is uploaded, the site shows a branded geometric placeholder, so nothing looks broken.
- **Home page:** *Pages → Home page* sets the headline, an optional hero photo and the featured projects.
- **Contact details, notification emails, logo, company profile PDF, key figures:** *Settings → Site settings*.
  - Set **inquiry emails** and **application emails**: these addresses receive new submissions.
  - Upload the **company profile PDF**. Visitors can download it after entering their name, organisation and email.
  - Upload the **logo**. Until then a "GHARNATA" wordmark is used.
- **Sister offices' websites:** *Settings → Offices*, field *Website*.
- **Jobs:** *Careers → Jobs*. Tick **Open** to publish a position. The seeded "Structural Engineer" job is a closed sample.
- **Inbox:** *Inbox → Proposal requests / Applications / Profile downloads*. Set a status and add internal notes. CVs can only be opened by Admin and HR users.

**Roles:** *Admin* (everything), *Editor* (website content and media), *HR* (jobs and applications). Create users under *Settings → Users*.

## Changing the colours or fonts

All colours are defined in one place: `src/app/(frontend)/globals.css`, in the `@theme` block (`--color-brand`, `--color-paper`, …). Change the hex values and the whole site follows.

---

## Tests

```bash
pnpm test:unit     # fast checks (validation, formatting, translations, SEO)
pnpm test:int      # database checks (access rules, translations, seed); uses the database "<name>_test"
pnpm test:e2e      # browser tests; starts `pnpm dev` if no server is running
```

Integration tests need a database called `gharnata_test`. Create it once:

```bash
docker compose exec postgres createdb -U postgres gharnata_test
```

End-to-end tests need the browsers installed once with `pnpm exec playwright install chromium`, and a seeded database (`pnpm seed`).

---

## Going live later (server + domain)

The project is ready to deploy; only configuration changes are needed.

1. **Server:** any Linux VPS with Docker. `docker-compose.prod.yml` runs the website and PostgreSQL together.
2. **Settings:** create `.env.production` from `.env.example` and set:
   - `NEXT_PUBLIC_SITE_URL=https://your-domain`
   - a new long `PAYLOAD_SECRET`
   - real SMTP details (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM_ADDRESS`)
   - optional: `S3_*` for Cloudflare R2 or AWS S3 file storage, and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` for extra spam protection
3. **Start:** `docker compose -f docker-compose.prod.yml up -d --build`. On first start the database tables are created automatically from `src/migrations`.
4. **HTTPS:** put Caddy, Nginx or Traefik in front of port 3000 with a certificate for the domain. Have the proxy pass the visitor's address (`X-Real-IP` or `X-Forwarded-For`; Caddy does this by default) so the forms' spam limit counts each visitor separately.
5. **Content:** run the seed once inside the container, or move your local database with `pg_dump` / `pg_restore` and copy the `uploads/` folder.

**When you change the content model** (fields or collections in `src/collections`), create a migration before deploying:

```bash
pnpm payload migrate:create <name>
```

## Project structure

```
src/
  app/(frontend)/[locale]/   public pages (one folder per page)
  app/(payload)/             admin dashboard and API (generated by Payload)
  collections/, globals/     content model: what staff can edit
  components/                header, footer, forms, sections, geometric artwork
  i18n/                      language routing
  lib/                       data queries, forms (validation, actions), SEO, formatting
  seed/                      initial content in English, Dari and Pashto
  migrations/                database migrations for production
messages/                    interface text: en.json, fa.json (Dari), ps.json (Pashto)
tests/                       unit, integration and end-to-end tests
```
