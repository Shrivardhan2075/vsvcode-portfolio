import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { navLinks } from '../data/site'
import { Logo } from './Logo'

function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() =>
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  )
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('vsv-theme', next) } catch { /* storage unavailable */ }
  }
  return { theme, toggle }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')
  const { theme, toggle } = useTheme()
  const menuBtn = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1))
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors ${
        scrolled || open ? 'bg-bg/80 backdrop-blur-md border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary" className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
        <a href="#home" aria-label="VSV Code — home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'page' : undefined}
                className={`relative px-3 py-2 text-sm transition-colors hover:text-fg ${
                  active === l.href ? 'text-fg' : 'text-muted'
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-gradient-to-r from-violet to-cyan" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="p-2 rounded-md text-muted hover:text-fg hover:bg-card transition-colors"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center rounded-md bg-violet px-4 py-2 text-sm font-semibold text-white hover:brightness-110 transition"
          >
            Start a Project
          </a>
          <button
            ref={menuBtn}
            className="md:hidden p-2 rounded-md text-fg hover:bg-card"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line bg-bg px-5 pb-6 pt-3">
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-lg border-b border-line/60 ${
                    active === l.href ? 'text-fg' : 'text-muted'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-5 flex justify-center rounded-md bg-violet px-4 py-3 font-semibold text-white"
          >
            Start a Project
          </a>
        </div>
      )}
    </header>
  )
}
