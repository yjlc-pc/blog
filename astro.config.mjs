// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import keystatic from '@keystatic/astro'
import cloudflare from '@astrojs/cloudflare'
import react from '@astrojs/react'

export default defineConfig({
  site: 'https://fieldlog.pages.dev',
  output: 'static',
  adapter: cloudflare(),
  integrations: [sitemap(), react(), keystatic()],
})
