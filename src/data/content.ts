export const principles = [
  { title: 'Build With Purpose', text: 'Understand the problem before choosing the solution.' },
  { title: 'Keep Learning', text: 'Explore new technologies and apply them to meaningful projects.' },
  { title: 'Work Together', text: 'Share ideas, communicate clearly, and collaborate throughout the development process.' },
]

export const services = [
  {
    icon: 'Globe',
    title: 'Website Development',
    text: 'Responsive websites for businesses, personal brands, startups and organizations.',
    tags: ['Business sites', 'Landing pages', 'Portfolios'],
    type: 'Website Development',
  },
  {
    icon: 'Layers',
    title: 'Full-Stack Web Applications',
    text: 'Functional apps with a frontend, backend, database and authentication.',
    tags: ['Custom apps', 'Backend', 'Database', 'Auth'],
    type: 'Full-Stack Web Application',
  },
  {
    icon: 'Workflow',
    title: 'Custom CRM & Business Systems',
    text: 'Systems that help a business organize clients, leads, memberships and operations.',
    tags: ['Leads & deals', 'Members', 'Dashboards'],
    type: 'CRM / Business System',
  },
  {
    icon: 'Cpu',
    title: 'AI / Machine Learning',
    text: 'Practical AI/ML applications and prototypes, scoped to what your problem needs.',
    tags: ['Computer vision', 'Data analysis', 'ML web apps'],
    type: 'AI / Machine Learning',
  },
  {
    icon: 'Search',
    title: 'SEO & Digital Growth',
    text: 'Improving the technical quality, structure and discoverability of your website.',
    tags: ['On-page SEO', 'Technical SEO', 'Metadata'],
    type: 'SEO / Website Optimization',
  },
  {
    icon: 'Wrench',
    title: 'Optimization & Support',
    text: 'Improving existing websites and resolving technical issues.',
    tags: ['UI fixes', 'Bug fixing', 'Performance'],
    type: 'Maintenance / Improvements',
  },
]

// Only technologies the team confirms. Trim this list to what you can confidently explain.
export const techGroups = [
  { group: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Django', 'Angular'] },
  { group: 'Backend & Databases', items: ['Python', 'Django REST Framework', 'MySQL', 'SQL', 'REST APIs'] },
  { group: 'AI / Machine Learning', items: ['Python'] }, // TODO: add PyTorch, TensorFlow, scikit-learn, YOLO etc. only if confirmed
  { group: 'Tools', items: ['Git', 'GitHub'] },
  { group: 'SEO & Optimization', items: ['Technical SEO', 'On-page SEO', 'Content optimization'] },
]

export const seoAreas = [
  { title: 'Technical optimization', text: 'Performance, crawlability, indexing checks and clean markup.' },
  { title: 'On-page SEO & structure', text: 'Metadata, headings and content structured for people and search engines.' },
  { title: 'AI-search visibility', text: 'GEO-related improvements where they fit the project.' },
]

export const process = [
  { n: '01', title: 'Understand', text: 'Discuss the idea, problem, audience, requirements and expected outcome.' },
  { n: '02', title: 'Plan', text: 'Define scope, features, timeline, technology choices and deliverables.' },
  { n: '03', title: 'Build', text: 'Develop in manageable stages, sharing progress and gathering feedback.' },
  { n: '04', title: 'Test & Refine', text: 'Check the work, fix issues and refine within the agreed scope.' },
  { n: '05', title: 'Deliver', text: 'Hand over, explain how to use it, and agree on any ongoing support.' },
]

export const expectations = [
  'Clear communication',
  'Collaborative development',
  'Thoughtful problem-solving',
  'Transparent project scope',
  'Regular progress updates',
  'A focus on delivering useful solutions',
]

export const projectTypes = [
  'Website Development',
  'Full-Stack Web Application',
  'CRM / Business System',
  'AI / Machine Learning',
  'SEO / Website Optimization',
  'Maintenance / Improvements',
  'Other',
]
