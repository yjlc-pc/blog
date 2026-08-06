export interface Entry {
  slug: string
  title: string
  date: Date
  category: 'tech' | 'life'
  tags: string[]
  description?: string
  draft: boolean
  readingMinutes: number
}

export function formatEntryNumber(index: number, total: number): string {
  const n = total - index
  return n.toString().padStart(3, '0')
}

export function formatDate(d: Date): string {
  const p = (x: number) => x.toString().padStart(2, '0')
  return `${p(d.getMonth() + 1)}.${p(d.getDate())}.${d.getFullYear().toString().slice(-2)}`
}

export function formatDateLong(d: Date): string {
  return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`
}

const CJK_PER_MINUTE = 400
export function readingTimeMinutes(markdown: string): number {
  const plain = markdown.replace(/```[\s\S]*?```/g, '').replace(/[#>*`\-_[\]()!]/g, ' ')
  const cjk = plain.match(/[\u4e00-\u9fff]/g)?.length ?? 0
  const latin = plain.replace(/[\u4e00-\u9fff\s]/g, '').length
  const words = Math.ceil(latin / 5) + cjk
  return Math.max(1, Math.round(words / CJK_PER_MINUTE))
}
