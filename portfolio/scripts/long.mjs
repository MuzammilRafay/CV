// Captures a tall slice of a section for review: node scripts/long.mjs <width> <theme> <selector> <out> [height]
import { preview } from 'vite'
import { chromium } from 'playwright'
const [w, theme, sel, out, h = '1500', off = '0'] = process.argv.slice(2)
const s = await preview({ preview: { port: 4394, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, colorScheme: theme })).newPage()
await p.goto('http://127.0.0.1:4394/', { waitUntil: 'networkidle' })
await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
await p.evaluate((q) => document.querySelector(q).scrollIntoView(), sel)
await p.evaluate((o) => scrollBy(0, o), +off); await p.waitForTimeout(150); await p.screenshot({ path: out })
await b.close(); s.httpServer.close()
