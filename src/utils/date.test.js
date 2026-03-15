import { describe, it, expect, vi } from 'vitest'
import { getDday, formatCountdown } from './date'

describe('getDday', () => {
  it('returns positive days before wedding', () => {
    vi.setSystemTime(new Date('2026-05-20T00:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(3)
    vi.useRealTimers()
  })
  it('returns 0 on wedding day', () => {
    vi.setSystemTime(new Date('2026-05-23T10:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(0)
    vi.useRealTimers()
  })
  it('returns negative days after wedding', () => {
    vi.setSystemTime(new Date('2026-05-25T00:00:00+09:00'))
    expect(getDday('2026-05-23T14:20:00+09:00')).toBe(-2)
    vi.useRealTimers()
  })
})

describe('formatCountdown', () => {
  it('formats before wedding', () => expect(formatCountdown(3)).toBe('D-3'))
  it('formats wedding day', () => expect(formatCountdown(0)).toBe('D-Day'))
  it('formats after wedding', () => expect(formatCountdown(-10)).toBe('결혼한 지 10일'))
})
