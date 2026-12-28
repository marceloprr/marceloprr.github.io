export interface Experience {
  company: string;
  role: string;
  start: string;
  /** Use "Present" for a current position. */
  end: string;
  location: string;
  highlights: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    company: 'Andor Health',
    role: 'Senior Software Engineer',
    start: 'June 2026',
    end: 'Present',
    location: 'Orlando, Florida, USA',
    highlights: [
      'Develop backend services and REST APIs for virtual healthcare platforms.',
      'Optimize critical application and database workflows.',
      'Design real-time messaging and notification solutions.',
      'Integrate connected medical devices and external platforms.',
      'Contribute to AI-driven healthcare and support solutions.',
    ],
    technologies: ['C#', '.NET', 'Azure', 'SQL Server', 'Entity Framework', 'Azure Service Bus', 'React'],
  },
  {
    company: 'Banco Safra',
    role: 'Senior Software Engineer / Technical Lead',
    start: 'May 2021',
    end: 'April 2026',
    location: 'São Paulo, Brazil',
    highlights: [
      'Developed enterprise investment and asset management platforms.',
      'Modernized legacy systems into distributed and event-driven architectures.',
      'Improved system performance by 85%.',
      'Reduced operational errors by 75%.',
      'Designed asynchronous processing and scalable database solutions.',
    ],
    technologies: ['C#', '.NET', 'Kafka', 'RabbitMQ', 'SQL Server', 'MongoDB', 'Redis', 'Azure', 'AWS'],
  },
  {
    company: 'Itaú Unibanco',
    role: 'Software Engineering and Technical Leadership',
    start: 'December 2005',
    end: 'May 2021',
    location: 'São Paulo, Brazil',
    highlights: [
      'Developed mission-critical financial and investment platforms.',
      'Worked on brokerage, custody, settlement, and fund processing systems.',
      'Reduced financial messaging errors by 81%.',
      'Coordinated engineering teams while supporting technical delivery.',
      'Improved application reliability and production observability.',
    ],
    technologies: ['C#', '.NET', 'Java', 'SQL Server', 'Oracle', 'REST APIs', 'Splunk', 'Kibana'],
  },
];
