import { Cpu, Globe, Layers, Search, Workflow, Wrench, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { services } from '../data/content'
import { Reveal, SectionHead } from './Reveal'

const iconMap: Record<string, LucideIcon> = { Globe, Layers, Workflow, Cpu, Search, Wrench }

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="What we do"
          title="Practical development, end to end."
          text="From a first website to a custom business system — here’s what we can help with."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line rounded-xl overflow-hidden">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.07} className="bg-bg group">
                <div className="h-full p-7 transition-colors group-hover:bg-card flex flex-col">
                  <Icon className="text-violet transition-colors group-hover:text-cyan" size={26} aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{s.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="font-mono text-[11px] text-muted border border-line rounded px-2 py-0.5">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    onClick={() => window.dispatchEvent(new CustomEvent('vsv:select-type', { detail: s.type }))}
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-cyan"
                  >
                    Discuss this <ArrowUpRight size={15} />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
