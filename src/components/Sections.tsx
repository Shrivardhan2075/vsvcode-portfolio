import { aiProjects } from '../data/projects'
import { expectations, process, seoAreas, techGroups } from '../data/content'
import { Reveal, SectionHead } from './Reveal'

export function TechStack() {
  return (
    <section className="py-24" aria-labelledby="tech-title">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="tech-title" eyebrow="Capabilities" title="Tools we work with" text="Grouped by what they’re used for. Not every member works with every tool." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {techGroups.map((g, i) => (
            <Reveal key={g.group} delay={(i % 3) * 0.06}>
              <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded border border-line px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-violet hover:text-fg">{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SEOSection() {
  return (
    <section className="bg-bg2 border-y border-line py-24" aria-labelledby="seo-title">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          id="seo-title"
          eyebrow="SEO & digital growth"
          title="Build It Well. Help People Find It."
          text="We also work on SEO and website optimization, helping businesses improve the technical quality, structure, and discoverability of their online presence."
        />
        <div className="grid md:grid-cols-3 gap-8">
          {seoAreas.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.07} className="border-t border-line pt-5">
              <span className="font-mono text-xs text-violet">0{i + 1}</span>
              <h3 className="mt-2 font-semibold">{a.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{a.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted">We don’t promise rankings or guaranteed traffic — search results depend on many factors outside anyone’s control.</p>
      </div>
    </section>
  )
}

export function AIProjects() {
  return (
    <section className="py-24" aria-labelledby="ai-title">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="ai-title" eyebrow="AI / ML & experiments" title="AI and machine learning work" />
        {aiProjects.length === 0 ? (
          <Reveal className="rounded-xl border border-dashed border-line p-8 text-muted">
            <p className="font-mono text-sm text-cyan mb-2">// coming soon</p>
            <p className="max-w-xl leading-relaxed">
              We’re preparing write-ups of our AI/ML projects. In the meantime, if you have a problem that might suit computer vision, data analysis or an ML-powered web app, we’d be glad to talk it through.
            </p>
            <a href="#contact" className="mt-4 inline-block text-sm font-medium text-cyan">Tell us about it →</a>
          </Reveal>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {aiProjects.map((p) => (
              <Reveal key={p.title} className="rounded-xl border border-line bg-card p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.problem}</p>
                <p className="mt-2 text-sm text-muted">{p.solution}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => <li key={s} className="font-mono text-[11px] text-muted border border-line rounded px-2 py-0.5">{s}</li>)}
                </ul>
                <div className="mt-4 flex gap-4 text-sm">
                  {p.githubUrl && <a className="text-cyan" href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
                  {p.demoUrl && <a className="text-cyan" href={p.demoUrl} target="_blank" rel="noopener noreferrer">Demo</a>}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function ProcessTimeline() {
  return (
    <section className="bg-bg2 border-y border-line py-24" aria-labelledby="process-title">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="process-title" eyebrow="How we’d work together" title="A simple, transparent process" text="This is the process we propose for new projects." />
        <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-line md:left-0 md:right-0 md:top-[11px] md:bottom-auto md:h-px md:w-auto" aria-hidden="true" />
          {process.map((s, i) => (
            <li key={s.n} className="relative pl-10 md:pl-0 md:pt-10 list-none">
              <Reveal delay={i * 0.07}>
                <span className="absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-violet bg-bg font-mono text-[10px] text-cyan">{s.n}</span>
                <h3 className="font-semibold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Expectations() {
  return (
    <section className="py-24" aria-labelledby="expect-title">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead id="expect-title" eyebrow="Our commitments" title="What You Can Expect" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {expectations.map((e, i) => (
            <li key={e} className="list-none">
              <Reveal delay={(i % 3) * 0.06} className="flex items-center gap-3 rounded-lg border border-line bg-card px-5 py-4">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
                {e}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
