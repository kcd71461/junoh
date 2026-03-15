import { describe, it, expect } from 'vitest'
import { wedding } from './wedding'

describe('wedding data', () => {
  it('has correct date', () => {
    expect(wedding.date).toBe('2026-05-23T14:20:00+09:00')
  })
  it('has groom and bride info', () => {
    expect(wedding.groom.name).toBe('박준오')
    expect(wedding.bride.name).toBe('김희래')
  })
  it('has all 6 bank accounts', () => {
    const total = wedding.groom.accounts.length + wedding.groom.parents.length + wedding.bride.accounts.length + wedding.bride.parents.length
    expect(total).toBe(6)
  })
})
