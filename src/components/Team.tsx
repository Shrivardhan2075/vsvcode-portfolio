import { Github, Linkedin } from './BrandIcons'
import { team } from '../data/team'
import { Reveal, SectionHead } from './Reveal'

export function Team() {
  return (
    <section id="team" className="bg-bg2 border-y border-line py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead eyebrow="The team" title="Meet the People Behind VSV Code" />
        <div className="grid md:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <article className="h-full rounded-xl border border-line bg-card p-6 transition-colors hover:border-violet/60">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} loading="lazy" className="h-16 w-16 rounded-full object-cover" />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan font-mono text-lg font-semibold text-white" aria-hidden="true">
                    {m.initials}
                  </div>
                )}
                <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
                <p className="mt-1 font-mono text-xs text-cyan">{m.role}</p>
                <p className="mt-4 text-sm text-muted leading-relaxed">{m.bio}</p>
                {m.skills.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {m.skills.map((s) => (
                      <li key={s} className="font-mono text-[11px] text-muted border border-line rounded px-2 py-0.5">{s}</li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex gap-2">
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn`} className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm hover:border-muted">
                    <Linkedin size={16} /> LinkedIn
                  </a>
                  {m.github && (
                    <a href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on GitHub`} className="inline-flex items-center gap-2 rounded-md border border-line px-3 py-2 text-sm hover:border-muted">
                      <Github size={16} /> GitHub
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
