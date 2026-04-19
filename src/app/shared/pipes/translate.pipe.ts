/**
 * @pipe TranslatePipe
 * Resolves a dot-notation key to the active locale's string.
 * Usage: {{ 'nav.home' | translate }}
 *
 * `pure: false` required because the locale Signal changes externally
 * without changing the key input. Angular's change detection must re-run.
 * In Zoneless mode, Signal-driven updates handle this correctly.
 */

import { inject, Pipe, PipeTransform } from '@angular/core';
import { LocaleService } from '../services/locale.service';

@Pipe({
  name: 'translate',
  standalone: true,
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private readonly locale = inject(LocaleService);

  transform(key: string): string {
    return this.locale.t(key);
  }
}
