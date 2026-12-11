import { ArrowLeft, Download, Printer } from 'lucide-react'
import { pdfUrl, profile as p } from '../data/profile'

const Heading = ({ children }: { children: string }) => <h2 className="rs-h">{children}</h2>

export function Resume() {
  return (
    <>
      <nav className="rs-toolbar" aria-label="Resume actions">
        <a href={import.meta.env.BASE_URL}><ArrowLeft size={15} aria-hidden /> Portfolio</a>
        <span>
          <button type="button" onClick={() => window.print()}><Printer size={15} aria-hidden /> Print</button>
          <a href={pdfUrl} download className="rs-primary"><Download size={15} aria-hidden /> Download PDF</a>
        </span>
      </nav>

      <main className="rs-page" id="resume">
        <header className="rs-head">
          <div>
            <h1>{p.name}</h1>
            <p className="rs-headline">{p.headline}</p>
          </div>
          <address className="rs-contact">
            <span>{p.location} | {p.availability}</span>
            <a href={`mailto:${p.email}`}>{p.email}</a>
            {p.privacy.phoneOnResume && <a href={p.phone.href}>{p.phone.display}</a>}
            <a href={p.linkedin.href}>{p.linkedin.label}</a>
            {p.github && <a href={p.github.href}>{p.github.label}</a>}
          </address>
        </header>

        <section><Heading>Professional Summary</Heading><p>{p.summary}</p></section>

        <section>
          <Heading>Technical Skills</Heading>
          <dl className="rs-skills">
            {p.skills.map((g) => (
              <div key={g.category}><dt>{g.category}</dt><dd>{g.items.join(', ')}</dd></div>
            ))}
          </dl>
        </section>

        <section>
          <Heading>Professional Experience</Heading>
          {p.experience.map((r) => (
            <article className="rs-entry" key={r.company}>
              <div className="rs-row"><h3>{r.title}</h3><span>{r.period}</span></div>
              <p className="rs-sub">{r.company}{r.context ? ` | ${r.context}` : ''}</p>
              <ul>{r.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
          <article className="rs-entry rs-earlier">
            <h3>Earlier Experience</h3>
            {p.earlier.map((e) => (
              <div key={e.company}>
                <div className="rs-row"><h4>{e.title} <span className="rs-sub">| {e.company}</span></h4><span>{e.period}</span></div>
                <ul><li>{e.summary}</li></ul>
              </div>
            ))}
          </article>
        </section>

        <section>
          <Heading>Selected Projects</Heading>
          {p.projects.map((c) => (
            <article className="rs-entry" key={c.id}>
              <div className="rs-row"><h3>{c.name} <span className="rs-sub">| {c.category}</span></h3></div>
              <p className="rs-sub rs-tech">Tech: {c.resumeStack}</p>
              <ul>{c.resumeBullets.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          ))}
        </section>

        <section className="rs-entry rs-edu">
          <Heading>Education &amp; Languages</Heading>
          <div>
            {p.education.map((e) => <p key={e.degree}><strong>{e.degree}</strong><br />{e.school}{e.period ? ` | ${e.period}` : ''}</p>)}
            <p><strong>Languages</strong><br />{p.languages.join(', ')}</p>
          </div>
        </section>
      </main>
    </>
  )
}
