/**
 * @pipe LocalizePipe
 * Resolves a `LocalizedString` object to the active locale's string value.
 * Usage: {{ project.summary | localize }}
 *
 * ISP: separate pipe from TranslatePipe — different input types, different contract.
 */

import { inject, Pipe, PipeTransform } from '@angular/core';
import { LocalizedString } from '../../core/domain/entities/locale.entity';
import { LocaleService } from '../services/locale.service';

@Pipe({
  name: 'localize',
  standalone: true,
  pure: false,
})
export class LocalizePipe implements PipeTransform {
  private readonly localeService = inject(LocaleService);

  transform(value: LocalizedString | string): string {
    if (typeof value === 'string') return value;
    return this.localeService.localize(value);
  }
}
