// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import keystatic from '@keystatic/astro'

export default defineConfig({
  site: 'https://fieldlog.pages.dev',
  output: 'static',
  integrations: [sitemap(), keystatic()],
})