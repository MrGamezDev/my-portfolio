/**
 * @adapter InMemoryAngularEvolutionRepository
 */

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EvolutionMilestone } from '../../domain/entities/angular-evolution.entity';
import { AngularEvolutionRepository } from '../../domain/repositories/angular-evolution.repository';
import { ANGULAR_EVOLUTION_DATA } from '../data/angular-evolution.data';

@Injectable()
export class InMemoryAngularEvolutionRepository extends AngularEvolutionRepository {
  override getMilestones(): Observable<EvolutionMilestone[]> {
    return of([...ANGULAR_EVOLUTION_DATA]);
  }
}
