/**
 * @component ArchitectureDiagramComponent
 * Renders an interactive, animated layer diagram for a given project's architecture.
 *
 * Receives project data via Signal input — fully reactive, no Zone.js.
 * Each layer is rendered as a styled node; arrows are CSS pseudo-elements.
 *
 * SRP: This component's sole responsibility is visualizing ArchitectureLayer[].
 */

import {
  ChangeDetectionStrategy,
  Component,
  input,
  signal,
} from '@angular/core';
import { ArchitectureLayer } from '../../../core/domain/entities/project.entity';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'bg-architecture-diagram',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="arch-diagram">
      <div class="arch-diagram__title">
        <i class="pi pi-sitemap"></i>
        {{ 'arch.title' | translate }}
      </div>

      <div class="arch-diagram__flow">
        @for (layer of layers(); track layer.name; let i = $index; let last = $last) {
          <!-- Layer Node -->
          <button
            class="arch-node"
            [class.arch-node--active]="activeLayer() === i"
            (click)="setActive(i)"
            [attr.aria-expanded]="activeLayer() === i"
          >
            <div class="arch-node__icon">
              <i [class]="'pi ' + layer.icon"></i>
            </div>
            <div class="arch-node__body">
              <span class="arch-node__name">{{ layer.name }}</span>
              <span class="arch-node__tech">{{ layer.technology }}</span>
            </div>
            <div class="arch-node__index">{{ i + 1 }}</div>
          </button>

          <!-- Description tooltip -->
          @if (activeLayer() === i) {
            <div class="arch-node__desc" role="region" [attr.aria-label]="layer.name + ' details'">
              {{ layer.description }}
            </div>
          }

          <!-- Arrow connector (not after last) -->
          @if (!last) {
            <div class="arch-arrow" aria-hidden="true">
              <div class="arch-arrow__line"></div>
              <div class="arch-arrow__head"></div>
            </div>
          }
        }
      </div>

      <!-- Legend -->
      <p class="arch-diagram__hint">
        <i class="pi pi-info-circle"></i>
        {{ 'arch.hint' | translate }}
      </p>
    </div>
  `,
  styleUrl: './architecture-diagram.component.scss',
})
export class ArchitectureDiagramComponent {
  readonly layers = input.required<readonly ArchitectureLayer[]>();

  readonly activeLayer = signal<number | null>(null);

  setActive(index: number): void {
    this.activeLayer.update(current => (current === index ? null : index));
  }
}
