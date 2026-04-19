/**
 * @use-case GetAngularEvolutionUseCase
 */

import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EvolutionMilestone } from '../../domain/entities/angular-evolution.entity';
import { AngularEvolutionRepository } from '../../domain/repositories/angular-evolution.repository';

@Injectable()
export class GetAngularEvolutionUseCase {
  private readonly repository = inject(AngularEvolutionRepository);

  execute(): Observable<EvolutionMilestone[]> {
    return this.repository.getMilestones();
  }
}
