import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Link2, Mail, Phone } from 'lucide-react'
import { pdfUrl, profile } from '../data/profile'
import { Section } from './ui'

export function About() {
  return (
    <Section id="about" index="01" title="Profile">
      <p className="max-w-3xl text-[1.05rem] leading-[1.75]">{profile.summary}</p>
      <ul className="mt-10 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3" aria-label="Areas of practice">
        {profile.practice.map((a, i) => (
          <li key={a.title} className="border-b border-r border-line p-5">
            <p className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-[0.95rem] font-semibold">{a.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.detail}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Expertise() {
  return (
    <Section id="expertise" index="02" title="Technical expertise" intro="Grouped by engineering discipline, limited to technologies used in real work.">
      <dl className="border-y border-line">
        {profile.skills.map((g) => (
          <div key={g.category} className="grid gap-1.5 border-b border-line py-4 last:border-b-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm font-semibold leading-7">{g.category}</dt>
            <dd className="text-sm leading-7 text-muted">
              {g.items.map((it, i) => (
                <span key={it}>{i > 0 && <wbr />}{i > 0 && <span aria-hidden className="mx-2 text-strong">/</span>}<span className="text-fg">{it}</span></span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" index="03" title="Professional experience">
      <ol>
        {profile.experience.map((r, i) => (
          <li key={r.company} className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-8">
            <div>
              <p className="font-mono text-xs text-muted">{r.period}</p>
              {i === 0 && <p className="tag mt-2 text-ok">Current</p>}
            </div>
            <div>
              <h3 className="text-[1.1rem] font-semibold tracking-tight">{r.title}</h3>
              <p className="mt-0.5 text-sm font-medium text-accent">{r.company}{r.context ? <span className="font-normal text-muted"> · {r.context}</span> : null}</p>
              {r.focus && <p className="mt-1 text-sm text-muted">{r.focus}</p>}
              <ul className="mt-4 space-y-2 text-[0.92rem] leading-relaxed">
                {r.bullets.map((b) => <li key={b} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />{b}</li>)}
              </ul>
            </div>
          </li>
        ))}
        <li className="grid gap-3 border-t border-line pt-8 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-8">
          <p className="font-mono text-xs text-muted">2018 - 2020</p>
          <div>
            <h3 className="text-base font-semibold tracking-tight">Earlier experience</h3>
            <ul className="mt-3 divide-y divide-line text-sm">
              {profile.earlier.map((e) => (
                <li key={e.company} className="flex flex-col gap-0.5 py-3 sm:flex-row sm:justify-between sm:gap-6">
                  <p><span className="font-medium">{e.title} · {e.company}</span><span className="block text-muted">{e.summary}</span></p>
                  <p className="shrink-0 font-mono text-xs text-muted sm:pt-0.5">{e.period}</p>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ol>
    </Section>
  )
}

export function AIEngineering() {
  const a = profile.ai
  return (
    <Section id="ai" index="05" title="AI engineering" intro={a.intro}>
      <dl className="border-y border-line">
        {a.pillars.map((p) => (
          <div key={p.title} className="grid gap-1.5 border-b border-line py-4 last:border-b-0 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm font-semibold">{p.title}</dt>
            <dd className="text-sm leading-relaxed text-muted">{p.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-muted">See the <a href="#ai-knowledge-assistant" className="ulink font-medium text-accent">Enterprise AI Knowledge Assistant</a> case study for the implemented system.</p>
    </Section>
  )
}

export function Practice() {
  const Col = ({ title, items }: { title: string; items: { title: string; detail: string }[] }) => (
    <div>
      <h3 className="text-[1.05rem] font-semibold tracking-tight">{title}</h3>
      <dl className="mt-4 border-t border-line">
        {items.map((i) => (
          <div key={i.title} className="border-b border-line py-4">
            <dt className="text-sm font-medium">{i.title}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{i.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
  return (
    <Section id="practice" index="06" title="Architecture and leadership">
      <div className="grid gap-10 lg:grid-cols-2">
        <Col title="Software architecture" items={profile.architecture} />
        <Col title="Technical leadership" items={profile.leadership} />
      </div>
    </Section>
  )
}

export function Education() {
  return (
    <Section id="education" index="07" title="Education and languages">
      <dl className="border-y border-line">
        {profile.education.map((e) => (
          <div key={e.degree} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
            <dt className="text-sm font-semibold">Education</dt>
            <dd className="text-sm"><span className="font-medium">{e.degree}</span><span className="block text-muted">{e.school}{e.period ? ` · ${e.period}` : ''}</span></dd>
          </div>
        ))}
        <div className="grid gap-1 py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
          <dt className="text-sm font-semibold">Languages</dt>
          <dd className="text-sm">{profile.languages.join(', ')}</dd>
        </div>
      </dl>
    </Section>
  )
}

function CopyEmail() {
  const [done, setDone] = useState(false)
  return (
    <button type="button" className="btn" onClick={async () => {
      try { await navigator.clipboard.writeText(profile.email); setDone(true); setTimeout(() => setDone(false), 1800) } catch { window.location.href = `mailto:${profile.email}` }
    }}>
      {done ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}{done ? 'Copied' : 'Copy email'}
      <span className="sr-only" role="status">{done ? 'Email address copied' : ''}</span>
    </button>
  )
}

export function Contact() {
  const p = profile
  const rows = [
    { icon: Mail, label: 'Email', text: p.email, href: `mailto:${p.email}` },
    { icon: Link2, label: 'LinkedIn', text: p.linkedin.label, href: p.linkedin.href, ext: true },
    ...(p.github ? [{ icon: Link2, label: 'GitHub', text: p.github.label, href: p.github.href, ext: true }] : []),
    ...(p.privacy.phoneOnWeb ? [{ icon: Phone, label: 'Phone', text: p.phone.display, href: p.phone.href }] : []),
  ]
  return (
    <Section id="contact" index="08" title="Contact" intro={`${p.location} · ${p.availability}. Open to senior full stack, AI engineering and technical lead roles.`}>
      <ul className="border-y border-line">
        {rows.map((r) => (
          <li key={r.label} className="border-b border-line last:border-b-0">
            <a href={r.href} {...('ext' in r && r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[auto_8rem_1fr_auto]">
              <r.icon size={16} aria-hidden className="text-muted" />
              <span className="eyebrow hidden sm:block">{r.label}</span>
              <span className="min-w-0 truncate text-sm font-medium">{r.text}</span>
              <ArrowUpRight size={16} aria-hidden className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`mailto:${p.email}`} className="btn btn-primary"><Mail size={16} aria-hidden />Send an email</a>
        <CopyEmail />
        <a href={pdfUrl} download className="btn"><Download size={16} aria-hidden />Download CV</a>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="container-x flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="font-mono text-xs">{profile.headline}</p>
      </div>
    </footer>
  )
}
