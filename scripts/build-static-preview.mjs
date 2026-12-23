#!/usr/bin/env node
/**
 * Builds a read-only snapshot of the public website for review on GitHub Pages.
 *
 *   pnpm preview:static            → writes ./preview-out
 *
 * Needs the database from .env with content loaded (pnpm seed). The snapshot has every page
 * in the sitemap in English, Dari and Pashto; forms show a "preview" note and the admin is not
 * included. Publish the folder to the gh-pages branch (see README).
 */
import { spawn } from 'node:child_process'
import { cp, mkdir, rm, writeFile, readdir } from 'node:fs/promises'
import path from 'node:path'

const REPO = process.env.PREVIEW_REPO_NAME || 'gharnata-kabul-website'
const OWNER = process.env.PREVIEW_OWNER || 'mohammadkamalkhan2004-projects'
const BASE = `/${REPO}`
const PUBLIC_URL = `https://${OWNER}.github.io${BASE}`
const PORT = Number(process.env.PREVIEW_PORT || 3200)
const LOCAL = `http://localhost:${PORT}`
const OUT = path.resolve('preview-out')

const env = {
  ...process.env,
  NEXT_PUBLIC_STATIC_PREVIEW: 'true',
  NEXT_PUBLIC_BASE_PATH: BASE,
  NEXT_PUBLIC_SITE_URL: PUBLIC_URL,
  SITE_NOINDEX: 'true',
  PORT: String(PORT),
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { env, stdio: 'inherit' })
    p.on('exit', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} ${args.join(' ')} exited with ${code}`))))
  })
}

async function waitForServer() {
  for (let i = 0; i < 120; i++) {
    try {
      const res = await fetch(`${LOCAL}${BASE}/en`)
      if (res.ok) return
    } catch {}
    await new Promise((r) => setTimeout(r, 1000))
  }
  throw new Error('The preview server did not start')
}

async function save(relPath, body) {
  const file = path.join(OUT, relPath)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, body)
}

async function main() {
  console.log('==> Building the site in preview mode')
  await run('pnpm', ['build'])

  console.log('==> Starting it')
  const server = spawn('pnpm', ['exec', 'next', 'start', '-p', String(PORT)], { env, stdio: 'ignore' })
  try {
    await waitForServer()
    await rm(OUT, { recursive: true, force: true })

    const sitemap = await (await fetch(`${LOCAL}${BASE}/sitemap.xml`)).text()
    const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(PUBLIC_URL, '') || '/')
    console.log(`==> Saving ${pages.length} pages`)
    for (const page of pages) {
      const res = await fetch(`${LOCAL}${BASE}${page}`)
      if (!res.ok) throw new Error(`${page} returned ${res.status}`)
      await save(path.join(page, 'index.html'), await res.text())
    }

    // Unknown addresses get the site's own "page not found" page.
    const missing = await fetch(`${LOCAL}${BASE}/en/__missing__`)
    await save('404.html', await missing.text())
    await save('robots.txt', await (await fetch(`${LOCAL}${BASE}/robots.txt`)).text())
    // The bare address opens the English home page.
    await save(
      'index.html',
      `<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Gharnata Kabul</title>` +
        `<meta http-equiv="refresh" content="0; url=${BASE}/en/"><a href="${BASE}/en/">Open the website</a>`,
    )
  } finally {
    server.kill()
  }

  console.log('==> Copying scripts, styles, fonts and icons')
  await cp('.next/static', path.join(OUT, '_next/static'), { recursive: true })
  for (const f of await readdir('public')) await cp(path.join('public', f), path.join(OUT, f), { recursive: true })
  // GitHub Pages would otherwise hide the _next folder.
  await writeFile(path.join(OUT, '.nojekyll'), '')

  console.log(`==> Done: ${OUT}`)
  console.log(`    Will be served at ${PUBLIC_URL}/`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
