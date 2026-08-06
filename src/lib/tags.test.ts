import { describe, expect, it } from 'vitest'
import { aggregateTags } from './tags'
import type { Entry } from './entry'

const base: Entry = {
  slug: 'x', title: 'x', date: new Date(2026, 7, 1), category: 'tech',
  tags: [], draft: false, readingMinutes: 1,
}

describe('aggregateTags', () => {
  it('统计标签并按数量降序', () => {
    const entries: Entry[] = [
      { ...base, tags: ['LLM', '语音'] },
      { ...base, tags: ['LLM'] },
      { ...base, tags: ['随笔'] },
    ]
    expect(aggregateTags(entries)).toEqual([
      { tag: 'LLM', count: 2 },
      { tag: '语音', count: 1 },
      { tag: '随笔', count: 1 },
    ])
  })
})
