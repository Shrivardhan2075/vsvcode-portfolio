import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { site } from '../data/site'

const lines = [
  { c: 'text-muted', t: '$ vsv --team' },
  { c: 'text-fg', t: '> Shrivardhan, Vrishabh, Vedant' },
  { c: 'text-muted', t: '$ vsv --build' },
  { c: 'text-cyan', t: '> websites · CRM · AI/ML · SEO' },
  { c: 'text-muted', t: '$ vsv --status' },
  { c: 'text-violet', t: site.openToWork ? '> open to selected projects' : '> currently busy' },
]

const chips = ['Web Development', 'Custom CRM Systems', 'AI / Machine Learning', 'SEO & Digital Growth']

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden="true" />
      <div className="absolute -top-40 right-0 h-[28rem] w-[28rem] rounded-full bg-violet/20 blur-[120px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 grid lg:grid-cols-[1.25fr_1fr] gap-14 items-center">
        <div>
          <p className="eyebrow mb-5">Independent developer collective · India</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
            Three Developers.
            <br />
            One Vision.
            <br />
            <span className="gradient-text">Real-World Solutions.</span>
          </h1>
          <p className="mt-6 max-w-xl text-muted text-lg leading-relaxed">
            We’re VSV Code—a team of three developers building websites, business applications, CRM
            systems, and AI-powered solutions. We turn practical ideas into useful digital products
            through thoughtful design and development.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-violet px-6 py-3 font-semibold text-white hover:brightness-110 transition"
            >
              Let’s Build Something
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex items-center rounded-md border border-line px-6 py-3 font-semibold hover:border-muted transition"
            >
              Explore Our Work
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-cyan" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="rounded-xl border border-line bg-card shadow-2xl shadow-black/30"
          aria-hidden="true"
        >
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="ml-3 font-mono text-xs text-muted">vsv-code ~ terminal</span>
          </div>
          <div className="p-5 font-mono text-sm leading-7">
            {lines.map((l, i) => (
              <motion.div
                key={i}
                className={l.c}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.35 }}
              >
                {l.t}
              </motion.div>
            ))}
            <span className="inline-block h-4 w-2 translate-y-0.5 bg-fg cursor-blink" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
