import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ProgressBarModule } from 'primeng/progressbar';
import { GetSkillsUseCase } from '../../core/application/use-cases/get-skills.use-case';
import { SkillGroup } from '../../core/domain/entities/skill.entity';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'bg-skills',
  standalone: true,
  imports: [ProgressBarModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container">
        <h1 class="section-title">{{ 'skills.title' | translate }}</h1>
        <p class="section-subtitle">{{ 'skills.subtitle' | translate }}</p>

        <div class="skills-grid">
          @for (group of skillGroups(); track group.category) {
            <div class="skill-group">
              <h2 class="skill-group__title">
                <i [class]="group.icon"></i>
                {{ 'skills.category.' + group.category | translate }}
              </h2>
              <div class="skill-list">
                @for (skill of group.skills; track skill.id) {
                  <div class="skill-item">
                    <div class="skill-item__header">
                      <span class="skill-item__name">{{ skill.name }}</span>
                      <span class="skill-item__level" [attr.data-level]="skill.level">
                        {{ 'skills.level.' + skill.level | translate }}
                      </span>
                    </div>
                    <p-progressBar
                      [value]="skill.proficiency"
                      [showValue]="false"
                      styleClass="skill-bar"
                    />
                    <span class="skill-item__years">{{ skill.yearsOfExperience }}{{ 'skills.years' | translate }}</span>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 2rem;
    }
    .skill-group {
      background: var(--bg-surface-2, #1e293b);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
    }
    .skill-group__title {
      display: flex; align-items: center; gap: .625rem;
      font-size: 1rem; margin-bottom: 1.25rem;
      color: var(--accent-primary);
    }
    .skill-list { display: flex; flex-direction: column; gap: 1rem; }
    .skill-item__header { display: flex; justify-content: space-between; margin-bottom: .375rem; }
    .skill-item__name { font-size: .9375rem; font-weight: 500; }
    .skill-item__years { font-size: .75rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: .25rem; display: block; }
    .skill-item__level {
      font-size: .75rem; padding: .125rem .5rem; border-radius: 9999px;
      font-weight: 600; text-transform: capitalize;
    }
    .skill-item__level[data-level="expert"]       { background: rgba(52,211,153,.1);  color: var(--accent-green); }
    .skill-item__level[data-level="advanced"]     { background: rgba(129,140,248,.1); color: var(--accent-primary); }
    .skill-item__level[data-level="intermediate"] { background: rgba(251,191,36,.1);  color: var(--accent-amber); }
    .skill-item__level[data-level="learning"]     { background: rgba(148,163,184,.1); color: var(--text-muted); }
  `],
})
export class SkillsComponent {
  private readonly useCase = inject(GetSkillsUseCase);
  readonly skillGroups = toSignal(this.useCase.executeGrouped(), { initialValue: [] as SkillGroup[] });
}
