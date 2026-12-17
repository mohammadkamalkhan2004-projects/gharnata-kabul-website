# About the owner

I am a full-stack developer who builds complete, working software for real clients in Afghanistan, from design spec to tested, deployable product. I have successfully delivered:

1. **Gharnata Kabul website** (Dec 2026): a trilingual (English, Dari, Pashto with right-to-left) company website with an admin dashboard for Gharnata Construction and Engineering Consulting, the Kabul office of Gharnata Consultant Engineers. Stack: Next.js 16, React 19, TypeScript, Payload CMS 3, PostgreSQL 17, Tailwind CSS 4, next-intl, Zod, Vitest, Playwright, Docker, GitHub Codespaces.
2. **Wazir Store** (Nov 2026): an offline grocery store management system (sales, receipts, batches with expiry dates, inventory, purchases, expenses, reports, user roles, backups) built twice with shared business logic: a Windows desktop app (Electron, React, TypeScript, SQLite) and a multi-user web app (Node.js, Express, React, SQLite).

How I like to work: write a design spec first, then a plan, then build in small tested commits. Real business rules, no fake buttons or placeholder logic. Security checked on the server. Clear, simple docs for non-technical clients (step-by-step setup, Windows-friendly). Software my clients can run themselves.
The full background is in the portfolio repository: `mohammadkamalkhan2004-projects/Mohammad-Kamal-Noori-Portfolio`, file `docs/about-me-for-claude.md`.

# This repository

The Gharnata Kabul office website: Next.js 16 + Payload CMS 3 + PostgreSQL 17, in English, Dari and Pashto (RTL). See `README.md` for setup and `docs/superpowers/` for the design spec and plan.
- Package manager: pnpm. Tests: `pnpm test:unit`, `pnpm test:int` (needs database `gharnata_test`), `pnpm test:e2e`.
- Every visible text must work in all three languages; check Dari and Pashto pages for right-to-left layout.
- Content changes belong in the admin dashboard or `src/seed/`; colours live in the `@theme` block of `src/app/(frontend)/globals.css`.
