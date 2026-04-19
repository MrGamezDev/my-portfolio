/**
 * @use-case GetProjectsUseCase
 * Application layer: orchestrates domain repositories.
 * Single Responsibility — only knows how to retrieve projects.
 * Has zero knowledge of Angular components or UI concerns.
 */

import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Project } from '../../domain/entities/project.entity';
import { ProjectRepository } from '../../domain/repositories/project.repository';

@Injectable()
export class GetProjectsUseCase {
  private readonly repository = inject(ProjectRepository);

  execute(): Observable<Project[]> {
    return this.repository.getAll();
  }

  executeFeatured(): Observable<Project[]> {
    return this.repository.getFeatured();
  }

  executeBySlug(slug: string): Observable<Project | undefined> {
    return this.repository.getBySlug(slug);
  }
}
