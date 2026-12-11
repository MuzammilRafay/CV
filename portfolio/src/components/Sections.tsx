import { Mail, Phone, Link2, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/profile'
import { Chip, Section } from './ui'

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Engineering across the whole stack">
      <p className="max-w-3xl text-[1.02rem] leading-relaxed">{profile.summary}</p>
    </Section>
  )
}

export function Expertise() {
  return (
    <Section id="expertise" eyebrow="02 · Technical expertise" title="Capabilities, grouped by discipline">
      <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {profile.skills.map((g) => (
          <div key={g.category} className="bg-bg p-5">
            <h3 className="text-sm font-semibold">{g.category}</h3>
            <ul className="mt-3 flex flex-wrap gap-1.5">{g.items.map((i) => <li key={i}><Chip>{i}</Chip></li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 · Experience" title="Professional experience">
      <ol className="relative space-y-10 border-l border-line pl-6 md:pl-8">
        {profile.experience.map((r) => (
          <li key={r.company} className="relative">
            <span aria-hidden className="absolute -left-[1.78rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg md:-left-[2.28rem]" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-lg font-semibold tracking-tight">{r.title} <span className="text-muted">· {r.company}</span></h3>
              <p className="eyebrow">{r.period}</p>
            </div>
            {(r.context || r.focus) && <p className="mt-1 text-sm text-muted">{[r.context, r.focus].filter(Boolean).join(' · ')}</p>}
            <ul className="mt-4 space-y-2.5 text-[0.93rem] leading-relaxed">
              {r.bullets.map((b) => <li key={b} className="flex gap-3"><span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-muted" />{b}</li>)}
            </ul>
          </li>
        ))}
        <li className="relative">
          <span aria-hidden className="absolute -left-[1.78rem] top-2 h-2.5 w-2.5 rounded-full border-2 border-line bg-bg md:-left-[2.28rem]" />
          <h3 className="text-base font-semibold tracking-tight">Earlier experience</h3>
          <ul className="mt-3 divide-y divide-line text-sm">
            {profile.earlier.map((e) => (
              <li key={e.company} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-6">
                <p><span className="font-medium">{e.title} · {e.company}</span><span className="block text-muted">{e.summary}</span></p>
                <p className="eyebrow shrink-0 sm:pt-0.5">{e.period}</p>
              </li>
            ))}
          </ul>
        </li>
      </ol>
    </Section>
  )
}

export function AIEngineering() {
  const a = profile.ai
  return (
    <Section id="ai" eyebrow="05 · AI engineering" title="Generative and agentic AI, engineered for production" intro={a.intro}>
      <div className="grid gap-4 sm:grid-cols-2">
        {a.pillars.map((p) => (
          <div key={p.title} className="card p-5">
            <h3 className="text-sm font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Practice() {
  const Col = ({ title, items }: { title: string; items: { title: string; detail: string }[] }) => (
    <div>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {items.map((i) => (
          <div key={i.title} className="py-4">
            <dt className="text-sm font-medium">{i.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{i.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
  return (
    <Section id="practice" eyebrow="06 · Architecture & leadership" title="How I build and lead">
      <div className="grid gap-10 md:grid-cols-2">
        <Col title="Software architecture" items={profile.architecture} />
        <Col title="Technical leadership" items={profile.leadership} />
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" eyebrow="07 · Education" title="Education and languages">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.education.map((e) => (
          <div key={e.degree} className="card p-5">
            <p className="text-sm font-semibold">{e.degree}</p>
            <p className="mt-1 text-sm text-muted">{e.school}{e.period ? ` · ${e.period}` : ''}</p>
          </div>
        ))}
        <div className="card p-5">
          <p className="text-sm font-semibold">Languages</p>
          <p className="mt-1 text-sm text-muted">{profile.languages.join(', ')}</p>
        </div>
      </div>
    </Section>
  )
}

export function Contact() {
  const p = profile
  const rows = [
    { icon: Mail, label: 'Email', text: p.email, href: `mailto:${p.email}` },
    { icon: Phone, label: 'Phone', text: p.phone.display, href: p.phone.href },
    { icon: Link2, label: 'LinkedIn', text: p.linkedin.label, href: p.linkedin.href, ext: true },
    ...(p.github ? [{ icon: Link2, label: 'GitHub', text: p.github.label, href: p.github.href, ext: true }] : []),
  ]
  return (
    <Section id="contact" eyebrow="08 · Contact" title="Let's talk" intro={`${p.location} · ${p.availability}. Available for senior full stack, AI engineering and technical lead roles.`}>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {rows.map((r) => (
          <li key={r.label} className="min-w-0">
            <a href={r.href} {...('ext' in r && r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="card group flex items-center gap-4 p-4">
              <r.icon size={18} aria-hidden className="text-muted" />
              <span className="min-w-0 flex-1"><span className="eyebrow block">{r.label}</span><span className="block truncate text-sm font-medium">{r.text}</span></span>
              <ArrowUpRight size={16} aria-hidden className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="container-x flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>{profile.headline}</p>
      </div>
    </footer>
  )
}
