// QA: screenshots at 1440/1920/820/390, light+dark, plus resume. Run after build: node scripts/shots.mjs
import { preview } from 'vite'
import { chromium } from 'playwright'
const base = process.env.BASE ?? '/'
const out = process.env.OUT ?? 'screenshots'
const server = await preview({ preview: { port: 4398, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const sizes = { '1440': [1440, 900], '1920': [1920, 1080], '820': [820, 1100], '390': [390, 844] }
const anchors = ['top', 'about', 'expertise', 'experience', 'manufacturing-erp', 'ai-knowledge-assistant', 'ai', 'practice', 'contact']
for (const [n, [w, h]] of Object.entries(sizes)) for (const theme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme })
  const p = await ctx.newPage()
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)))
  await p.goto(`http://127.0.0.1:4398${base}`, { waitUntil: 'networkidle' })
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
  if (n === '1440' || n === '390') for (const a of anchors) {
    await p.evaluate((id) => document.getElementById(id)?.scrollIntoView(), a); await p.waitForTimeout(120)
    await p.screenshot({ path: `${out}/${n}-${theme}-${a}.png` })
  }
  await p.evaluate(() => scrollTo(0, 0)); await p.screenshot({ path: `${out}/${n}-${theme}-hero.png` })
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)
  console.log(n, theme, 'h-overflow:', overflow, 'errors:', errs.length)
  await ctx.close()
}
const p = await (await b.newContext({ viewport: { width: 1100, height: 1300 } })).newPage()
await p.goto(`http://127.0.0.1:4398${base}resume/`, { waitUntil: 'networkidle' })
await p.screenshot({ path: `${out}/resume-screen.png`, fullPage: true })
await b.close(); server.httpServer.close()
