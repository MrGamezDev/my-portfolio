/**
 * @adapter InMemoryProjectRepository
 * Concrete implementation of the ProjectRepository port.
 * Uses static in-memory data. Swap this class to switch to HTTP without
 * touching any use-case or component (Dependency Inversion Principle).
 */

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Project } from '../../domain/entities/project.entity';
import { ProjectRepository } from '../../domain/repositories/project.repository';
import { PROJECTS_DATA } from '../data/projects.data';

@Injectable()
export class InMemoryProjectRepository extends ProjectRepository {
  private readonly projects: readonly Project[] = PROJECTS_DATA;

  override getAll(): Observable<Project[]> {
    return of([...this.projects]);
  }

  override getById(id: string): Observable<Project | undefined> {
    return of(this.projects.find(p => p.id === id));
  }

  override getBySlug(slug: string): Observable<Project | undefined> {
    return of(this.projects.find(p => p.slug === slug));
  }

  override getFeatured(): Observable<Project[]> {
    return of(this.projects.filter(p => p.isFeatured));
  }
}
