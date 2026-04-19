/**
 * @config ApplicationConfig — Zoneless Angular 19
 *
 * Key decisions:
 * - provideExperimentalZonelessChangeDetection(): removes Zone.js monkey-patching.
 *   All change detection is explicit, triggered by Signal mutations only.
 * - provideRouter with withViewTransitions(): native browser View Transitions API
 *   for smooth route animations — no extra animation library needed.
 * - provideAnimationsAsync(): lazy-loads BrowserAnimationsModule only when needed.
 * - providePrimeNG(): applies the custom dark dashboard theme at bootstrap time.
 * - providePortfolioCore(): wires all domain ports to their concrete adapters (DIP).
 */

import {
  ApplicationConfig,
  provideExperimentalZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, withViewTransitions, withInMemoryScrolling } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';

import { APP_ROUTES } from './app.routes';
import { providePortfolioCore } from './shared/tokens/repository.tokens';
import { DASHBOARD_THEME } from './shared/tokens/theme.token';

export const appConfig: ApplicationConfig = {
  providers: [
    // ─── Zoneless Change Detection ──────────────────────────────────────────
    provideExperimentalZonelessChangeDetection(),

    // ─── Router ─────────────────────────────────────────────────────────────
    provideRouter(
      APP_ROUTES,
      withViewTransitions(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top' })
    ),

    // ─── HTTP (fetch-based, not XHR) ─────────────────────────────────────────
    provideHttpClient(withFetch()),

    // ─── Animations (async = lazy-loaded) ────────────────────────────────────
    provideAnimationsAsync(),

    // ─── PrimeNG with custom dark dashboard theme ─────────────────────────────
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          darkModeSelector: '.dark',
          cssLayer: {
            name: 'primeng',
            order: 'tailwind-base, primeng, tailwind-utilities',
          },
        },
      },
      ripple: true,
    }),

    // ─── Clean Architecture: ports → adapters + use-cases ────────────────────
    providePortfolioCore(),

    // ─── Theme token ─────────────────────────────────────────────────────────
    DASHBOARD_THEME,
  ],
};
