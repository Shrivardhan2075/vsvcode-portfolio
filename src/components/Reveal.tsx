import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({
  id,
  eyebrow,
  title,
  text,
}: {
  id?: string
  eyebrow: string
  title: string
  text?: string
}) {
  return (
    <Reveal className="max-w-2xl mb-12">
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 id={id} className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">{title}</h2>
      {text && <p className="mt-4 text-muted leading-relaxed">{text}</p>}
    </Reveal>
  )
}
