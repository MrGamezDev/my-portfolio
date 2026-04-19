/**
 * @port SkillRepository
 * Defines the contract for skill data access.
 * Implementations are injected via DI tokens — never imported directly.
 */

import { Observable } from 'rxjs';
import { Skill, SkillGroup } from '../entities/skill.entity';

export abstract class SkillRepository {
  abstract getAll(): Observable<Skill[]>;
  abstract getGrouped(): Observable<SkillGroup[]>;
}
