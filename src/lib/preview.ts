/**
 * Static preview build (GitHub Pages): a read-only snapshot of the public pages for review.
 * Both values are inlined at build time; normal builds leave them unset.
 */
export const isStaticPreview = process.env.NEXT_PUBLIC_STATIC_PREVIEW === 'true'

/** Sub-path the site is served from, e.g. "/gharnata-kabul-website" on GitHub Pages; "" otherwise. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
