import { preview } from 'vite'
import { chromium } from 'playwright'
const s = await preview({ preview: { port: 4395, strictPort: true, host: '127.0.0.1' } })
const b = await chromium.launch(); const p = await b.newPage()
const bad = []; p.on('response', (r) => r.status() >= 400 && bad.push(r.status() + ' ' + r.url()))
for (const u of ['/portfolio-test/', '/portfolio-test/resume/', '/portfolio-test/Muhammad_Muzammil_CV.pdf', '/portfolio-test/sitemap.xml', '/portfolio-test/robots.txt', '/portfolio-test/og.png', '/portfolio-test/favicon.svg']) {
  const r = await p.request.get('http://127.0.0.1:4395' + u); console.log(r.status(), u)
}
await p.goto('http://127.0.0.1:4395/portfolio-test/resume/', { waitUntil: 'networkidle' })
console.log('resume h1:', await p.textContent('h1'), '| canonical:', await p.getAttribute('link[rel=canonical]', 'href'))
await p.goto('http://127.0.0.1:4395/portfolio-test/', { waitUntil: 'networkidle' })
console.log('resume link:', await p.getAttribute('header a:has-text("Resume")', 'href'), '| pdf link:', await p.getAttribute('a:has-text("Download CV")', 'href'))
console.log('canonical:', await p.getAttribute('link[rel=canonical]', 'href'), '| og:image:', await p.getAttribute('meta[property="og:image"]', 'content'))
// keyboard: tab reaches skip link first
await p.keyboard.press('Tab'); console.log('first tab focus:', await p.evaluate(() => document.activeElement?.textContent))
console.log('bad responses:', bad)
await b.close(); s.httpServer.close()
