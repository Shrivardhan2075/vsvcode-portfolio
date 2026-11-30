// Central site configuration. Edit values here — nothing else needs touching.

export const site = {
  name: 'VSV Code',
  tagline: 'Three Developers. One Vision. Real-World Solutions.',
  description:
    'VSV Code is a three-person developer team from India building websites, custom CRM systems, full-stack applications, AI/ML projects and SEO improvements.',
  // Set to your real domain when you have one (used for canonical + Open Graph).
  url: import.meta.env.VITE_SITE_URL || 'https://example.com',
  email: 'vsvcode2005@gmail.com',
  // Digits only with country code, e.g. 919876543210. Leave empty to hide the WhatsApp button.
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  // Only shown if the team confirms it is accepting work.
  openToWork: true,
  availabilityLabel: 'Open to selected freelance projects',
  // Optional form backend (Formspree, Web3Forms, etc.). If empty, the form opens the visitor's email app.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
  github: '', // team GitHub org/profile URL, if any
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Team', href: '#team' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
