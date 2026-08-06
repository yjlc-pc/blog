import { collection, config, fields } from '@keystatic/core'

const repo = process.env.KEYSTATIC_GITHUB_REPO ?? ''
const repoConfig = repo ? (repo as `${string}/${string}`) : undefined

export default config({
  storage: process.env.KEYSTATIC_MODE === 'github' && repoConfig
    ? { kind: 'github', repo: repoConfig }
    : { kind: 'local' },
  collections: {
    posts: collection({
      label: '文章',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'body' },
      columns: ['title', 'date', 'category'],
      entryLayout: 'content',
      schema: {
        title: fields.text({ label: '标题', validation: { isRequired: true } }),
        date: fields.date({ label: '日期', validation: { isRequired: true } }),
        category: fields.select({
          label: '分类',
          options: [
            { label: '技术', value: 'tech' },
            { label: '生活', value: 'life' },
          ],
          defaultValue: 'tech',
        }),
        tags: fields.array(fields.text({ label: '标签' }), { label: '标签', itemLabel: (props) => props.value ?? '标签' }),
        description: fields.text({ label: '摘要', multiline: true }),
        draft: fields.checkbox({ label: '草稿（不发布）', defaultValue: false }),
        body: fields.document({ label: '正文' }),
      },
    }),
  },
})
