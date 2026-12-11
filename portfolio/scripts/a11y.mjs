import { preview } from 'vite'
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
const s = await preview({ preview: { port: 4393, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch()
for (const [path, theme, w] of [['/', 'light', 1440], ['/', 'dark', 1440], ['/', 'light', 390], ['/', 'dark', 390], ['/resume/', 'light', 1100]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: 900 }, colorScheme: theme })).newPage()
  await p.goto('http://127.0.0.1:4393' + path, { waitUntil: 'networkidle' })
  await p.evaluate(axe)
  const r = await p.evaluate(() => axe.run({ runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] }))
  console.log(path, theme, w, 'violations:', r.violations.map((v) => `${v.id}(${v.nodes.length}) ${v.nodes[0].target}`))
}
await b.close(); s.httpServer.close()
