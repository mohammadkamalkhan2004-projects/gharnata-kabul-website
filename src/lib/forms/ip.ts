/**
 * The visitor's address, for rate limiting. Only values written by our own reverse proxy count:
 * x-real-ip, or the last x-forwarded-for entry (earlier entries are whatever the visitor sent).
 */
export function clientIpFrom(h: Headers): string {
  const real = h.get('x-real-ip')?.trim()
  if (real) return real
  const last = h.get('x-forwarded-for')?.split(',').pop()?.trim()
  return last || 'local'
}
