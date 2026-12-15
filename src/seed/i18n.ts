export type SeedLocale = 'en' | 'fa' | 'ps'
export type T3<T = string> = { en: T; fa: T; ps: T }

export const t3 = (en: string, fa: string, ps: string): T3 => ({ en, fa, ps })

function isT3(value: unknown): value is T3<unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false
  const keys = Object.keys(value).sort()
  return keys.length === 3 && keys[0] === 'en' && keys[1] === 'fa' && keys[2] === 'ps'
}

/** Deeply replaces every {en, fa, ps} object with the value for one locale. */
export function pick<T>(value: T, locale: SeedLocale): unknown {
  if (isT3(value)) return value[locale]
  if (Array.isArray(value)) return value.map((v) => pick(v, locale))
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, pick(v, locale)]))
  }
  return value
}

type LexicalText = { type: 'text'; text: string; format: number; style: string; mode: 'normal'; detail: number; version: 1 }

function paragraph(text: string, rtl: boolean) {
  const child: LexicalText = { type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }
  return {
    type: 'paragraph',
    format: '',
    indent: 0,
    version: 1,
    direction: rtl ? 'rtl' : 'ltr',
    textFormat: 0,
    textStyle: '',
    children: [child],
  }
}

export function lexical(paragraphs: string[], rtl = false) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: rtl ? 'rtl' : 'ltr',
      children: paragraphs.map((p) => paragraph(p, rtl)),
    },
  }
}

/** Rich text in three languages, each given as a list of paragraphs. */
export const rt = (en: string[], fa: string[], ps: string[]): T3<ReturnType<typeof lexical>> => ({
  en: lexical(en),
  fa: lexical(fa, true),
  ps: lexical(ps, true),
})
