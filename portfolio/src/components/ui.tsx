import type { ReactNode } from 'react'

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-16 md:py-20">
      <div className="container-x">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export const Chip = ({ children }: { children: ReactNode }) => <span className="chip">{children}</span>
