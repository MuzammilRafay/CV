import { Download, FileText, Link2, Mail, MapPin } from 'lucide-react'
import { pdfUrl, profile, resumeUrl } from '../data/profile'

export function Hero() {
  const p = profile
  return (
    <section id="top" className="container-x pb-16 pt-16 md:pb-24 md:pt-24">
      <p className="eyebrow flex items-center gap-2"><MapPin size={13} aria-hidden />{p.location} · {p.availability}</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">{p.name}</h1>
      <p className="mt-3 text-lg font-medium text-accent md:text-xl">{p.headline}</p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{p.heroSummary}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={resumeUrl} className="btn btn-primary"><FileText size={16} aria-hidden />View Resume</a>
        <a href={pdfUrl} className="btn" download><Download size={16} aria-hidden />Download CV</a>
        <a href={p.linkedin.href} className="btn" target="_blank" rel="noopener noreferrer"><Link2 size={16} aria-hidden />LinkedIn</a>
        {p.github && <a href={p.github.href} className="btn" target="_blank" rel="noopener noreferrer"><Link2 size={16} aria-hidden />GitHub</a>}
        <a href={`mailto:${p.email}`} className="btn"><Mail size={16} aria-hidden />Email</a>
      </div>
      <dl className="mt-14 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        {p.facts.map((f) => (
          <div key={f.label} className="bg-bg p-5">
            <dt className="eyebrow">{f.label}</dt>
            <dd className="mt-1.5 text-base font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
