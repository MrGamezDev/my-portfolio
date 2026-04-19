/**
 * @entrypoint main.ts
 * Bootstraps the application WITHOUT zone.js.
 * Zone.js is intentionally excluded — all change detection
 * is driven by Angular Signals (provideExperimentalZonelessChangeDetection).
 *
 * Note: 'zone.js' import is absent — this is the Zoneless setup.
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, appConfig).catch(err => console.error(err));
