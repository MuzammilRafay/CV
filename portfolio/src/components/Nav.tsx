import { useEffect, useState } from 'react'
import { FileText, Menu, Moon, Sun, X } from 'lucide-react'
import { profile, resumeUrl } from '../data/profile'

const links = [
  ['Expertise', '#expertise'], ['Experience', '#experience'], ['Projects', '#projects'],
  ['AI', '#ai'], ['Architecture', '#practice'], ['Contact', '#contact'],
] as const

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }, [dark])
  return [dark, () => setDark((d) => !d)] as const
}

export function Nav() {
  const [dark, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Primary" className="container-x flex h-14 items-center justify-between">
        <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span aria-hidden className="grid h-6 w-6 place-items-center rounded-md bg-accent font-mono text-[0.65rem] text-on-accent">MM</span>
          {profile.name}
        </a>
        <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
          {links.map(([l, h]) => <li key={h}><a className="transition-colors hover:text-fg" href={h}>{l}</a></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={resumeUrl} className="btn hidden sm:inline-flex"><FileText size={15} aria-hidden />Resume</a>
          <button type="button" onClick={toggle} className="btn w-10 justify-center px-0" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>
          <button type="button" className="btn w-10 justify-center px-0 md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-nav" className="container-x flex flex-col gap-1 border-t border-line py-3 text-sm md:hidden">
          {links.map(([l, h]) => <li key={h}><a onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-muted hover:bg-subtle hover:text-fg" href={h}>{l}</a></li>)}
          <li><a className="block rounded-md px-2 py-2 text-muted hover:bg-subtle hover:text-fg" href={resumeUrl}>Resume</a></li>
        </ul>
      )}
    </header>
  )
}
