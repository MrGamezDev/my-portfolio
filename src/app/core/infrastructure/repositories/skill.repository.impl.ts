/**
 * @adapter InMemorySkillRepository
 */

import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Skill, SkillGroup } from '../../domain/entities/skill.entity';
import { SkillRepository } from '../../domain/repositories/skill.repository';
import { SKILLS_DATA, SKILL_GROUPS_DATA } from '../data/skills.data';

@Injectable()
export class InMemorySkillRepository extends SkillRepository {
  override getAll(): Observable<Skill[]> {
    return of([...SKILLS_DATA]);
  }

  override getGrouped(): Observable<SkillGroup[]> {
    return of([...SKILL_GROUPS_DATA]);
  }
}
