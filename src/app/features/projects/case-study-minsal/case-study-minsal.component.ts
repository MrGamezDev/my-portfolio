/**
 * @component CaseStudyMinsalComponent
 * Deep-dive case study for the MINSAL Medical Validation System.
 * Highlights the Node.js state-machine workflow built with Sequelize.
 */

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { LocalizePipe } from '../../../shared/pipes/localize.pipe';
import { LocaleService } from '../../../shared/services/locale.service';
import { GetProjectsUseCase } from '../../../core/application/use-cases/get-projects.use-case';
import { ArchitectureDiagramComponent } from '../../../shared/components/architecture-diagram/architecture-diagram.component';

interface WorkflowState {
  label: string;
  icon: string;
  type: 'initial' | 'process' | 'review' | 'terminal';
}

@Component({
  selector: 'bg-case-study-minsal',
  standalone: true,
  imports: [TitleCasePipe, ArchitectureDiagramComponent, TranslatePipe, LocalizePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './case-study-minsal.component.html',
  styleUrl: './case-study-minsal.component.scss',
})
export class CaseStudyMinsalComponent {
  private readonly useCase = inject(GetProjectsUseCase);
  readonly localeService = inject(LocaleService);

  readonly project = toSignal(
    this.useCase.executeBySlug('minsal-medical-validation'),
    { initialValue: undefined }
  );

  readonly workflowStates: readonly WorkflowState[] = [
    { label: 'Submitted', icon: 'pi-upload', type: 'initial' },
    { label: 'Doc Check', icon: 'pi-file-check', type: 'process' },
    { label: 'Technical Review', icon: 'pi-search', type: 'review' },
    { label: 'Committee', icon: 'pi-users', type: 'review' },
    { label: 'Approved', icon: 'pi-verified', type: 'terminal' },
  ];
}
