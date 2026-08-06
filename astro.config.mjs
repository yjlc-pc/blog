// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
// keystatic() (Task 1) injects prerender:false routes that need an SSR adapter;
// with output:'static' and no adapter, `astro build` fails with NoAdapterInstalled.
// Disabled for static builds until Task 10 settles the adapter story.
// import keystatic from '@keystatic/astro'

export default defineConfig({
  site: 'https://fieldlog.pages.dev',
  output: 'static',
  integrations: [sitemap()],
})