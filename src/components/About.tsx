import { Compass, Sprout, Users } from 'lucide-react'
import { principles } from '../data/content'
import { Reveal } from './Reveal'

const icons = [Compass, Sprout, Users]

export function About() {
  return (
    <section id="about" className="bg-bg2 border-y border-line py-24">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-2 gap-14">
        <Reveal>
          <p className="eyebrow mb-3">About VSV Code</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
            Small Team. Big Ideas. Practical Execution.
          </h2>
          <p className="mt-6 text-muted leading-relaxed">
            VSV Code is a collaborative team of three final-year AI &amp; Data Science engineering
            students who enjoy building useful digital products. Alongside our academic work, we
            collaborate on freelance projects spanning websites, business management systems, AI/ML
            applications, and search optimization.
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            We believe good software starts with understanding the problem, choosing practical
            technologies, communicating clearly, and building something that people can actually use.
          </p>
        </Reveal>

        <ul className="divide-y divide-line border-y border-line self-center">
          {principles.map((p, i) => {
            const Icon = icons[i]
            return (
              <li key={p.title} className="list-none">
                <Reveal delay={i * 0.08} className="flex gap-4 py-6">
                  <Icon className="mt-1 shrink-0 text-cyan" size={22} aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
