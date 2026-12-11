import { ArrowDown } from 'lucide-react'
import type { CaseStudy, DiagramLayer } from '../data/types'
import { profile } from '../data/profile'
import { Chip, Section } from './ui'

function FlowDiagram({ title, layers }: { title: string; layers: DiagramLayer[] }) {
  return (
    <figure className="rounded-xl border border-line bg-subtle p-4 md:p-6">
      <figcaption className="eyebrow mb-4">{title}</figcaption>
      <ol className="flex flex-col items-stretch gap-1">
        {layers.map((l, i) => (
          <li key={l.name}>
            <div className="grid items-center gap-2 md:grid-cols-[5.5rem_1fr] md:gap-4">
              <p className="eyebrow">{l.name}</p>
              <ul className="flex flex-wrap gap-2">
                {l.nodes.map((n) => (
                  <li key={n.label} className="rounded-lg border border-line bg-bg px-3 py-2">
                    <p className="text-sm font-medium">{n.label}</p>
                    {n.detail && <p className="text-xs text-muted">{n.detail}</p>}
                  </li>
                ))}
              </ul>
            </div>
            {i < layers.length - 1 && <ArrowDown aria-hidden size={14} className="my-1 text-muted md:ml-[6.25rem]" />}
          </li>
        ))}
      </ol>
    </figure>
  )
}

function Study({ c, index }: { c: CaseStudy; index: number }) {
  return (
    <article id={c.id} aria-labelledby={`${c.id}-t`} className="card p-6 md:p-8">
      <p className="eyebrow">Case study {String(index + 1).padStart(2, '0')} · {c.category}</p>
      <h3 id={`${c.id}-t`} className="mt-2 text-2xl font-semibold tracking-tight">{c.name}</h3>
      <p className="mt-2 max-w-2xl text-muted">{c.tagline}</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div><h4 className="eyebrow">The problem</h4><p className="mt-2 text-sm leading-relaxed">{c.problem}</p></div>
        <div><h4 className="eyebrow">The solution</h4><p className="mt-2 text-sm leading-relaxed">{c.solution}</p></div>
      </div>

      <div className="mt-8"><FlowDiagram {...c.diagram} /></div>

      <h4 className="eyebrow mt-8">Implemented capabilities</h4>
      <dl className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {c.capabilities.map((k) => (
          <div key={k.title}><dt className="text-sm font-medium">{k.title}</dt><dd className="mt-0.5 text-sm leading-relaxed text-muted">{k.detail}</dd></div>
        ))}
      </dl>

      <h4 className="eyebrow mt-8">Technology</h4>
      <ul className="mt-3 flex flex-wrap gap-1.5">{c.stack.map((s) => <li key={s}><Chip>{s}</Chip></li>)}</ul>
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 · Featured projects" title="Engineering case studies"
      intro="Independent projects described at architecture level. No client data, credentials or proprietary source code is published.">
      <div className="space-y-8">{profile.projects.map((c, i) => <Study key={c.id} c={c} index={i} />)}</div>
    </Section>
  )
}
