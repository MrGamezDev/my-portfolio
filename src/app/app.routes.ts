/**
 * @routing Application Routes
 * Lazy-loaded routes per feature to minimize initial bundle size.
 * Each route maps to a standalone component — no NgModule wrappers.
 */

import { Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(m => m.HomeComponent),
    title: 'Brayan Gámez — Systems Engineer & Fullstack Developer',
  },
  {
    path: 'angular-journey',
    loadComponent: () =>
      import('./features/angular-journey/angular-journey.component').then(
        m => m.AngularJourneyComponent
      ),
    title: 'The Angular Journey — Brayan Gámez',
  },
  {
    path: 'projects',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/projects/project-list/project-list.component').then(
            m => m.ProjectListComponent
          ),
        title: 'Projects — Brayan Gámez',
      },
      {
        path: 'cancilleria',
        loadComponent: () =>
          import('./features/projects/case-study-cancilleria/case-study-cancilleria.component').then(
            m => m.CaseStudyCancilleriaComponent
          ),
        title: 'Case Study: Cancillería Enterprise Platform',
      },
      {
        path: 'minsal',
        loadComponent: () =>
          import('./features/projects/case-asset-management/asset-management.component').then(
            m => m.CaseStudyMinsalComponent
          ),
        title: 'Case Study: MINSAL Medical Validation System',
      },
    ],
  },
  {
    path: 'skills',
    loadComponent: () =>
      import('./features/skills/skills.component').then(m => m.SkillsComponent),
    title: 'Technical Skills — Brayan Gámez',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact — Brayan Gámez',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
