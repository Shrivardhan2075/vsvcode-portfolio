import { Linkedin } from './BrandIcons'
import { navLinks, site } from '../data/site'
import { projects } from '../data/projects'
import { team } from '../data/team'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-line py-14">
      <div className="mx-auto max-w-6xl px-5 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <a href="#home" aria-label="VSV Code — back to top"><Logo /></a>
          <p className="mt-4 max-w-xs text-sm text-muted leading-relaxed">
            Three developers building websites, CRM systems and AI/ML projects.
          </p>
          <a href="#contact" className="mt-5 inline-block text-sm font-medium text-cyan">Let’s Build Something →</a>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Navigate</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => <li key={l.href}><a className="hover:text-cyan" href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Work</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {projects.map((p) => <li key={p.id}><a className="hover:text-cyan" href="#work">{p.title}</a></li>)}
          </ul>
        </div>
        <div>
          <h2 className="font-mono text-xs uppercase tracking-widest text-muted">Team</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {team.map((m) => (
              <li key={m.name}>
                <a className="inline-flex items-center gap-2 hover:text-cyan" href={m.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={14} /> {m.name}
                </a>
              </li>
            ))}
            <li><a className="hover:text-cyan" href={`mailto:${site.email}`}>{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl px-5 flex flex-wrap justify-between gap-2 border-t border-line pt-6 font-mono text-xs text-muted">
        <span>© {new Date().getFullYear()} VSV Code</span>
        <span>Built with care by VSV Code</span>
      </div>
    </footer>
  )
}
