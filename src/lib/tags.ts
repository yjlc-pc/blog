import type { Entry } from './entry'

export interface TagCount { tag: string; count: number }

export function aggregateTags(entries: Entry[]): TagCount[] {
  const map = new Map<string, number>()
  for (const e of entries) for (const t of e.tags) map.set(t, (map.get(t) ?? 0) + 1)
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || (a.tag < b.tag ? -1 : a.tag > b.tag ? 1 : 0))
}
