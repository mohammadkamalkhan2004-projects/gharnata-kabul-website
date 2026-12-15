import { z } from 'zod'

const required = (max: number) =>
  z
    .string({ error: 'errors.required' })
    .trim()
    .min(1, { error: 'errors.required' })
    .max(max, { error: 'errors.tooLong' })

const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { error: 'errors.tooLong' })
    .optional()
    .transform((v) => v || undefined)

const email = z
  .string({ error: 'errors.required' })
  .trim()
  .min(1, { error: 'errors.required' })
  .max(254, { error: 'errors.tooLong' })
  .pipe(z.email({ error: 'errors.email' }))

export const organisationTypes = ['ministry', 'ngo', 'developer', 'other'] as const

export const inquirySchema = z.object({
  name: required(120),
  organisation: required(160),
  organisationType: z
    .enum(organisationTypes, { error: 'errors.required' })
    .optional()
    .or(z.literal('').transform(() => undefined)),
  email,
  phone: optional(40),
  sector: optional(120),
  message: required(5000),
})

export const applicationSchema = z.object({
  name: required(120),
  email,
  phone: optional(40),
  coverNote: optional(3000),
  jobId: z.coerce.number().int().positive().optional().or(z.literal('').transform(() => undefined)),
})

export const profileSchema = z.object({
  name: required(120),
  organisation: required(160),
  email,
})

export type FieldErrors = Record<string, string>
export type ParseResult<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors }

/** Validates FormData against a schema; error values are message keys such as `errors.email`. */
export function parseForm<S extends z.ZodType>(schema: S, formData: FormData): ParseResult<z.output<S>> {
  const raw: Record<string, string> = {}
  for (const [key, value] of formData.entries()) {
    if (typeof value === 'string') raw[key] = value
  }
  const result = schema.safeParse(raw)
  if (result.success) return { ok: true, data: result.data }
  const errors: FieldErrors = {}
  for (const issue of result.error.issues) {
    const field = String(issue.path[0] ?? '_form')
    if (!errors[field]) errors[field] = issue.message.startsWith('errors.') ? issue.message : 'errors.required'
  }
  return { ok: false, errors }
}
