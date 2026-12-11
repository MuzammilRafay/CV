import type { CaseStudy, DiagramLayer } from '../data/types'
import { profile } from '../data/profile'
import { Section, Status } from './ui'

function FlowDiagram({ title, layers }: { title: string; layers: DiagramLayer[] }) {
  const hasExp = layers.some((l) => l.nodes.some((n) => n.exploratory))
  return (
    <figure aria-label={title} className="rounded-md border border-line bg-subtle p-4 md:p-6">
      {hasExp && <figcaption className="mb-4 flex items-center gap-2 text-xs text-muted"><span aria-hidden className="inline-block h-3 w-5 rounded-[3px] border border-dashed border-warn" />Dashed outline = exploratory, not production-proven</figcaption>}
      <ol>
        {layers.map((l) => (
          <li key={l.name} className="grid gap-2 py-2.5 md:grid-cols-[6rem_minmax(0,1fr)] md:gap-5">
            <p className="eyebrow md:pt-2.5">{l.name}</p>
            <ul className="flex flex-wrap gap-2 md:border-l md:border-strong md:pl-5">
              {l.nodes.map((n) => (
                <li key={n.label} className={`rounded border px-3 py-2 ${n.exploratory ? 'border-dashed border-warn' : 'border-strong bg-bg'}`}>
                  <p className="text-sm font-medium">{n.label}</p>
                  {n.detail && <p className="text-xs text-muted">{n.detail}</p>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  )
}

const Block = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="p-6 md:p-8"><h4 className="eyebrow">{label}</h4><div className="mt-4">{children}</div></div>
)

function Study({ c, index }: { c: CaseStudy; index: number }) {
  return (
    <article id={c.id} aria-labelledby={`${c.id}-t`} className="scroll-mt-20 divide-y divide-line rounded-md border border-line-strong">
      <header className="p-6 md:p-8">
        <p className="eyebrow"><span className="text-accent">Case study {String(index + 1).padStart(2, '0')}</span> · {c.context}</p>
        <h3 id={`${c.id}-t`} className="mt-3 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-tight tracking-tight">{c.name}</h3>
        <p className="mt-2 max-w-2xl text-[1.02rem] leading-relaxed text-muted">{c.tagline}</p>
        <p className="mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs text-muted">{c.stack.map((s, i) => <span key={s}>{s}{i < c.stack.length - 1 ? ' /' : ''}</span>)}</p>
      </header>

      <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        <Block label="Business challenge"><p className="text-[0.93rem] leading-relaxed">{c.problem}</p></Block>
        <Block label="Engineering solution"><p className="text-[0.93rem] leading-relaxed">{c.solution}</p></Block>
      </div>

      <Block label="System architecture"><FlowDiagram {...c.diagram} /></Block>

      <Block label="Technology decisions">
        <dl className="divide-y divide-line border-y border-line">
          {c.decisions.map((d) => (
            <div key={d.decision} className="grid gap-1 py-3.5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8">
              <dt className="text-sm font-medium">{d.decision}</dt>
              <dd className="text-sm leading-relaxed text-muted">{d.rationale}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block label="Capabilities">
        <ul className="grid gap-x-10 md:grid-cols-2">
          {c.capabilities.map((k) => (
            <li key={k.title} className="border-b border-line py-3.5 md:[&:nth-last-child(-n+2)]:border-b-0 md:[&:nth-last-child(-n+2)]:pb-0">
              <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-sm font-medium">{k.title}</p><Status kind={k.status} /></div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{k.detail}</p>
            </li>
          ))}
        </ul>
      </Block>

      <div className="grid divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        <Block label="Security and reliability">
          <dl className="space-y-3">{c.safeguards.map((s) => <div key={s.title}><dt className="text-sm font-medium">{s.title}</dt><dd className="text-sm leading-relaxed text-muted">{s.detail}</dd></div>)}</dl>
        </Block>
        <Block label="What it delivers">
          <ul className="space-y-2.5 text-sm leading-relaxed">{c.delivered.map((d) => <li key={d} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />{d}</li>)}</ul>
        </Block>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <Section id="projects" index="04" wide title="Engineering case studies"
      intro="Independent projects described at architecture level. No client data, credentials or proprietary source code is published, and outcomes are described qualitatively rather than with performance figures.">
      <div className="space-y-10">{profile.projects.map((c, i) => <Study key={c.id} c={c} index={i} />)}</div>
    </Section>
  )
}
