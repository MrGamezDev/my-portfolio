/**
 * @domain Project Entity
 * Pure domain model — zero framework dependencies.
 * Represents a professional project in Brayan Gámez's portfolio.
 *
 * Content fields (summary, problem, solution, impact) use LocalizedString
 * to support EN/ES rendering via LocalizePipe. Technical fields stay as plain
 * strings — technology names are language-agnostic proper nouns.
 */

import { LocalizedString } from './locale.entity';

export type ProjectStatus = 'production' | 'archived' | 'in-progress';
export type ProjectCategory = 'enterprise' | 'public-sector' | 'personal';

export interface TechStack {
  readonly frontend: readonly string[];
  readonly backend: readonly string[];
  readonly infrastructure: readonly string[];
  readonly databases: readonly string[];
}

export interface ArchitectureLayer {
  readonly name: string;
  readonly technology: string;
  readonly description: string;
  readonly icon: string;
}

export interface Project {
  readonly id: string;
  readonly slug: string;
  readonly title: LocalizedString;
  readonly organization: string;
  readonly role: string;
  readonly period: { readonly start: string; readonly end: string | 'present' };
  readonly status: ProjectStatus;
  readonly category: ProjectCategory;
  readonly summary: LocalizedString;
  readonly problem: LocalizedString;
  readonly solution: LocalizedString;
  readonly impact: { readonly en: readonly string[]; readonly es: readonly string[] };
  readonly techStack: TechStack;
  readonly architectureLayers: readonly ArchitectureLayer[];
  readonly isFeatured: boolean;
  readonly coverImage?: string;
}
