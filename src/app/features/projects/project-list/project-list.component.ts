import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { GetProjectsUseCase } from '../../../core/application/use-cases/get-projects.use-case';
import { Project } from '../../../core/domain/entities/project.entity';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';

@Component({
  selector: 'bg-project-list',
  standalone: true,
  imports: [RouterLink, TranslatePipe, LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container">
        <h1 class="section-title">{{ 'projects.list.title' | translate }}</h1>
        <p class="section-subtitle">{{ 'projects.list.subtitle' | translate }}</p>
        <div class="projects-grid">
          @for (project of projects(); track project.id) {
            <a [routerLink]="getRoute(project)" class="project-card">
              <span class="project-card__org">{{ project.organization }}</span>
              <h2 class="project-card__title">{{ project.title | localize}}</h2>
              <p class="project-card__summary">{{ project.summary | localize }}</p>
              <span class="project-card__cta">
                {{ 'projects.readmore' | translate }} <i class="pi pi-arrow-right"></i>
              </span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 1.5rem;
    }
    .project-card {
      display: flex; flex-direction: column; gap: .875rem;
      padding: 2rem; text-decoration: none;
      background: var(--bg-surface-2, #1e293b);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      transition: border-color .2s, transform .2s;
    }
    .project-card:hover { border-color: var(--accent-primary); transform: translateY(-2px); }
    .project-card__org { font-size: .8125rem; color: var(--accent-primary); font-weight: 500; }
    .project-card__title { font-size: 1.25rem; color: var(--text-primary); }
    .project-card__summary { font-size: .9375rem; color: var(--text-muted); line-height: 1.65; flex: 1; }
    .project-card__cta { font-size: .875rem; color: var(--accent-primary); font-weight: 500; display: flex; align-items: center; gap: .375rem; }
  `],
})
export class ProjectListComponent {
  private readonly useCase = inject(GetProjectsUseCase);
  readonly projects = toSignal(this.useCase.execute(), { initialValue: [] as Project[] });

  getRoute(project: Project): string {
    const map: Record<string, string> = {
      'cancilleria-enterprise-platform': '/projects/cancilleria',
      'minsal-medical-validation': '/projects/minsal',
    };
    return map[project.slug] ?? '/projects';
  }
}
