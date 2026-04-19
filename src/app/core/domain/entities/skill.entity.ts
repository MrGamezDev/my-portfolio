/**
 * @domain Skill Entity
 * Pure domain model — zero framework dependencies.
 */

export type SkillLevel = 'expert' | 'advanced' | 'intermediate' | 'learning';
export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'infrastructure'
  | 'database'
  | 'devops'
  | 'architecture';

export interface Skill {
  readonly id: string;
  readonly name: string;
  readonly category: SkillCategory;
  readonly level: SkillLevel;
  readonly proficiency: number; // 0-100
  readonly yearsOfExperience: number;
  readonly icon: string;
  readonly tags: readonly string[];
}

export interface SkillGroup {
  readonly category: SkillCategory;
  readonly label: string;
  readonly icon: string;
  readonly skills: readonly Skill[];
}
