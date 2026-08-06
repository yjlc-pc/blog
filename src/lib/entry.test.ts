import { describe, expect, it } from 'vitest'
import { formatDate, formatDateLong, formatEntryNumber, readingTimeMinutes } from './entry'

describe('formatEntryNumber', () => {
  it('按三位补零编号，首位不用 0', () => {
    expect(formatEntryNumber(0, 42)).toBe('042')
    expect(formatEntryNumber(1, 42)).toBe('041')
    expect(formatEntryNumber(1, 121)).toBe('120')
  })
})

describe('formatDate', () => {
  it('输出 08.06.26 格式', () => {
    expect(formatDate(new Date(2026, 7, 6))).toBe('08.06.26')
  })
})

describe('formatDateLong', () => {
  it('输出中文长日期', () => {
    expect(formatDateLong(new Date(2026, 7, 6))).toBe('2026 年 8 月 6 日')
  })
})

describe('readingTimeMinutes', () => {
  it('按 400 字/分钟估算', () => {
    const md = 'word '.repeat(800)
    expect(readingTimeMinutes(md)).toBe(2)
  })
  it('少于 30 秒按 1 分钟算', () => {
    expect(readingTimeMinutes('短')).toBe(1)
  })
})
