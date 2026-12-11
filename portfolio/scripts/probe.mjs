import { preview } from 'vite'
import { chromium } from 'playwright'
const s = await preview({ preview: { port: 4397, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage()
await p.goto('http://127.0.0.1:4397/', { waitUntil: 'networkidle' })
console.log(await p.evaluate(() => [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 8).map(e => e.tagName + '.' + e.className.toString().slice(0, 50) + ' ' + Math.round(e.getBoundingClientRect().right))))
await b.close(); s.httpServer.close()
