// Writes sitemap.xml, robots.txt and (optionally) CNAME into dist/.
import { writeFileSync } from 'node:fs'
const base = process.env.BASE ?? '/'
const site = (process.env.SITE_URL ?? 'https://example.github.io').replace(/\/$/, '')
const today = new Date().toISOString().slice(0, 10)
const urls = [`${site}${base}`, `${site}${base}resume/`]
writeFileSync('dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap.xml\n`)
if (process.env.CUSTOM_DOMAIN) writeFileSync('dist/CNAME', process.env.CUSTOM_DOMAIN.trim() + '\n')
console.log('postbuild: sitemap.xml, robots.txt written for', site + base)
