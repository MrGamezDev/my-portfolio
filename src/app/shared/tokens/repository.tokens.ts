/**
 * @tokens DI Repository Tokens
 * Central registry of providers binding ports to adapters.
 * Import this array into appConfig providers — never import adapters directly in components.
 */

import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ProjectRepository } from '../../core/domain/repositories/project.repository';
import { SkillRepository } from '../../core/domain/repositories/skill.repository';
import { AngularEvolutionRepository } from '../../core/domain/repositories/angular-evolution.repository';
import { InMemoryProjectRepository } from '../../core/infrastructure/repositories/project.repository.impl';
import { InMemorySkillRepository } from '../../core/infrastructure/repositories/skill.repository.impl';
import { InMemoryAngularEvolutionRepository } from '../../core/infrastructure/repositories/angular-evolution.repository.impl';
import { GetProjectsUseCase } from '../../core/application/use-cases/get-projects.use-case';
import { GetSkillsUseCase } from '../../core/application/use-cases/get-skills.use-case';
import { GetAngularEvolutionUseCase } from '../../core/application/use-cases/get-angular-evolution.use-case';

export function providePortfolioCore(): EnvironmentProviders {
  return makeEnvironmentProviders([
    // Bind ports (abstracts) to adapters (concretes)
    { provide: ProjectRepository, useClass: InMemoryProjectRepository },
    { provide: SkillRepository, useClass: InMemorySkillRepository },
    { provide: AngularEvolutionRepository, useClass: InMemoryAngularEvolutionRepository },
    // Register use-cases
    GetProjectsUseCase,
    GetSkillsUseCase,
    GetAngularEvolutionUseCase,
  ]);
}
