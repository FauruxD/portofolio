export const personalInfo = {
  name: 'Faru Ganzz',
  role: 'Informatics Engineering Student & Frontend Developer',
  university: 'Politeknik Negeri Cilacap',
  major: 'Teknik Informatika',
  email: 'faru@gmail.com',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/',
  intro:
    'I am an Informatics Engineering student passionate about building modern, interactive, and visually refined web experiences. I enjoy combining clean code, thoughtful design, and smooth motion to create digital products that feel both functional and memorable.',
  contactCopy: 'Interested in collaborating or discussing a project? Let\'s connect.',
}

export const aboutHighlights = [
  {
    label: 'University',
    value: personalInfo.university,
  },
  {
    label: 'Major',
    value: personalInfo.major,
  },
  {
    label: 'Interest',
    value: 'Frontend systems, interaction, and clean digital products',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
]

export const skills = [
  'HTML',
  'CSS',
  'PHP',
  'JavaScript',
  'React',
  'TypeScript',
]

export const projects = [
  {
    title: 'FaruScans',
    url: 'https://github.com/FauruxD/FaruScans',
    type: 'Web workflow',
    status: 'Repository',
    description:
      'A web-based scanning or document-related project designed to provide a structured and accessible digital workflow. Repository details can be expanded as the project evolves.',
  },
  {
    title: 'E-Voting',
    url: 'https://github.com/FauruxD/E-Voting',
    type: 'System concept',
    status: 'Repository',
    description:
      'An electronic voting system concept focused on a structured, user-friendly, and organized voting workflow.',
  },
  {
    title: 'Coming Soon Project',
    url: 'https://github.com/',
    type: 'Portofolio slot',
    status: 'Planned',
    description: 'A placeholder for future portofolio work.',
  },
  {
    title: 'Coming Soon Project',
    url: 'https://github.com/',
    type: 'Portofolio slot',
    status: 'Planned',
    description: 'A placeholder for future portofolio work.',
  },
]

export const education = [
  {
    institution: 'Politeknik Negeri Cilacap',
    level: 'Higher Education',
    major: 'Teknik Informatika',
    status: 'Student',
    period: 'To be added',
    current: true,
    summary:
      'Current academic path focused on informatics foundations, software thinking, frontend development, and modern digital product practice.',
  },
  {
    institution: 'SMA Negeri 3 Cilacap',
    level: 'Senior High School',
    major: 'Science',
    period: 'To be added',
    status: 'Completed',
    summary:
      'Science major education that strengthened analytical thinking and problem-solving foundations.',
  },
  {
    institution: 'SMP Islam Al-Irsyad Cilacap',
    level: 'Junior High School',
    period: 'To be added',
    status: 'Completed',
    summary:
      'Continued academic development through structured learning and broader school activities.',
  },
  {
    institution: 'SD Al-Irsyad 02 Cilacap',
    level: 'Elementary School',
    period: 'To be added',
    status: 'Completed',
    summary:
      'Early education foundation with a focus on discipline, basic academics, and personal development.',
  },
]

export const certificates = [
  {
    title: 'Certificate Coming Soon',
    issuer: 'To be updated',
    description:
      'Prepared space for future certificates, credential links, and verification details.',
  },
  {
    title: 'Achievement Coming Soon',
    issuer: 'To be updated',
    description:
      'Prepared space for achievements, academic milestones, and professional recognition.',
  },
]

export const socialLinks = [
  {
    label: 'Email',
    href: `mailto:${personalInfo.email}`,
  },
  {
    label: 'GitHub',
    href: personalInfo.github,
  },
  {
    label: 'LinkedIn',
    href: personalInfo.linkedin,
  },
]
