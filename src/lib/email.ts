import 'server-only'
import type { Payload } from 'payload'

function recipients(list: string | null | undefined): string[] {
  return (list ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

/** Sends an email without ever failing the visitor's submission; problems are logged. */
export async function sendSafely(
  payload: Payload,
  message: { to: string | string[]; subject: string; text: string; replyTo?: string },
): Promise<void> {
  const to = Array.isArray(message.to) ? message.to : recipients(message.to)
  if (!to.length) return
  try {
    await payload.sendEmail({ ...message, to: to.join(', ') })
  } catch (err) {
    payload.logger.error({ err, msg: `Email "${message.subject}" could not be sent` })
  }
}

export function formatFields(fields: Record<string, unknown>): string {
  return Object.entries(fields)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join('\n')
}

export { recipients }
