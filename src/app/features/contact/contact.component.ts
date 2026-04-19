import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

@Component({
  selector: 'bg-contact',
  standalone: true,
  imports: [ButtonModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section">
      <div class="container">
        <h1 class="section-title">{{ 'contact.title' | translate }}</h1>
        <p class="section-subtitle">{{ 'contact.subtitle' | translate }}</p>

        <div class="contact-grid">
          @for (link of contactLinks; track link.label) {
            <a [href]="link.href" target="_blank" rel="noopener noreferrer" class="contact-card">
              <i [class]="'pi ' + link.icon + ' contact-card__icon'"></i>
              <span class="contact-card__label">{{ link.label }}</span>
              <span class="contact-card__value">{{ link.value }}</span>
            </a>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .contact-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.25rem;
      max-width: 700px;
    }
    .contact-card {
      display: flex; flex-direction: column; align-items: center; gap: .875rem;
      padding: 2rem 1.5rem; text-decoration: none;
      background: var(--bg-surface-2, #1e293b);
      border: 1px solid var(--border-color); border-radius: 12px;
      text-align: center; transition: border-color .2s, transform .2s;
    }
    .contact-card:hover { border-color: var(--accent-primary); transform: translateY(-2px); }
    .contact-card__icon { font-size: 1.75rem; color: var(--accent-primary); }
    .contact-card__label { font-size: .75rem; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: var(--text-muted); }
    .contact-card__value { font-size: .9375rem; font-weight: 500; color: var(--text-primary); font-family: var(--font-mono); }
  `],
})
export class ContactComponent {
  readonly contactLinks = [
    { label: 'Email', value: 'brayan@example.com', icon: 'pi-envelope', href: 'mailto:brayan@example.com' },
    { label: 'GitHub', value: 'github.com/brayangamez', icon: 'pi-github', href: 'https://github.com' },
    { label: 'LinkedIn', value: 'linkedin.com/in/brayangamez', icon: 'pi-linkedin', href: 'https://linkedin.com' },
  ];
}
