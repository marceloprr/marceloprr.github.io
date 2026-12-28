export type SkillCategoryIcon = 'backend' | 'distributed' | 'database' | 'cloud' | 'ai' | 'frontend';

export interface SkillCategory {
  name: string;
  icon: SkillCategoryIcon;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    name: 'Backend Engineering',
    icon: 'backend',
    skills: ['C#', '.NET', 'ASP.NET Core', 'Java', 'Spring Boot', 'REST APIs', 'Entity Framework'],
  },
  {
    name: 'Distributed Systems',
    icon: 'distributed',
    skills: [
      'Microservices',
      'Event-Driven Architecture',
      'Kafka',
      'RabbitMQ',
      'Azure Service Bus',
      'Asynchronous Processing',
    ],
  },
  {
    name: 'Databases',
    icon: 'database',
    skills: ['SQL Server', 'PostgreSQL', 'Oracle', 'MongoDB', 'Redis'],
  },
  {
    name: 'Cloud & DevOps',
    icon: 'cloud',
    skills: ['Azure', 'AWS', 'Docker', 'Git', 'GitHub Actions', 'CI/CD'],
  },
  {
    name: 'AI & Automation',
    icon: 'ai',
    skills: [
      'OpenAI integrations',
      'AI-assisted development',
      'Cursor',
      'GitHub Copilot',
      'Workflow automation',
      'AI service integration',
    ],
  },
  {
    name: 'Frontend',
    icon: 'frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
];
