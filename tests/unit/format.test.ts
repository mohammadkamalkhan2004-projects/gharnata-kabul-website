import { describe, expect, it } from 'vitest'
import { formatNumber, initials } from '@/lib/format'

describe('formatNumber', () => {
  it('uses Latin digits in English', () => {
    expect(formatNumber(2011, 'en')).toBe('2011')
  })
  it('uses Eastern Arabic-Indic digits in Dari and Pashto', () => {
    expect(formatNumber(2011, 'fa')).toBe('۲۰۱۱')
    expect(formatNumber(2023, 'ps')).toBe('۲۰۲۳')
  })
})

describe('initials', () => {
  it('skips the Engineer title', () => {
    expect(initials('انجنیر وحیدالله حلیمی')).toBe('وح')
    expect(initials('Wahidullah Halimi')).toBe('WH')
  })
})
