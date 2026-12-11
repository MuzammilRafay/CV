// Renders /resume/ with Chromium (print media, A4) into Muhammad_Muzammil_CV.pdf.
// Requires a prior `npm run build`. Output goes to dist/ (deployed) and public/ (local dev).
import { preview } from 'vite'
import { chromium } from 'playwright'
import { copyFileSync, readFileSync } from 'node:fs'

const base = process.env.BASE ?? '/'
const server = await preview({ preview: { port: 4399, strictPort: true, host: '127.0.0.1' } })
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(`http://127.0.0.1:4399${base}resume/`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.emulateMedia({ media: 'print' })
  const out = 'dist/Muhammad_Muzammil_CV.pdf'
  await page.pdf({
    path: out, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false,
    tagged: true, outline: false,
  })
  copyFileSync(out, 'public/Muhammad_Muzammil_CV.pdf')
  const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length
  console.log(`PDF written (${pages} page(s))`)
  if (pages > 2) { console.error('Resume exceeds two A4 pages'); process.exitCode = 1 }
} finally {
  await browser.close()
  server.httpServer.close()
}
