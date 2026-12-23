import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { en } from '@payloadcms/translations/languages/en'
import { fa } from '@payloadcms/translations/languages/fa'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Applications } from './collections/Applications'
import { CVs } from './collections/CVs'
import { Inquiries } from './collections/Inquiries'
import { Jobs } from './collections/Jobs'
import { Media } from './collections/Media'
import { News } from './collections/News'
import { Offices } from './collections/Offices'
import { ProfileDownloads } from './collections/ProfileDownloads'
import { Projects } from './collections/Projects'
import { Sectors } from './collections/Sectors'
import { Services } from './collections/Services'
import { TeamMembers } from './collections/TeamMembers'
import { Users } from './collections/Users'
import { AboutPage } from './globals/AboutPage'
import { HomePage } from './globals/HomePage'
import { PrivacyPage } from './globals/PrivacyPage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const useS3 = Boolean(process.env.S3_BUCKET)
// On Vercel the disk is temporary, so uploads go to Vercel Blob when its store is connected.
const useVercelBlob = !useS3 && Boolean(process.env.BLOB_READ_WRITE_TOKEN)

// Same rule as siteUrl() in src/lib/seo.ts: explicit URL, else the Vercel production address, else localhost.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
const serverURL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')).replace(/\/$/, '')

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Gharnata Admin' },
    // Keep the Vercel Blob upload handler in the generated import map even when this machine
    // runs without Blob (dev regenerates the map); a Vercel deployment needs it.
    dependencies: {
      vercelBlobClientUploadHandler: {
        path: '@payloadcms/storage-vercel-blob/client#VercelBlobClientUploadHandler',
        type: 'component',
      },
    },
  },
  i18n: { supportedLanguages: { en, fa }, fallbackLanguage: 'en' },
  localization: {
    locales: [
      { code: 'en', label: 'English' },
      { code: 'fa', label: 'دری (Dari)', rtl: true },
      { code: 'ps', label: 'پښتو (Pashto)', rtl: true },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  collections: [
    Projects,
    Services,
    Sectors,
    TeamMembers,
    News,
    Media,
    Jobs,
    Inquiries,
    Applications,
    ProfileDownloads,
    CVs,
    Offices,
    Users,
  ],
  globals: [HomePage, AboutPage, PrivacyPage, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Production databases are created and upgraded from these migrations on start-up.
    prodMigrations: migrations,
  }),
  email: nodemailerAdapter({
    defaultFromAddress: process.env.MAIL_FROM_ADDRESS || 'no-reply@gharnata.af',
    defaultFromName: process.env.MAIL_FROM_NAME || 'Gharnata Kabul',
    skipVerify: true,
    transportOptions: {
      host: process.env.SMTP_HOST || '127.0.0.1',
      port: Number(process.env.SMTP_PORT || 1025),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    },
  }),
  sharp,
  plugins: useS3
    ? [
        s3Storage({
          collections: { media: true, cvs: { signedDownloads: true } },
          bucket: process.env.S3_BUCKET || '',
          config: {
            region: process.env.S3_REGION || 'auto',
            endpoint: process.env.S3_ENDPOINT || undefined,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
            },
          },
        }),
      ]
    : useVercelBlob
      ? [
          vercelBlobStorage({
            collections: { media: true, cvs: true },
            token: process.env.BLOB_READ_WRITE_TOKEN,
            // Random file names so stored CVs cannot be guessed; they are still served through Payload's access rules.
            addRandomSuffix: true,
          }),
        ]
      : [],
})
