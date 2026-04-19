/**
 * @component AppComponent
 * Root shell component. Responsibilities:
 * 1. Apply theme class to <html> element reactively via Signals.
 * 2. Render the shell layout (header + router-outlet + footer).
 * 3. Nothing else — SRP.
 */

import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  OnInit,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { THEME_TOKEN } from './shared/tokens/theme.token';

@Component({
  selector: 'bg-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <bg-header />
    <main class="main-content">
      <router-outlet />
    </main>
    <bg-footer />
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .main-content {
      flex: 1;
    }
  `],
})
export class AppComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly theme = inject(THEME_TOKEN);

  constructor() {
    effect(() => {
      const html = this.document.documentElement;
      if (this.theme() === 'dark') {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
    });
  }

  ngOnInit(): void {
    // Apply initial theme class synchronously before first render
    this.document.documentElement.classList.add('dark');
  }
}
