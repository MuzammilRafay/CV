// QA: screenshots at desktop/tablet/mobile, light/dark, plus resume. Run after build: node scripts/shots.mjs
import { preview } from 'vite'
import { chromium } from 'playwright'
const base = process.env.BASE ?? '/'
const server = await preview({ preview: { port: 4398, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const sizes = { desktop: [1440, 900], tablet: [820, 1100], mobile: [390, 844] }
for (const [n, [w, h]] of Object.entries(sizes)) for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme })
  const p = await ctx.newPage()
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)))
  await p.goto(`http://127.0.0.1:4398${base}`, { waitUntil: 'networkidle' })
  await p.screenshot({ path: `screenshots/home-${n}-${theme}.png`, fullPage: true })
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  console.log(n, theme, 'h-overflow:', overflow, 'errors:', errs.length)
  await ctx.close()
}
const p = await (await b.newContext({ viewport: { width: 1100, height: 1300 } })).newPage()
await p.goto(`http://127.0.0.1:4398${base}resume/`, { waitUntil: 'networkidle' })
await p.screenshot({ path: 'screenshots/resume-screen.png', fullPage: true })
await b.close(); server.httpServer.close()
