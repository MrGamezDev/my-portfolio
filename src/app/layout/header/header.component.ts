/**
 * @component HeaderComponent
 * Shell navigation. Reads theme signal to toggle icon.
 * Uses ChangeDetectionStrategy.OnPush — safe because all state is Signal-based.
 */

import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { THEME_TOKEN } from '../../shared/tokens/theme.token';
import { LocaleService } from '../../shared/services/locale.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'bg-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ButtonModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="site-header">
      <nav class="nav-container">
        <!-- Brand -->
        <a routerLink="/" class="brand">
          <span class="brand-icon">BG</span>
          <span class="brand-text">Brayan Gámez</span>
        </a>

        <!-- Navigation Links -->
        <ul class="nav-links">
          @for (item of navItems; track item.route) {
            <li>
              <a
                [routerLink]="item.route"
                routerLinkActive="active"
                [routerLinkActiveOptions]="{ exact: item.route === '/' }"
                class="nav-link"
              >
                <i [class]="'pi ' + item.icon"></i>
                {{ item.label | translate }}
              </a>
            </li>
          }
        </ul>

        <!-- Controls: Language + Theme -->
        <div class="header-controls">
          <!-- Language Toggle -->
          <button
            class="lang-toggle"
            (click)="toggleLocale()"
            [attr.aria-label]="'Switch to ' + (localeService.locale() === 'en' ? 'Spanish' : 'English')"
          >
            <span class="lang-toggle__flag">{{ localeService.locale() === 'en' ? '🇬🇧' : '🇸🇻' }}</span>
            <span class="lang-toggle__label">{{ localeService.locale() === 'en' ? 'ES' : 'EN' }}</span>
          </button>

          <!-- Theme Toggle -->
          <p-button
            [icon]="theme() === 'dark' ? 'pi pi-sun' : 'pi pi-moon'"
            [rounded]="true"
            [text]="true"
            severity="secondary"
            (onClick)="toggleTheme()"
            [ariaLabel]="'Switch to ' + (theme() === 'dark' ? 'light' : 'dark') + ' mode'"
          />
        </div>
      </nav>
    </header>
  `,
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly theme = inject(THEME_TOKEN);
  readonly localeService = inject(LocaleService);

  readonly navItems: readonly NavItem[] = [
    { label: 'nav.home',    route: '/',               icon: 'pi-home' },
    { label: 'nav.journey', route: '/angular-journey', icon: 'pi-code' },
    { label: 'nav.projects',route: '/projects',        icon: 'pi-briefcase' },
    { label: 'nav.skills',  route: '/skills',          icon: 'pi-chart-bar' },
    { label: 'nav.contact', route: '/contact',         icon: 'pi-envelope' },
  ];

  toggleTheme(): void {
    this.theme.update(t => (t === 'dark' ? 'light' : 'dark'));
  }

  toggleLocale(): void {
    this.localeService.toggle();
  }
}
