/**
 * @use-case GetSkillsUseCase
 */

import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { SkillGroup } from '../../domain/entities/skill.entity';
import { SkillRepository } from '../../domain/repositories/skill.repository';

@Injectable()
export class GetSkillsUseCase {
  private readonly repository = inject(SkillRepository);

  executeGrouped(): Observable<SkillGroup[]> {
    return this.repository.getGrouped();
  }
}
