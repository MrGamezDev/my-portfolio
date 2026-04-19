/**
 * @domain Angular Evolution Entity
 * Models the progression of Angular practices adopted over time.
 * Used by the "The Angular Journey" interactive section.
 */

export type AngularEra = 'modules-era' | 'standalone-era' | 'zoneless-era';

export interface CodeSnippet {
  readonly label: string;
  readonly language: 'typescript' | 'html';
  readonly code: string;
}

export interface EvolutionMilestone {
  readonly era: AngularEra;
  readonly version: string;
  readonly year: number;
  readonly title: string;
  readonly subtitle: string;
  readonly description: string;
  readonly keyFeatures: readonly string[];
  readonly tradeOffs: readonly string[];
  readonly codeSnippets: readonly CodeSnippet[];
  readonly isCurrentEra: boolean;
}
