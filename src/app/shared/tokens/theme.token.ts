/**
 * @token ThemeToken
 * Provides the current theme as a typed injectable value.
 * Components read this signal to react to theme changes without coupling to a service.
 */

import { InjectionToken, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

export const THEME_SIGNAL = signal<Theme>('dark');

export const THEME_TOKEN = new InjectionToken<typeof THEME_SIGNAL>('THEME_SIGNAL', {
  providedIn: 'root',
  factory: () => THEME_SIGNAL,
});

export const DASHBOARD_THEME = {
  provide: THEME_TOKEN,
  useValue: THEME_SIGNAL,
};
