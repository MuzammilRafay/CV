import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { profile, resumeUrl } from '../data/profile'

const links = [
  ['Expertise', 'expertise'], ['Experience', 'experience'], ['Projects', 'projects'],
  ['AI', 'ai'], ['Leadership', 'practice'], ['Contact', 'contact'],
] as const

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])
  return [dark, () => setDark((d) => !d)] as const
}

/** Highlights the nav item of the section currently in view. */
function useActive() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { const id = e.target.id; if (e.isIntersecting) setActive(id); else setActive((cur) => (cur === id ? '' : cur)) }),
      { rootMargin: '-35% 0px -60% 0px' },
    )
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return active
}

export function Nav() {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const active = useActive()
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Primary" className="container-x flex h-14 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight">
          <span aria-hidden className="grid h-6 w-6 place-items-center rounded-[5px] bg-accent font-mono text-[0.62rem] font-bold text-on-accent">MM</span>
          {profile.name}
        </a>
        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {links.map(([l, id]) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                className={`relative block rounded px-3 py-2 transition-colors ${active === id ? 'text-fg' : 'text-muted hover:text-fg'}`}>
                {l}
                <span aria-hidden className={`absolute bottom-0.5 left-3 right-3 h-px origin-left bg-accent transition-transform ${active === id ? 'scale-x-100' : 'scale-x-0 opacity-0'}`} />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={resumeUrl} className="btn hidden sm:inline-flex"><FileText size={15} aria-hidden />Resume</a>
          <button type="button" onClick={toggle} className="btn w-10 justify-center px-0" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>
          <button type="button" className="btn w-10 justify-center px-0 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-nav" className="container-x flex flex-col border-t border-line py-2 text-sm lg:hidden">
          {links.map(([l, id]) => <li key={id}><a onClick={() => setOpen(false)} className="block border-b border-line py-3 text-muted hover:text-fg" href={`#${id}`}>{l}</a></li>)}
          <li><a className="block py-3 text-muted hover:text-fg" href={resumeUrl}>Resume</a></li>
        </ul>
      )}
    </header>
  )
}
