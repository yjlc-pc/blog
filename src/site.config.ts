export const siteConfig = {
  title: '野外工程日志',
  titleEn: 'FIELD LOG',
  author: 'yjlc',
  description: '技术折腾与日常随笔，记在一本翻旧了的工程日志里。',
  url: 'https://fieldlog.pages.dev',
  locale: 'zh-CN',
  giscus: {
    repo: '',
    repoId: '',
    category: '',
    categoryId: '',
    mapping: 'pathname',
  },
} as const

export type SiteConfig = typeof siteConfig