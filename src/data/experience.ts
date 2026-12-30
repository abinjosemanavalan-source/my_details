export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  duration: string;
  description: string;
  accent: 'blue' | 'violet';
}

export interface EducationItem {
  id: string;
  title: string;
  institution: string;
  period: string;
  detail: string;
  status: string;
  type: 'degree' | 'training';
}

export const EXPERIENCE_SUMMARY = '6 months of combined internship experience';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'jezt',
    role: 'Software Developer Intern',
    company: 'JezT',
    period: 'January 2026 – March 2026',
    duration: '3 months',
    description:
      'Practical exposure to software development and programming workflows.',
    accent: 'blue',
  },
  {
    id: 'fox-trading',
    role: 'Machine Learning Intern',
    company: 'Fox Trading',
    period: 'April 2026 – June 2026',
    duration: '3 months',
    description:
      'Machine learning and applied AI development.',
    accent: 'violet',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Srinivas University, Institute of Computer Science & Information Sciences',
    period: '2023 – 2026',
    detail: 'Specialization: Artificial Intelligence, Machine Learning, Robotics & IoT.',
    status: 'Coursework completed, with pending subjects remaining to be cleared.',
    type: 'degree',
  },
  {
    id: 'evolve',
    title: 'Embedded Systems & Robotics Training',
    institution: 'Evolve',
    period: '6-month practical programme',
    detail: 'Covering embedded programming, microcontrollers, electronics and robotics.',
    status: 'Currently in progress',
    type: 'training',
  },
];

export const CERTIFICATE_CATEGORIES = [
  'Technical learning certificates',
  'Internship certificates',
  'Hackathon participation',
  'Professional development achievements',
] as const;