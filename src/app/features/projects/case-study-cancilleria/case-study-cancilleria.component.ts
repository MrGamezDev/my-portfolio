/**
 * @component CaseStudyCancilleriaComponent
 * Deep-dive case study for the Cancillería Enterprise Platform.
 * Loads project data through the use-case layer — never touches data files directly.
 */

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { TitleCasePipe } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { CardModule } from 'primeng/card';
import { TimelineModule } from 'primeng/timeline';
import { GetProjectsUseCase } from '../../../core/application/use-cases/get-projects.use-case';
import { ArchitectureDiagramComponent } from '../../../shared/components/architecture-diagram/architecture-diagram.component';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';
import { LocaleService } from '../../../shared/services/locale.service';

@Component({
  selector: 'bg-case-study-cancilleria',
  standalone: true,
  imports: [TitleCasePipe, TagModule, CardModule, TimelineModule, ArchitectureDiagramComponent, TranslatePipe, LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-study-cancilleria.component.html',
  styleUrl: './case-study-cancilleria.component.scss',
})
export class CaseStudyCancilleriaComponent {
  private readonly useCase = inject(GetProjectsUseCase);
  readonly localeService = inject(LocaleService);

  readonly project = toSignal(
    this.useCase.executeBySlug('cancilleria-enterprise-platform'),
    { initialValue: undefined }
  );
}
