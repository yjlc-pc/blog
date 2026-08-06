import rss from '@astrojs/rss'
import { getEntries } from '../lib/entry'
import { siteConfig } from '../site.config'

export async function GET() {
  const entries = await getEntries()
  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: siteConfig.url,
    items: entries.map((e) => ({
      title: e.title,
      description: e.description,
      pubDate: e.date,
      link: `/posts/${e.slug}`,
    })),
    customData: `<language>zh-CN</language>`,
  })
}
