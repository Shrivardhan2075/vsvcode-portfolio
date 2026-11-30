// Team data. Bios, roles and skills are PLACEHOLDERS until each member confirms them.
// Replace the TODO fields — do not publish guessed specialties.

export interface Member {
  name: string
  initials: string
  role: string
  bio: string
  skills: string[]
  contributions: string[]
  linkedin: string
  github?: string
  photo?: string
}

export const team: Member[] = [
  {
    name: 'Shrivardhan Kanaki',
    initials: 'SK',
    role: 'Developer · AI & Data Science',
    bio: 'Final-year AI & Data Science engineering student and co-founder of VSV Code. TODO: add a personal 1–2 line bio.',
    skills: [], // TODO: add confirmed skills
    contributions: [], // TODO: add confirmed project contributions
    linkedin: 'https://www.linkedin.com/in/shrivardhan2075/',
  },
  {
    name: 'Vrishabh Chadchan',
    initials: 'VC',
    role: 'Developer · AI & Data Science',
    bio: 'Final-year AI & Data Science engineering student and co-founder of VSV Code. TODO: add a personal 1–2 line bio.',
    skills: [],
    contributions: [],
    linkedin: 'https://www.linkedin.com/in/vrishabh-chadchan-4960762a5/',
  },
  {
    name: 'Vedant Kolhapure',
    initials: 'VK',
    role: 'Developer · AI & Data Science',
    bio: 'Final-year AI & Data Science engineering student and co-founder of VSV Code. TODO: add a personal 1–2 line bio.',
    skills: [],
    contributions: [],
    linkedin: 'https://www.linkedin.com/in/vedant-kolhapure-367b282a5/',
  },
]
