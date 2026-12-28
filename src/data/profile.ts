export interface Highlight {
  value: string;
  label: string;
  /** Optional context, such as the employer where the result was achieved. */
  context?: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  focusAreas: string[];
  introduction: string;
  location: {
    city: string;
    region: string;
    country: string;
    countryCode: string;
    display: string;
  };
  workAuthorization: {
    status: string;
    sponsorship: string;
    summary: string;
  };
  availability: string;
  about: string[];
  highlights: Highlight[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  assets: {
    /** Path inside `public/`. The initials placeholder is shown if the file is missing. */
    photo: string;
    /** Intrinsic size of the photo in pixels. */
    photoSize: { width: number; height: number };
    /** Path inside `public/`. Resume actions are hidden if the file is missing. */
    resume: string;
  };
  seo: {
    siteUrl: string;
    title: string;
    description: string;
    ogImage: string;
    ogImageAlt: string;
  };
}

export const profile: Profile = {
  name: 'Marcelo Rodrigues',
  initials: 'MR',
  title: 'Senior Software Engineer',
  focusAreas: ['Backend Engineering', 'Distributed Systems', 'Cloud', 'AI Integration'],
  introduction:
    "I'm a Senior Software Engineer based in Orlando, Florida, with over 20 years of experience building reliable, scalable, and high-performance software across financial services and healthcare.",
  location: {
    city: 'Orlando',
    region: 'Florida',
    country: 'USA',
    countryCode: 'US',
    display: 'Orlando, Florida, USA',
  },
  workAuthorization: {
    status: 'U.S. Permanent Resident',
    sponsorship: 'No employment sponsorship required',
    summary: 'U.S. Permanent Resident — No sponsorship required',
  },
  availability: 'Available for professional opportunities',
  about: [
    "I'm a software engineer with over two decades of experience designing, developing, and maintaining enterprise applications.",
    "Throughout my career, I've worked on mission-critical financial and healthcare platforms, focusing on backend engineering, distributed systems, application modernization, and performance optimization.",
    'My background combines hands-on software development with technical leadership and experience delivering complex solutions in regulated environments.',
    'Today, I continue to explore modern backend technologies, cloud architecture, AI integration, and AI-assisted software engineering through professional and personal projects.',
  ],
  highlights: [
    {
      value: '20+ Years',
      label: 'Software Engineering Experience',
      context: 'Financial services and healthcare',
    },
    {
      value: '85%',
      label: 'System Performance Improvement',
      context: 'Banco Safra',
    },
    {
      value: '75%',
      label: 'Operational Error Reduction',
      context: 'Banco Safra',
    },
    {
      value: 'Milliseconds',
      label: 'Critical Operations Previously Taking Minutes',
    },
  ],
  contact: {
    email: 'marceloprr@gmail.com',
    linkedin: 'https://www.linkedin.com/in/marcelo-prr/',
    github: 'https://github.com/marceloprr',
  },
  assets: {
    photo: 'images/profile.jpg',
    photoSize: { width: 200, height: 200 },
    resume: 'resumes/marcelo-rodrigues-resume.pdf',
  },
  seo: {
    siteUrl: 'https://marceloprr.github.io',
    title: 'Marcelo Rodrigues | Senior Software Engineer',
    description:
      'Senior Software Engineer based in Orlando, Florida, with over 20 years of experience in C#/.NET, backend engineering, distributed systems, cloud architecture, and AI integration.',
    ogImage: 'og-image.png',
    ogImageAlt: 'Marcelo Rodrigues, Senior Software Engineer',
  },
};
