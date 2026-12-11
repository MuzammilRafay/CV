import { ArrowDown, Download, Link2, Mail } from 'lucide-react'
import { pdfUrl, profile as p } from '../data/profile'

export function Hero() {
  const cur = p.experience[0]
  const rows = [
    { label: 'Current', value: `${cur.title}, ${cur.company}`, sub: `${cur.context ?? ''} · since ${cur.period.split(' - ')[0]}` },
    ...p.heroPanel.map((r) => ({ ...r, sub: undefined as string | undefined })),
  ]
  return (
    <section id="top" className="container-x pb-14 pt-12 md:pb-20 md:pt-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="eyebrow inline-flex items-center gap-2">
            <span aria-hidden className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-ok opacity-60 motion-safe:animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-ok" /></span>
            {p.availability} · {p.location}
          </p>
          <h1 className="mt-6 text-[clamp(2.4rem,5.4vw,3.6rem)] font-semibold leading-[1.04] tracking-[-0.03em]">{p.name}</h1>
          <p className="mt-4 text-[clamp(1.05rem,1.8vw,1.3rem)] font-medium text-accent">{p.headline}</p>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.7] text-muted">{p.heroSummary}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary"><ArrowDown size={16} aria-hidden />View projects</a>
            <a href={pdfUrl} className="btn" download><Download size={16} aria-hidden />Download CV</a>
            <a href={p.linkedin.href} className="btn" target="_blank" rel="noopener noreferrer"><Link2 size={16} aria-hidden />LinkedIn</a>
            <a href="#contact" className="btn"><Mail size={16} aria-hidden />Contact</a>
          </div>
        </div>

        <aside aria-label="Profile at a glance" className="self-start rounded-md border border-line-strong bg-subtle">
          <p className="eyebrow border-b border-line px-5 py-3">Profile / at a glance</p>
          <dl className="divide-y divide-line">
            {rows.map((r) => (
              <div key={r.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
                <dt className="eyebrow pt-0.5">{r.label}</dt>
                <dd className="text-sm leading-snug">
                  <span className="font-medium">{r.value}</span>
                  {r.sub && <span className="mt-0.5 block text-muted">{r.sub}</span>}
                </dd>
              </div>
            ))}
            <div className="grid gap-1 px-5 py-3.5 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="eyebrow pt-0.5">Featured</dt>
              <dd className="text-sm leading-snug">
                {p.projects.map((c) => <a key={c.id} href={`#${c.id}`} className="ulink block font-medium text-accent">{c.name} →</a>)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  )
}
