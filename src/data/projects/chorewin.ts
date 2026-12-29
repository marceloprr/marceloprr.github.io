import type { Project } from '../../types/project';

export const chorewin: Project = {
  id: 'chorewin',
  slug: 'chorewin',
  name: 'ChoreWin',
  tagline: 'Family chore management with parent review and a structured rewards system.',
  shortDescription:
    'A family application that helps parents assign chores, review completed work, and reward children through points.',
  overview: [
    'ChoreWin is a family chore management and rewards application. Parents manage responsibilities, review submitted work, and award points; children complete assigned chores and track their progress.',
    'The product is built around separate parent and child roles, family-scoped data access, and an approval workflow so rewards stay consistent with completed work.',
  ],
  problem: [
    'Families often struggle to keep daily responsibilities visible, confirm that chores were actually completed, and apply rewards consistently.',
    'Without a shared system, chore tracking depends on memory and informal agreements that are hard to maintain.',
  ],
  solution: [
    'ChoreWin gives parents a structured place to schedule chores, validate submissions, and approve completed work before points are granted.',
    'Children interact through a child role, while family-scoped access keeps one household’s data separate from another’s.',
  ],
  categories: ['Family Management', 'Application Security', 'Backend Engineering'],
  technologies: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'Spring Data JPA'],
  technologyStack: [
    { category: 'Backend', items: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'REST APIs'] },
    { category: 'Security', items: ['Spring Security', 'JWT authentication', 'Role-based authorization'] },
    { category: 'Domain', items: ['Parent and child roles', 'Family-scoped data access', 'Chore scheduling'] },
    { category: 'Reliability', items: ['Submission validation', 'Transactional points management', 'Audit logging'] },
  ],
  features: [
    'Parent and child user roles with role-based authorization.',
    'JWT authentication for application access.',
    'Family-scoped data access so records stay inside the household.',
    'Chore scheduling and submission of completed work.',
    'Parent approval workflows before rewards are applied.',
    'Transactional points management.',
    'Audit logging of relevant application actions.',
  ],
  architecture: {
    summary: [
      'ChoreWin is a Java 21 / Spring Boot 3 application using Spring Data JPA and Spring Security.',
      'Authentication uses JWTs. Authorization distinguishes parent and child roles and restricts data to the current family.',
      'Chore submissions move through validation and parent approval. Points changes are handled transactionally, and audit logging records important actions.',
    ],
    components: [
      {
        name: 'Authentication and authorization',
        description: 'JWT authentication with role-based access for parent and child users.',
      },
      {
        name: 'Family workspace',
        description: 'Family-scoped data access for chores, submissions, and rewards.',
      },
      {
        name: 'Chore workflow',
        description: 'Scheduling, submission validation, and parent review of completed tasks.',
      },
      {
        name: 'Rewards ledger',
        description: 'Transactional points management backed by audit logging.',
      },
    ],
  },
  challenges: [
    {
      title: 'Keeping household data isolated',
      description:
        'A family application has to prevent one household from reading or changing another household’s chores and rewards. Access is scoped to the family in addition to role checks.',
    },
    {
      title: 'Applying rewards consistently',
      description:
        'Points should change only after a valid submission and parent approval. Transactional points management keeps the reward balance aligned with completed workflow steps.',
    },
  ],
  decisions: [
    {
      title: 'Role-based access with family scope',
      description:
        'Parent and child roles define what a user can do, while family-scoped queries define which records that user can see.',
    },
    {
      title: 'Approval before reward',
      description:
        'Children submit completed chores, and parents approve them. This keeps the rewards system tied to reviewed work rather than self-reported completion alone.',
    },
    {
      title: 'Auditability of sensitive actions',
      description: 'Audit logging records relevant actions so chore and points changes can be reviewed later.',
    },
  ],
  testing: [
    'Submission validation and parent approval are part of the chore workflow.',
    'Authorization rules distinguish parent and child actions.',
  ],
  repositoryVisibility: 'private',
  featured: true,
  displayOrder: 3,
  featuredOrder: 3,
  accent: 'blue',
  seo: {
    title: 'ChoreWin | Marcelo Rodrigues',
    description:
      'Case study of ChoreWin, a Java and Spring Boot family chore application with JWT authentication, role-based access, and points-based rewards.',
  },
};
