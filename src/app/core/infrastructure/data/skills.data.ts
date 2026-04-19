/**
 * @infrastructure Static skills data
 */

import { Skill, SkillGroup } from '../../domain/entities/skill.entity';

export const SKILLS_DATA: readonly Skill[] = [
  // Frontend
  { id: 'angular', name: 'Angular', category: 'frontend', level: 'expert', proficiency: 92, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/angular', tags: ['v15', 'v17', 'v19', 'Signals', 'Standalone', 'Zoneless'] },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', level: 'expert', proficiency: 90, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/typescript', tags: ['strict mode', 'generics', 'decorators'] },
  { id: 'rxjs', name: 'RxJS', category: 'frontend', level: 'advanced', proficiency: 82, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/reactivex', tags: ['operators', 'subjects', 'signals interop'] },
  { id: 'primeng', name: 'PrimeNG', category: 'frontend', level: 'advanced', proficiency: 85, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/primevue', tags: ['v17', 'v19', 'theming'] },
  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'backend', level: 'advanced', proficiency: 80, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/nodedotjs', tags: ['Express', 'NestJS'] },
  { id: 'nestjs', name: 'NestJS', category: 'backend', level: 'advanced', proficiency: 78, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/nestjs', tags: ['DI', 'modules', 'guards'] },
  { id: 'graphql', name: 'GraphQL', category: 'backend', level: 'advanced', proficiency: 75, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/graphql', tags: ['Hasura', 'Apollo', 'subscriptions'] },
  // Infrastructure
  { id: 'docker', name: 'Docker', category: 'infrastructure', level: 'advanced', proficiency: 80, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/docker', tags: ['Compose', 'volumes', 'networking'] },
  { id: 'nginx', name: 'Nginx', category: 'infrastructure', level: 'intermediate', proficiency: 70, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/nginx', tags: ['reverse proxy', 'SSL', 'load balance'] },
  { id: 'linux', name: 'Linux', category: 'infrastructure', level: 'intermediate', proficiency: 68, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/linux', tags: ['Ubuntu', 'bash', 'systemd'] },
  // Databases
  { id: 'postgresql', name: 'PostgreSQL', category: 'database', level: 'advanced', proficiency: 80, yearsOfExperience: 3, icon: 'https://cdn.simpleicons.org/postgresql', tags: ['RLS', 'migrations', 'indexing'] },
  { id: 'sequelize', name: 'Sequelize', category: 'database', level: 'advanced', proficiency: 78, yearsOfExperience: 2, icon: 'https://cdn.simpleicons.org/sequelize', tags: ['ORM', 'migrations', 'hooks'] },
  // Architecture
  { id: 'clean-arch', name: 'Clean Architecture', category: 'architecture', level: 'advanced', proficiency: 82, yearsOfExperience: 2, icon: 'pi pi-sitemap', tags: ['DDD', 'ports & adapters', 'SOLID'] },
  { id: 'keycloak', name: 'Keycloak', category: 'infrastructure', level: 'intermediate', proficiency: 70, yearsOfExperience: 1, icon: 'https://cdn.simpleicons.org/keycloak', tags: ['OIDC', 'OAuth2', 'IAM', 'JWT'] },
];

export const SKILL_GROUPS_DATA: readonly SkillGroup[] = [
  {
    category: 'frontend',
    label: 'Frontend',
    icon: 'pi pi-desktop',
    skills: SKILLS_DATA.filter(s => s.category === 'frontend'),
  },
  {
    category: 'backend',
    label: 'Backend',
    icon: 'pi pi-server',
    skills: SKILLS_DATA.filter(s => s.category === 'backend'),
  },
  {
    category: 'infrastructure',
    label: 'Infrastructure & DevOps',
    icon: 'pi pi-cloud',
    skills: SKILLS_DATA.filter(s => s.category === 'infrastructure'),
  },
  {
    category: 'database',
    label: 'Databases',
    icon: 'pi pi-database',
    skills: SKILLS_DATA.filter(s => s.category === 'database'),
  },
  {
    category: 'architecture',
    label: 'Architecture',
    icon: 'pi pi-sitemap',
    skills: SKILLS_DATA.filter(s => s.category === 'architecture'),
  },
];
