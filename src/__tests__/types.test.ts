import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { getProductStatus, getDaysRemaining } from '../types'

describe('getProductStatus', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-06'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns expired when expiry date is in the past', () => {
    expect(getProductStatus('2026-06-05')).toBe('expired')
    expect(getProductStatus('2025-01-01')).toBe('expired')
  })

  it('returns today when expiry date is today', () => {
    expect(getProductStatus('2026-06-06')).toBe('today')
  })

  it('returns soon when expiry is within 1-7 days', () => {
    expect(getProductStatus('2026-06-07')).toBe('soon')
    expect(getProductStatus('2026-06-13')).toBe('soon')
  })

  it('returns upcoming when expiry is within 8-30 days', () => {
    expect(getProductStatus('2026-06-14')).toBe('upcoming')
    expect(getProductStatus('2026-07-06')).toBe('upcoming')
  })

  it('returns normal when expiry is more than 30 days away', () => {
    expect(getProductStatus('2026-07-07')).toBe('normal')
    expect(getProductStatus('2027-01-01')).toBe('normal')
  })
})

describe('getDaysRemaining', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-06-06'))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('returns positive number for future dates', () => {
    expect(getDaysRemaining('2026-06-07')).toBe(1)
    expect(getDaysRemaining('2026-07-06')).toBe(30)
  })

  it('returns 0 for today', () => {
    expect(getDaysRemaining('2026-06-06')).toBe(0)
  })

  it('returns negative number for past dates', () => {
    expect(getDaysRemaining('2026-06-05')).toBe(-1)
    expect(getDaysRemaining('2026-05-06')).toBe(-31)
  })
})
