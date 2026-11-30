// Project data. Fields marked `verified: false` need team confirmation before you rely on them.
// Visuals are labelled mockups with fictional data — never real client screenshots or records.

export type MockupKind = 'website' | 'crm-business' | 'crm-fitness' | 'ai'

export interface Project {
  id: string
  slug: string
  title: string
  category: string
  summary: string
  context: string
  contribution: string
  contributionVerified: boolean
  technologies: string[]
  technologiesVerified: boolean
  features: string[]
  problem: string
  solution: string
  liveUrl?: string
  liveLabel?: string
  repositoryUrl?: string
  status: string
  mockup: MockupKind
  imageAlt: string
  featured: boolean
}

export const projects: Project[] = [
  {
    id: '01',
    slug: 'async-creations',
    title: 'Async Creations',
    category: 'Website Development · Creative Business Website',
    summary:
      'Website work for a creative studio, presenting its services, brand identity, portfolio and inquiry journey through a polished digital experience.',
    context:
      'Async Creations is a creative content and branding studio in Pune. Its public site covers photography, videography, drone shoots, social media and brand design.',
    contribution:
      'TODO: confirm exact scope (website build, SEO, maintenance, etc.) before publishing.',
    contributionVerified: false,
    technologies: [],
    technologiesVerified: false,
    features: [
      'Services overview across photography, video, branding and social media',
      'Portfolio preview and process sections',
      'Inquiry and contact journey',
    ],
    problem:
      'A creative studio needs a website that shows its work and services clearly and makes it easy for clients to get in touch.',
    solution:
      'A responsive website presenting the studio’s services, brand and portfolio with clear inquiry paths.',
    liveUrl: 'https://asynccreations.in/',
    liveLabel: 'Visit Website',
    status: 'Live',
    mockup: 'website',
    imageAlt: 'Illustrative mockup of a creative studio website (not an actual screenshot)',
    featured: true,
  },
  {
    id: '02',
    slug: 'arqus-crm',
    title: 'ARQUS Sports Consultancy CRM',
    category: 'CRM · Business Workflow Management',
    summary:
      'A CRM and project-management solution designed around the business workflow of a sports consultancy, connecting business operations and project-related activities.',
    context:
      'ARQUS is a Pune-based sports consultancy working on sports infrastructure development, consultation, gym setup and facility management.',
    contribution:
      'Designed and built the CRM described in the team’s project brief. TODO: confirm each member’s part and the delivered feature set.',
    contributionVerified: false,
    technologies: ['Python', 'Django', 'Django REST Framework', 'JWT', 'MySQL', 'Angular', 'Angular Material'],
    technologiesVerified: false, // From the team's earlier brief — confirm against the deployed version.
    features: [
      'Lead management',
      'Deal tracking',
      'Project management',
      'Payments and expenses',
      'Margin tracking',
    ],
    problem:
      'A consultancy needs one place to follow work from first enquiry to final profit, instead of scattered sheets and notes.',
    solution:
      'A workflow-driven CRM: Lead → Won Deal → Project → Payments & Expenses → Margin.',
    liveUrl: 'https://crm.arqussportsconsultancy.com/',
    liveLabel: 'Open CRM (login required)',
    status: 'Delivered',
    mockup: 'crm-business',
    imageAlt: 'Illustrative CRM dashboard mockup with fictional data (not the real application)',
    featured: true,
  },
  {
    id: '03',
    slug: 'jof-india-crm',
    title: 'JOF India Fitness CRM',
    category: 'Fitness CRM · Membership Management',
    summary:
      'A fitness CRM designed to support gym and fitness business operations through centralized client information and membership-related workflows.',
    context:
      'The public application is the sign-in screen for the JOF India admin panel, used for members, payments and fitness plans.',
    contribution:
      'Built the CRM described in the team’s project brief. TODO: confirm exactly which features were implemented.',
    contributionVerified: false,
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    technologiesVerified: false,
    features: [
      'Client and member management',
      'Membership management and renewals',
      'Session scheduling',
      'Trainer–client communication',
      'Fitness progress tracking',
    ],
    problem:
      'A fitness business needs member details, memberships and plans in one organized system.',
    solution:
      'A web-based CRM with authentication and member-focused workflows.',
    liveUrl: 'https://crm.jofindia.com/index.php',
    liveLabel: 'Open CRM (login required)',
    status: 'Delivered',
    mockup: 'crm-fitness',
    imageAlt: 'Illustrative fitness CRM mockup with fictional data (not the real application)',
    featured: true,
  },
]

// AI/ML projects: add only real, verified ones. Leave empty until the team supplies details.
export const aiProjects: Array<{
  title: string
  problem: string
  solution: string
  members: string[]
  stack: string[]
  status: string
  githubUrl?: string
  demoUrl?: string
}> = []
