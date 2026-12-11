// One-off: generates favicon.svg, apple-touch-icon.png and og.png into public/. Run: npm run assets
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#14284b"/><text x="32" y="42" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="28" fill="#fff" letter-spacing="-1">MM</text></svg>`
writeFileSync('public/favicon.svg', favicon)

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 180, height: 180 } })
await p.setContent(`<body style="margin:0">${favicon.replace('<svg ', '<svg width="180" height="180" ')}</body>`)
await p.screenshot({ path: 'public/apple-touch-icon.png' })

const og = await b.newPage({ viewport: { width: 1200, height: 630 } })
await og.setContent(`<body style="margin:0;width:1200px;height:630px;background:#0a1020;color:#e9edf5;font-family:Helvetica,Arial,sans-serif;display:flex;flex-direction:column;justify-content:center;padding:0 88px;box-sizing:border-box">
<div style="width:56px;height:56px;border-radius:12px;background:#9db3ff;color:#0a1020;font-weight:700;font-size:24px;display:grid;place-items:center;margin-bottom:40px">MM</div>
<div style="font-size:76px;font-weight:700;letter-spacing:-2px">Muhammad Muzammil</div>
<div style="font-size:34px;color:#9db3ff;margin-top:18px">Senior Software Engineer | Full Stack &amp; AI Engineering</div>
<div style="font-size:24px;color:#97a1b5;margin-top:40px">Enterprise architecture · Technical leadership · RAG, MCP &amp; agentic AI</div></body>`)
await og.screenshot({ path: 'public/og.png' })
await b.close()
