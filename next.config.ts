import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  ...(process.env.NODE_ENV === 'production'
    ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' }]
    : []),
]

// GitHub Codespaces opens the site at <codespace>-3000.app.github.dev while the server sees localhost.
const inCodespace = process.env.CODESPACES === 'true'
const codespaceOrigins = ['*.app.github.dev']

const nextConfig: NextConfig = {
  // Self-hosting (Docker) uses the standalone server; Vercel builds its own output.
  ...(process.env.VERCEL ? {} : { output: 'standalone' as const }),
  ...(inCodespace ? { allowedDevOrigins: codespaceOrigins } : {}),
  // Set only for the static GitHub Pages preview, which lives under /<repository-name>.
  ...(process.env.NEXT_PUBLIC_BASE_PATH ? { basePath: process.env.NEXT_PUBLIC_BASE_PATH } : {}),
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
  experimental: {
    // Job applications include a CV of up to 5 MB.
    serverActions: {
      bodySizeLimit: '6mb',
      // Trusted only inside a Codespace, never in production.
      ...(inCodespace ? { allowedOrigins: codespaceOrigins } : {}),
    },
  },
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

export default withPayload(withNextIntl(nextConfig), { devBundleServerPackages: false })
