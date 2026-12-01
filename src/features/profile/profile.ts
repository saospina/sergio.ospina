export const displayName = 'Antonio Ospina';

// Current role and location. The headline and the JSON-LD Person both read these.
export const currentRole = { title: 'Frontend Tech Lead', company: 'EPAM Systems' } as const;
export const homeLocation = { city: 'Medellín', country: 'Colombia', countryCode: 'CO' } as const;

export const description =
  'Frontend Tech Lead at EPAM Systems. React, Next.js, and React Native for airline booking and payments.';

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/antonio-ospina/' },
  { label: 'GitHub', href: 'https://github.com/saospina' },
] as const;

export const whatsapp = {
  label: 'Message me on WhatsApp',
  handle: 'ospinasa.music',
  href: 'https://wa.me/ospinasa.music',
} as const;

// The PDF lives in public/; bump `updated` whenever the file changes.
export const cv = {
  label: 'Download CV',
  path: 'cv/antonio-ospina-cv.pdf',
  fileName: 'Antonio-Ospina-CV.pdf',
  updated: 'Nov 2026',
} as const;

export type ProfileLink = (typeof links)[number];

// The hero CTA links straight to LinkedIn, the first entry in links.
export const linkedIn: ProfileLink = links[0];

export type ExperienceRole = {
  title: string;
  period?: string;
  note?: string;
  points: string[];
};

export type ExperienceJob = {
  company: string;
  meta: string;
  roles: ExperienceRole[];
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type EducationItem = {
  school: string;
  credential: string;
  period: string;
};

// A short case study: what made it hard, what I did, and what came of it.
export type WorkItem = {
  title: string;
  context: string;
  challenge: string;
  approach: string;
  outcome: string;
  link?: { label: string; href: string };
};

export type ProfileSection = {
  id: 'about' | 'skills' | 'experience' | 'projects' | 'interests' | 'contact';
  title: string;
  shortDescription: string;
  body?: string;
  points?: string[];
  stringIndex: number;
  navLabel: string;
  note: string;
};

export const headline = `${currentRole.title} · ${currentRole.company} · ${homeLocation.city}, ${homeLocation.country}`;

export const pageTitle = 'Antonio Ospina — Frontend Tech Lead (React, Next.js)';

export const tagline =
  'I lead frontend engineering for Copa Airlines’ booking and payments platform. 10+ years in software, from QA automation to tech leadership.';

export const guitarCaption = 'This is my résumé. Each string opens a section: pluck one, or just scroll.';

export const experience: ExperienceJob[] = [
  {
    company: 'EPAM Systems',
    meta: 'Colombia · Mar 2020 – Present',
    roles: [
      {
        title: 'Frontend Tech Lead',
        period: 'Jan 2026 – Present',
        points: [
          'Lead the frontend team for Copa Airlines’ booking and payments platform on React, Redux, and Next.js.',
          'Set coding standards, run reviews, and manage technical debt across the codebase.',
          'Mentor developers; two have grown into senior roles.',
          'Plan sprints and unblock the team as the technical point of contact.',
          'Evaluate AI developer tooling, including agentic coding and MCP integrations.',
        ],
      },
      {
        title: 'Frontend Developer',
        period: 'Feb 2021 – Jan 2026',
        points: [
          'Shipped Uplift, PayPal, PSE, SafetyPay, and card payments in the Copa Airlines booking flow on React, Redux, and Next.js.',
          'Reviewed code, guided architecture, and kept the platform scalable as the team grew.',
        ],
      },
      {
        title: 'Quality Assurance Engineer',
        period: 'Mar 2020 – Feb 2021',
        note: 'Joined through S4N, later part of EPAM.',
        points: [
          'Built Cypress and Cucumber suites for React applications.',
          'Worked across the delivery lifecycle, then moved into frontend after leading within the QA group.',
        ],
      },
    ],
  },
  {
    company: 'Yuxi Global',
    meta: 'Medellín · Nov 2017 – Mar 2020',
    roles: [
      {
        title: 'Quality Assurance Engineer',
        points: [
          'Tested Angular frontends and backend services with Postman, Git, SQL, Jira, and TestRail.',
          'Supported clients including Apex and IQVIA.',
        ],
      },
    ],
  },
  {
    company: 'Tata Consultancy Services',
    meta: 'Medellín · Jan 2016 – Nov 2017',
    roles: [
      {
        title: 'Quality Assurance Engineer',
        points: [
          'Led a certification team for banking systems on IBM applications.',
          'Worked with SQL, RPG, Jira, and Quality Center.',
        ],
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'React Native', 'Redux', 'TypeScript', 'JavaScript'],
  },
  {
    label: 'Quality',
    items: ['Cypress', 'Cucumber', 'SQL', 'Requirements engineering'],
  },
  {
    label: 'Practice',
    items: ['Architecture', 'Code review', 'Mentoring', 'Git'],
  },
];

export const education: EducationItem[] = [
  {
    school: 'Uniremington',
    credential: 'Engineer’s degree, Systems Engineering',
    period: '2016',
  },
  {
    school: 'Colombo Americano',
    credential: 'Teaching English as a Second or Foreign Language',
    period: '2018 – 2020',
  },
];

// Experience says what and when; these say how and why. No outcome metrics
// are published yet: TODO(metric) marks where a real number would go.
export const selectedWork: WorkItem[] = [
  {
    title: 'Payments in the Copa Airlines booking flow',
    context: 'EPAM Systems · Frontend Developer · React, Redux, Next.js',
    challenge:
      'Travelers pay in very different ways: card, PayPal, pay-over-time with Uplift, bank transfer with PSE, and cash or online banking with SafetyPay. Each provider has its own flow, and all of them had to fit one booking checkout.',
    approach:
      'I integrated each provider into the existing React, Redux, and Next.js checkout, reviewed the code around it, and helped keep the architecture scalable as the team grew.',
    // TODO(metric): checkout conversion or payment error rate before/after, markets covered.
    outcome: 'All five payment methods are live in the same booking checkout.',
  },
  {
    title: 'Growing the frontend team',
    context: 'EPAM Systems · Frontend Tech Lead',
    challenge:
      'A growing team on a large booking and payments codebase needs shared standards, so quality does not depend on who wrote the code.',
    approach:
      'I set the coding standards, run code reviews, manage technical debt, plan sprints, and mentor developers.',
    // TODO(metric): team size, review turnaround, onboarding time.
    outcome: 'Two engineers I mentored have grown into senior roles.',
  },
  {
    title: 'This site',
    context: 'Personal project · Astro, TypeScript, Web Audio, GSAP',
    challenge: 'A résumé people remember that a recruiter can still read in under a minute.',
    approach:
      'A static Astro page with no UI framework. An SVG guitar is the navigation, and its sound is synthesized, optional, and never autoplays. Every section works by keyboard and screen reader, and each pull request must pass a typecheck and Lighthouse budgets before it ships.',
    outcome: 'Lighthouse on mobile: 0.98 performance, 1.0 accessibility, 1.0 SEO, with about 35 KB of JavaScript (gzipped).',
    link: { label: 'Source on GitHub', href: 'https://github.com/saospina/sergio.ospina' },
  },
];

export const certifications = [
  'Learning the OWASP Top 10',
  'Foundational JavaScript Security',
  'OWASP Top 10: Injection and Broken Authentication',
  'Seguridad web esencial',
  'React: de cero a experto (Hooks y MERN)',
];

export const sections: ProfileSection[] = [
  {
    id: 'about',
    title: 'About Me',
    navLabel: 'About',
    note: 'D3',
    shortDescription: 'Frontend Tech Lead at EPAM Systems, in Medellín.',
    points: [
      'My work is the decisions around the product: architecture, coding standards, code review, and technical debt.',
      'I came to frontend from quality assurance, automating tests and certifying banking systems, and I still build with that bias.',
      'I work in English and Spanish.',
    ],
    stringIndex: 1,
  },
  {
    id: 'experience',
    title: 'Experience',
    navLabel: 'Experience',
    note: 'A2',
    shortDescription: 'Six years at EPAM: QA Engineer, then Frontend Developer, now Frontend Tech Lead.',
    stringIndex: 2,
  },
  {
    id: 'skills',
    title: 'Skills',
    navLabel: 'Skills',
    note: 'E2',
    shortDescription: 'React, Next.js, React Native, and TypeScript.',
    body: 'Frontend, quality, and practice.',
    stringIndex: 3,
  },
  {
    id: 'projects',
    title: 'Selected Work',
    navLabel: 'Work',
    note: 'G3',
    shortDescription: 'Three case studies: the problem, what I did, and the result.',
    stringIndex: 4,
  },
  {
    id: 'interests',
    title: 'Off the Clock',
    navLabel: 'Hobby',
    note: 'B3',
    shortDescription: 'Why there is a guitar on my résumé.',
    body: 'I play guitar. It is my hobby, so I built this résumé around one: each string opens a section.\n\nThe page is still a résumé first. Everything works without sound, and you can read it top to bottom without touching a string.',
    stringIndex: 5,
  },
  {
    id: 'contact',
    title: 'Contact',
    navLabel: 'Contact',
    note: 'E4',
    shortDescription: 'LinkedIn, WhatsApp, or GitHub, or download my CV.',
    body: 'LinkedIn is the best place for roles and introductions. For a quick message, use WhatsApp.',
    stringIndex: 6,
  },
];

export function getDefaultSection(): ProfileSection {
  const about = sections.find((section) => section.id === 'about');
  if (!about) {
    throw new Error('Missing about section');
  }
  return about;
}

export function getSectionByStringIndex(stringIndex: number): ProfileSection | undefined {
  return sections.find((section) => section.stringIndex === stringIndex);
}
