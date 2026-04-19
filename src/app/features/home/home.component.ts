/**
 * @component HomeComponent
 * Hero section + featured projects snapshot + quick skills overview.
 * All data flows through use-cases, never directly from data files.
 */

import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { GetProjectsUseCase } from '../../core/application/use-cases/get-projects.use-case';
import { Project } from '../../core/domain/entities/project.entity';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { LocalizePipe } from '../../shared/pipes/localize.pipe';

@Component({
  selector: 'bg-home',
  standalone: true,
  imports: [RouterLink, ButtonModule, CardModule, TagModule, TranslatePipe, LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly projectsUseCase = inject(GetProjectsUseCase);

  readonly featuredProjects = toSignal(
    this.projectsUseCase.executeFeatured(),
    { initialValue: [] as Project[] }
  );

  readonly techBadges = [
    { label: 'Angular 19', icon: 'pi-code' },
    { label: 'Zoneless', icon: 'pi-bolt' },
    { label: 'NestJS', icon: 'pi-server' },
    { label: 'GraphQL', icon: 'pi-sitemap' },
    { label: 'Docker', icon: 'pi-box' },
    { label: 'PostgreSQL', icon: 'pi-database' },
  ];
}
