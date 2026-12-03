export const site = {
  name: 'Hanh Le',
  title: 'Hanh Le — Software Engineer',
  description:
    'Software engineer with a passion for cybersecurity and software testing. Full-stack projects, test automation and secure web apps.',
  tagline: 'Software engineer with a passion for cybersecurity and software testing.',
  email: 'lthhanh04@gmail.com',
  github: 'https://github.com/hhanhLeO',
  linkedin: 'https://www.linkedin.com/in/hanh-le-64548037a',
  cv: 'CV-HanhLe.pdf',
  about: [
    "I'm an aspiring software engineer who loves building modern web applications, exploring secure system design, and learning new technologies to improve both performance and user experience.",
    // TODO: one personal line — what you do outside code, or what you're learning right now.
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python'] },
  { group: 'Frontend', items: ['React', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Express', 'FastAPI', 'Flask'] },
  { group: 'Data & DevOps', items: ['PostgreSQL', 'Docker', 'Git'] },
  { group: 'Testing', items: ['Vitest', 'Playwright'] },
];

export const categoryLabels = {
  fullstack: 'Full-stack',
  testing: 'Testing',
  security: 'Security',
} as const;
