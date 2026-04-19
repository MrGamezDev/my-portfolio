/**
 * @service LocaleService
 * Single source of truth for the active locale.
 * Exposes a writable Signal — components never mutate state directly.
 *
 * SRP: knows current locale + translates keys. Nothing else.
 */

import { Injectable, signal } from '@angular/core';
import { Locale, LocalizedString } from '../../core/domain/entities/locale.entity';
import { EN } from '../../core/infrastructure/data/translations/en';
import { ES } from '../../core/infrastructure/data/translations/es';

const DICTIONARIES: Record<Locale, Record<string, string>> = { en: EN, es: ES };
const STORAGE_KEY = 'portfolio_locale';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  readonly locale = signal<Locale>(this._loadSaved());

  /** Translate a UI key (dot-notation). Returns the key itself if not found. */
  t(key: string): string {
    return DICTIONARIES[this.locale()][key] ?? key;
  }

  /** Resolve a LocalizedString to the current locale's value. */
  localize(value: LocalizedString): string {
    return value[this.locale()];
  }

  toggle(): void {
    const next: Locale = this.locale() === 'en' ? 'es' : 'en';
    this.locale.set(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch { /* SSR / private mode */ }
  }

  private _loadSaved(): Locale {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'es') return saved;
    } catch { /* SSR / private mode */ }
    return 'en';
  }
}
