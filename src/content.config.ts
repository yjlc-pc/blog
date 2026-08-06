import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      category: z.enum(['tech', 'life']),
      tags: z.array(z.string()).default([]),
      description: z.string().optional(),
      draft: z.boolean().default(false),
      cover: image().optional(),
    }),
})

export const collections = { posts }
