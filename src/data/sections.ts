export interface SectionCopy {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export const sections = {
  home: { id: 'home', eyebrow: 'Home', title: 'Home' },
  impact: {
    id: 'impact',
    eyebrow: 'Achievements',
    title: 'Engineering Impact',
    description:
      'Selected achievements demonstrating my experience in performance optimization, distributed systems, artificial intelligence, and enterprise software engineering.',
  },
  about: { id: 'about', eyebrow: 'About', title: 'Engineering for systems that matter' },
  experience: { id: 'experience', eyebrow: 'Experience', title: 'Professional experience' },
  skills: { id: 'skills', eyebrow: 'Skills', title: 'Technical expertise' },
  projects: {
    id: 'projects',
    eyebrow: 'Projects',
    title: 'Featured projects',
    description: 'Selected personal products and engineering case studies.',
  },
  education: { id: 'education', eyebrow: 'Education', title: 'Academic background' },
  contact: {
    id: 'contact',
    eyebrow: 'Contact',
    title: "Let's connect",
    description:
      'Reach out directly by email or on LinkedIn to discuss engineering opportunities and professional connections.',
  },
} satisfies Record<string, SectionCopy>;

export const navigation = [
  { id: sections.home.id, label: 'Home' },
  { id: sections.about.id, label: 'About' },
  { id: sections.experience.id, label: 'Experience' },
  { id: sections.skills.id, label: 'Skills' },
  { id: sections.projects.id, label: 'Projects' },
  { id: sections.contact.id, label: 'Contact' },
];

export const navigationIds = navigation.map((item) => item.id);
