# Muhammad Muzammil: Portfolio and Resume

Static portfolio (`/`) and print-optimized resume (`/resume/`) built with React, TypeScript, Vite, Tailwind CSS v4 and Lucide icons. No backend, database or paid service. Deployed to GitHub Pages via GitHub Actions.

## Update your content in one place

Everything (contact, summary, skills, experience, projects, education) lives in **`src/data/profile.ts`**. Both the portfolio and the resume render from it. Lines marked `CONFIRM` need your verification (GitHub URL, mentoring entry, overlapping 2018-2020 dates).

## Local development

```bash
npm install
npm run dev            # http://localhost:5173  (resume at /resume/)
npm run build          # typecheck + production build + sitemap/robots
npm run preview        # serve dist/
npx playwright install chromium   # once, for PDF generation
npm run pdf            # renders /resume/ -> dist/ and public/Muhammad_Muzammil_CV.pdf (fails if > 2 pages)
npm run assets         # regenerate favicon, apple-touch-icon and og.png
```

The PDF is produced by Chromium from the same `/resume/` page (print media, A4, `@page` rules in `src/resume/resume.css`), so the web resume and the PDF stay identical. Text is selectable and links are clickable.

## Deploy to GitHub Pages

1. Push this folder as the root of a GitHub repository on branch `main`.
2. **Settings > Pages > Build and deployment > Source: GitHub Actions.**
3. Push. `.github/workflows/deploy.yml` builds, generates the PDF and deploys.

Base path is resolved automatically: `/<repo>/` for project pages, `/` for a `<user>.github.io` repository.
Multi-page build (`index.html` + `resume/index.html`), so direct navigation to `/<repo>/resume/` works without SPA redirects.

### Custom domain

1. Repository **Settings > Secrets and variables > Actions > Variables**: add `CUSTOM_DOMAIN` (e.g. `www.example.com`).
2. Add a DNS CNAME to `<user>.github.io` and set the domain under **Settings > Pages**.
The workflow then builds with base `/`, emits `CNAME`, and uses the domain in canonical, Open Graph, sitemap and robots URLs.

## Local build with a specific base

```bash
BASE=/my-repo/ SITE_URL=https://user.github.io npm run build:all
```

## Structure

```
src/data/profile.ts     all content (typed by types.ts)
src/components/         portfolio sections and diagrams
src/resume/             print resume + resume.css
scripts/                postbuild (SEO), make-pdf, make-assets, QA screenshot scripts
```
