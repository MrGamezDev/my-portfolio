/**
 * @port AngularEvolutionRepository
 * Contract for retrieving Angular journey milestones.
 */

import { Observable } from 'rxjs';
import { EvolutionMilestone } from '../entities/angular-evolution.entity';

export abstract class AngularEvolutionRepository {
  abstract getMilestones(): Observable<EvolutionMilestone[]>;
}
