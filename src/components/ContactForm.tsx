import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { Linkedin } from './BrandIcons'
import { site } from '../data/site'
import { projectTypes } from '../data/content'
import { team } from '../data/team'
import { Reveal } from './Reveal'

type Errors = Partial<Record<'name' | 'email' | 'type' | 'message', string>>
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

const field =
  'w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-fg placeholder:text-muted/60 focus:border-violet outline-none'

export function ContactForm() {
  const [type, setType] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    const h = (e: Event) => setType((e as CustomEvent<string>).detail)
    window.addEventListener('vsv:select-type', h)
    return () => window.removeEventListener('vsv:select-type', h)
  }, [])

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const v = (k: string) => String(fd.get(k) ?? '').trim()

    // Honeypot: real visitors never fill this in.
    if (v('website')) return

    const errs: Errors = {}
    if (!v('name')) errs.name = 'Please enter your name.'
    if (!v('email')) errs.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) errs.email = 'Please enter a valid email address.'
    if (!v('type')) errs.type = 'Please choose a project type.'
    if (v('message').length < 10) errs.message = 'Please describe your project in a few words (at least 10 characters).'
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }

    const payload = {
      name: v('name'),
      email: v('email'),
      company: v('company'),
      projectType: v('type'),
      budget: v('budget'),
      timeline: v('timeline'),
      contactMethod: v('contactMethod'),
      message: v('message'),
    }

    if (site.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(site.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent')
        e.currentTarget.reset()
        setType('')
      } catch {
        setStatus('error')
      }
      return
    }

    // No backend configured: hand the inquiry to the visitor's email app so nothing is lost.
    const body = [
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.company && `Company: ${payload.company}`,
      `Project type: ${payload.projectType}`,
      payload.budget && `Budget: ${payload.budget}`,
      payload.timeline && `Timeline: ${payload.timeline}`,
      payload.contactMethod && `Preferred contact: ${payload.contactMethod}`,
      '',
      payload.message,
    ].filter((l): l is string => typeof l === 'string').join('\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project inquiry — ' + payload.projectType)}&body=${encodeURIComponent(body)}`
    setStatus('mailto')
  }

  const err = (k: keyof Errors) => (errors[k] ? `err-${k}` : undefined)
  const errMsg = (k: keyof Errors) =>
    errors[k] ? <p id={`err-${k}`} role="alert" className="mt-1 text-xs text-red-400">{errors[k]}</p> : null

  return (
    <section id="contact" className="bg-bg2 border-t border-line py-24">
      <div className="mx-auto max-w-6xl px-5 grid lg:grid-cols-[1fr_1.2fr] gap-14">
        <Reveal>
          <p className="eyebrow mb-3">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">Have an Idea? Let’s Build It Together.</h2>
          <p className="mt-5 text-muted leading-relaxed">
            Whether you need a business website, a custom CRM, an AI-powered application, or help improving an existing digital product, tell us what you’re working on.
          </p>
          {site.openToWork && (
            <p className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-cyan">
              <span className="h-2 w-2 rounded-full bg-cyan" /> {site.availabilityLabel}
            </p>
          )}
          <ul className="mt-8 space-y-3 text-sm">
            <li><a className="inline-flex items-center gap-2 hover:text-cyan" href={`mailto:${site.email}`}><Mail size={16} /> {site.email}</a></li>
            {site.whatsapp && (
              <li><a className="inline-flex items-center gap-2 hover:text-cyan" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a></li>
            )}
            {team.map((m) => (
              <li key={m.name}><a className="inline-flex items-center gap-2 hover:text-cyan" href={m.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16} /> {m.name}</a></li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} noValidate className="rounded-xl border border-line bg-bg p-6 sm:p-8 space-y-5" aria-label="Project inquiry form">
            {/* Honeypot */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="f-name" className="mb-1.5 block text-sm font-medium">Name <span aria-hidden="true">*</span></label>
                <input id="f-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={err('name')} className={field} />
                {errMsg('name')}
              </div>
              <div>
                <label htmlFor="f-email" className="mb-1.5 block text-sm font-medium">Email <span aria-hidden="true">*</span></label>
                <input id="f-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={err('email')} className={field} />
                {errMsg('email')}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="f-company" className="mb-1.5 block text-sm font-medium">Company / organization <span className="text-muted">(optional)</span></label>
                <input id="f-company" name="company" autoComplete="organization" className={field} />
              </div>
              <div>
                <label htmlFor="f-type" className="mb-1.5 block text-sm font-medium">Project type <span aria-hidden="true">*</span></label>
                <select id="f-type" name="type" value={type} onChange={(e) => setType(e.target.value)} required aria-invalid={!!errors.type} aria-describedby={err('type')} className={field}>
                  <option value="">Select…</option>
                  {projectTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
                {errMsg('type')}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="f-budget" className="mb-1.5 block text-sm font-medium">Budget <span className="text-muted">(optional)</span></label>
                <input id="f-budget" name="budget" placeholder="e.g. ₹20,000" className={field} />
              </div>
              <div>
                <label htmlFor="f-timeline" className="mb-1.5 block text-sm font-medium">Timeline <span className="text-muted">(optional)</span></label>
                <input id="f-timeline" name="timeline" placeholder="e.g. 4 weeks" className={field} />
              </div>
              <div>
                <label htmlFor="f-contactMethod" className="mb-1.5 block text-sm font-medium">Preferred contact <span className="text-muted">(optional)</span></label>
                <select id="f-contactMethod" name="contactMethod" className={field}>
                  <option value="">No preference</option>
                  <option>Email</option>
                  <option>WhatsApp</option>
                  <option>Call</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="f-message" className="mb-1.5 block text-sm font-medium">Project description <span aria-hidden="true">*</span></label>
              <textarea id="f-message" name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby={err('message')} className={field} />
              {errMsg('message')}
            </div>

            <button type="submit" disabled={status === 'sending'} className="w-full rounded-md bg-violet px-6 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60 transition">
              {status === 'sending' ? 'Sending…' : 'Send Project Inquiry'}
            </button>

            <div aria-live="polite" className="text-sm">
              {status === 'sent' && <p className="text-cyan">Thanks — your inquiry has been sent. We’ll get back to you soon.</p>}
              {status === 'mailto' && (
                <p className="text-muted">
                  Your email app should have opened with your inquiry ready to send. If nothing opened, email us directly at{' '}
                  <a className="text-cyan underline" href={`mailto:${site.email}`}>{site.email}</a>.
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400">
                  Something went wrong sending your inquiry. Please email us at{' '}
                  <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> instead.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
