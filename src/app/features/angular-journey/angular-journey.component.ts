/**
 * @component AngularJourneyComponent
 * "The Angular Journey" — interactive timeline showing the evolution
 * from NgModule/RxJS (v15) → Standalone/Signals (v17-19) → Zoneless (v19-21).
 *
 * Uses a Signal to track the active milestone (no zone.js needed).
 */

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { GetAngularEvolutionUseCase } from '../../core/application/use-cases/get-angular-evolution.use-case';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { EvolutionMilestone } from '../../core/domain/entities/angular-evolution.entity';

@Component({
  selector: 'bg-angular-journey',
  standalone: true,
  imports: [TabsModule, TagModule, CardModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './angular-journey.component.html',
  styleUrl: './angular-journey.component.scss',
})
export class AngularJourneyComponent {
  private readonly useCase = inject(GetAngularEvolutionUseCase);

  readonly milestones = toSignal(
    this.useCase.execute(),
    { initialValue: [] as EvolutionMilestone[] }
  );

  readonly activeIndex = signal(0);

  readonly activeMilestone = computed<EvolutionMilestone | undefined>(
    () => this.milestones()[this.activeIndex()]
  );

  readonly activeSnippetIndex = signal(0);

  readonly activeSnippet = computed(() => {
    const milestone = this.activeMilestone();
    if (!milestone) return undefined;
    return milestone.codeSnippets[this.activeSnippetIndex()];
  });

  selectMilestone(index: number): void {
    this.activeIndex.set(index);
    this.activeSnippetIndex.set(0);
  }

  selectSnippet(index: number): void {
    this.activeSnippetIndex.set(index);
  }
}
