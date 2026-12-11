import { preview } from 'vite'
import { chromium } from 'playwright'
const w = Number(process.argv[2] ?? 820)
const s = await preview({ preview: { port: 4397, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: w, height: 1100 } })).newPage()
await p.goto('http://127.0.0.1:4397/', { waitUntil: 'networkidle' })
console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 6).map((e) => {
  let n = e; const path = []
  for (let i = 0; i < 5 && n; i++, n = n.parentElement) path.push(n.tagName + '#' + n.id + '.' + String(n.className).slice(0, 40))
  return Math.round(e.getBoundingClientRect().right) + ' ' + path.join(' < ')
})))
await b.close(); s.httpServer.close()
