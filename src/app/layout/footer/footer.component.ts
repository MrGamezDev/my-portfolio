import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'bg-footer',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="site-footer">
      <div class="footer-container">
        <span class="footer-text">{{ 'footer.built' | translate }}</span>
        <span class="footer-mono">
          &copy; {{ year }} Brayan Gámez
        </span>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      border-top: 1px solid var(--surface-border);
      background: var(--surface-card);
    }
    .footer-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 1.25rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .footer-text {
      font-size: 0.8125rem;
      color: var(--text-color-secondary);
    }
    .footer-mono {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8125rem;
      color: var(--text-color-secondary);
    }
  `],
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
