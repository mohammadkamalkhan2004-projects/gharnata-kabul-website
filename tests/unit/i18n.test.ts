import { describe, expect, it } from 'vitest'
import en from '../../messages/en.json'
import fa from '../../messages/fa.json'
import ps from '../../messages/ps.json'
import { isRtl, routing } from '@/i18n/routing'

function keys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    v && typeof v === 'object' ? keys(v as Record<string, unknown>, `${prefix}${k}.`) : [`${prefix}${k}`],
  )
}

describe('locale routing', () => {
  it('has English as default and supports Dari and Pashto', () => {
    expect(routing.defaultLocale).toBe('en')
    expect(routing.locales).toEqual(['en', 'fa', 'ps'])
  })

  it('marks Dari and Pashto as right-to-left', () => {
    expect(isRtl('fa')).toBe(true)
    expect(isRtl('ps')).toBe(true)
    expect(isRtl('en')).toBe(false)
  })
})

describe('UI translations', () => {
  const enKeys = keys(en).sort()

  it.each([
    ['fa', fa],
    ['ps', ps],
  ])('%s has every English key', (_name, messages) => {
    expect(keys(messages).sort()).toEqual(enKeys)
  })

  it('has no empty strings', () => {
    for (const m of [en, fa, ps]) {
      for (const k of keys(m)) {
        const v = k.split('.').reduce<unknown>((o, p) => (o as Record<string, unknown>)[p], m)
        expect(String(v).trim(), k).not.toBe('')
      }
    }
  })
})
