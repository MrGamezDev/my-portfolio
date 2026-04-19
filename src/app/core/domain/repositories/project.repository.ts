/**
 * @port ProjectRepository
 * Defines the contract (interface) for project data access.
 * Following the Dependency Inversion Principle: high-level modules
 * depend on this abstraction, not on concrete implementations.
 */

import { Observable } from 'rxjs';
import { Project } from '../entities/project.entity';

export abstract class ProjectRepository {
  abstract getAll(): Observable<Project[]>;
  abstract getById(id: string): Observable<Project | undefined>;
  abstract getBySlug(slug: string): Observable<Project | undefined>;
  abstract getFeatured(): Observable<Project[]>;
}
