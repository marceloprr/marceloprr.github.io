/**
 * Content for the Engineering Impact section. Cards render in the order listed here;
 * six cards fill the three-column and two-column grids evenly.
 *
 * Use verified, vendor-neutral achievements only. Leave out employer, internal product,
 * third-party vendor, and proprietary system names.
 */
export type AchievementIcon = 'experience' | 'performance' | 'workflow' | 'distributed' | 'ai' | 'realtime';

export interface Achievement {
  /** Prominent metric or short headline. */
  headline: string;
  title: string;
  description: string;
  /** Technology or engineering expertise tags. */
  tags: string[];
  icon: AchievementIcon;
}

export const achievements: Achievement[] = [
  {
    headline: '20+ Years',
    title: 'Enterprise Software Engineering',
    description:
      'Two decades of experience designing, developing, and modernizing mission-critical applications across financial services and healthcare.',
    tags: ['C#/.NET', 'Distributed Systems', 'Cloud Computing', 'Enterprise Architecture'],
    icon: 'experience',
  },
  {
    headline: '96%',
    title: 'API Performance Improvement',
    description:
      'Reduced API response times from 18 seconds to 700 milliseconds through caching strategies, database query optimization, and backend processing improvements.',
    tags: ['Performance Engineering', 'Caching', 'SQL Optimization'],
    icon: 'performance',
  },
  {
    headline: 'Minutes → Milliseconds',
    title: 'Critical Workflow Optimization',
    description:
      'Redesigned critical backend workflows to eliminate processing bottlenecks, significantly improve response times, and deliver a better real-time user experience.',
    tags: ['Backend Engineering', 'Database Optimization', 'Scalability'],
    icon: 'workflow',
  },
  {
    headline: 'Active-Active',
    title: 'Distributed System Modernization',
    description:
      'Redesigned database polling workflows into an event-driven architecture using asynchronous messaging, reducing database overhead and enabling highly available application deployments.',
    tags: ['Event-Driven Architecture', 'Message Queues', 'High Availability'],
    icon: 'distributed',
  },
  {
    headline: 'AI-Powered',
    title: 'Intelligent Enterprise Solutions',
    description:
      'Integrated conversational AI and voice-based interactions into enterprise applications, connecting intelligent agents with existing backend services and complex business workflows.',
    tags: ['Generative AI', 'Voice AI', 'API Integration', 'Workflow Automation'],
    icon: 'ai',
  },
  {
    headline: 'Real-Time',
    title: 'Connected Systems and Integration',
    description:
      'Developed real-time communication and connected device integrations, enabling immediate notifications, telemetry processing, and automated responses across distributed applications.',
    tags: ['Real-Time Messaging', 'Device Integration', 'Cloud Services', 'Event Processing'],
    icon: 'realtime',
  },
];
