import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'

// SITE_URL: public origin, e.g. https://username.github.io or https://example.com (no trailing slash)
// BASE: URL path prefix. "/repo-name/" for project pages, "/" for custom domain or user pages.
const base = process.env.BASE ?? '/'
const siteUrl = (process.env.SITE_URL ?? 'https://example.github.io').replace(/\/$/, '')

const htmlVars = (): Plugin => ({
  name: 'html-vars',
  transformIndexHtml: (html) =>
    html.replaceAll('%SITE_URL%', siteUrl).replaceAll('%SITE_BASE%', base),
})

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), htmlVars()],
  build: {
    rollupOptions: {
      input: { main: resolve(import.meta.dirname, 'index.html'), resume: resolve(import.meta.dirname, 'resume/index.html') },
    },
  },
})
