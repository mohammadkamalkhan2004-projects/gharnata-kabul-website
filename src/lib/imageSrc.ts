const MEDIA_PATH = '/api/media/file/'

/**
 * Payload gives uploaded files a full address (serverURL + path). next/image only accepts
 * this site's own files as paths, so a full address of one of our uploads becomes its path.
 * Files kept elsewhere (cloud storage) are left as they are.
 */
export function imageSrc(url: string): string {
  if (!/^https?:\/\//.test(url)) return url
  const parsed = new URL(url)
  return parsed.pathname.startsWith(MEDIA_PATH) ? `${parsed.pathname}${parsed.search}` : url
}
