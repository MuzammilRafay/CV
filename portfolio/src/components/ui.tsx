import type { ReactNode } from 'react'

/** Editorial section: sticky title rail on desktop, stacked on mobile. `wide` stacks the header above full-width content. */
export function Section({ id, index, title, intro, wide, children }: { id: string; index: string; title: string; intro?: string; wide?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-14 md:py-20">
      <div className={`container-x grid gap-8 ${wide ? '' : 'md:grid-cols-[13rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16'}`}>
        <header className={wide ? 'max-w-2xl' : 'md:sticky md:top-24 md:self-start'}>
          <p className="eyebrow"><span className="text-accent">{index}</span> / {id}</p>
          <h2 id={`${id}-title`} className="mt-3 text-[1.4rem] font-semibold leading-tight tracking-tight md:text-[1.6rem]">{title}</h2>
          {intro && <p className="mt-3 text-sm leading-relaxed text-muted">{intro}</p>}
        </header>
        <div className={wide ? 'mt-2' : ''}>{children}</div>
      </div>
    </section>
  )
}

export function Status({ kind }: { kind: 'implemented' | 'exploratory' }) {
  return kind === 'implemented'
    ? <span className="tag text-ok">Implemented</span>
    : <span className="tag text-warn">Exploratory</span>
}
