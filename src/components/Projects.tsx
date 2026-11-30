import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { Mockup } from './Mockups'
import { Reveal, SectionHead } from './Reveal'

const chip = 'font-mono text-[11px] text-muted border border-line rounded px-2 py-0.5'

function Tech({ p }: { p: Project }) {
  if (!p.technologies.length) return null
  return (
    <ul className="flex flex-wrap gap-2">
      {p.technologies.map((t) => <li key={t} className={chip}>{t}</li>)}
    </ul>
  )
}

function CaseStudy({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-3 sm:p-8"
      onClick={onClose}
    >
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cs-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl rounded-xl border border-line bg-bg p-6 sm:p-10 outline-none"
      >
        <button onClick={onClose} aria-label="Close case study" className="absolute right-4 top-4 rounded-md p-2 text-muted hover:text-fg hover:bg-card">
          <X size={20} />
        </button>
        <p className="eyebrow">{p.category}</p>
        <h3 id="cs-title" className="mt-2 text-3xl font-bold tracking-tight">{p.title}</h3>
        <p className="mt-4 text-muted leading-relaxed">{p.context}</p>

        <div className="mt-8" role="img" aria-label={p.imageAlt}>
          <Mockup kind={p.mockup} />
          <p className="mt-2 font-mono text-[11px] text-muted">Illustrative mockup · fictional data · not a screenshot of the real product</p>
        </div>

        <dl className="mt-10 space-y-8">
          <div><dt className="eyebrow mb-2">The need</dt><dd className="text-muted leading-relaxed">{p.problem}</dd></div>
          <div><dt className="eyebrow mb-2">The solution</dt><dd className="text-muted leading-relaxed">{p.solution}</dd></div>
          <div>
            <dt className="eyebrow mb-2">VSV Code’s contribution</dt>
            <dd className="text-muted leading-relaxed">{p.contribution}</dd>
          </div>
          <div>
            <dt className="eyebrow mb-2">Key features</dt>
            <dd><ul className="space-y-1.5 text-muted">{p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-cyan">›</span>{f}</li>)}</ul></dd>
          </div>
          {p.technologies.length > 0 && (
            <div><dt className="eyebrow mb-2">Technologies</dt><dd><Tech p={p} /></dd></div>
          )}
        </dl>

        <div className="mt-10 flex flex-wrap gap-3">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md bg-violet px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
              {p.liveLabel ?? 'View live'} <ArrowUpRight size={16} />
            </a>
          )}
          <a href="#contact" onClick={onClose} className="inline-flex items-center rounded-md border border-line px-5 py-2.5 text-sm font-semibold hover:border-muted">
            Start a similar project
          </a>
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="work" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Featured work"
          title="Real projects we’ve contributed to."
          text="These are client projects the team worked on. The businesses and their products belong to their respective owners. Previews below are illustrative mockups with fictional data."
        />
        <div className="space-y-20">
          {projects.filter((p) => p.featured).map((p, i) => (
            <Reveal key={p.id}>
              <article className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <div role="img" aria-label={p.imageAlt}>
                    <Mockup kind={p.mockup} />
                  </div>
                  <p className="mt-2 font-mono text-[11px] text-muted">Mockup · fictional data</p>
                </div>
                <div>
                  <p className="font-mono text-sm text-cyan">{p.id}</p>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.category}</p>
                  <p className="mt-5 text-muted leading-relaxed">{p.summary}</p>
                  <div className="mt-5"><Tech p={p} /></div>
                  {!p.technologiesVerified && p.technologies.length > 0 && (
                    <p className="mt-2 font-mono text-[11px] text-muted/70">Stack as described in the project brief.</p>
                  )}
                  <div className="mt-7 flex flex-wrap gap-3">
                    <button onClick={() => setOpen(p)} className="inline-flex items-center rounded-md bg-violet px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110">
                      View Case Study
                    </button>
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-line px-5 py-2.5 text-sm font-semibold hover:border-muted">
                        {p.liveLabel ?? 'View live'} <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
      {open && <CaseStudy p={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
