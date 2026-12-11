import { preview } from 'vite'
import { chromium } from 'playwright'
const s = await preview({ preview: { port: 4396, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const shoot = async (w, h, theme, name, sel, y) => {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, colorScheme: theme })).newPage()
  await p.goto('http://127.0.0.1:4396/', { waitUntil: 'networkidle' })
  if (sel) await p.locator(sel).scrollIntoViewIfNeeded(), await p.evaluate((s) => document.querySelector(s).scrollIntoView(), sel)
  await p.screenshot({ path: `screenshots/${name}.png` })
}
await shoot(1440, 900, 'light', 'c-hero-light')
await shoot(1440, 900, 'dark', 'c-hero-dark')
await shoot(1440, 1000, 'light', 'c-exp', '#experience')
await shoot(1440, 1100, 'light', 'c-erp', '#manufacturing-erp')
await shoot(1440, 1100, 'dark', 'c-ai-dark', '#ai-knowledge-assistant')
await shoot(390, 844, 'light', 'c-mobile-hero')
await shoot(390, 844, 'dark', 'c-mobile-erp', '#manufacturing-erp')
await b.close(); s.httpServer.close()
