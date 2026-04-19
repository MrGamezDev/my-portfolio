# Brayan Gámez — Professional Portfolio

> Systems Engineer & Fullstack Developer | Angular 19 (Zoneless) | Clean Architecture | SOLID

---

## Overview

This is the source code for the professional portfolio of **Brayan Gámez**, a Systems Engineer and Fullstack Developer with 3+ years of experience delivering production-grade systems for the Salvadoran public sector (MINSAL, Ministerio de Relaciones Exteriores).

The codebase is intentionally designed to serve a dual purpose: to present professional case studies, and to demonstrate advanced Angular engineering practices through its own implementation.

---

## Engineering Principles

This project strictly adheres to the following patterns. Every architectural decision is justified below.

### SOLID in Angular 19

| Principle | Implementation |
|---|---|
| **S** — Single Responsibility | Each component has one job. `HeaderComponent` handles navigation and theme toggling. `ArchitectureDiagramComponent` renders layer visualizations. No component mixes data fetching with rendering logic. |
| **O** — Open/Closed | `ProjectRepository` is abstract. Adding a new data source (HTTP, GraphQL) requires creating a new class, not modifying existing use-cases or components. |
| **L** — Liskov Substitution | `InMemoryProjectRepository extends ProjectRepository`. Any consumer of `ProjectRepository` works identically regardless of the concrete adapter injected. |
| **I** — Interface Segregation | `ProjectRepository`, `SkillRepository`, and `AngularEvolutionRepository` are separate abstracts. Components inject only the use-case they need. |
| **D** — Dependency Inversion | Use-cases depend on abstract repository classes (ports), not on concrete implementations. DI wiring lives exclusively in `providePortfolioCore()`. |

---

## Architecture

```
src/app/
├── core/
│   ├── domain/
│   │   ├── entities/          # Pure TypeScript models — no Angular imports
│   │   └── repositories/      # Abstract classes (ports) — DIP boundary
│   ├── application/
│   │   └── use-cases/         # Business logic — no UI, no HTTP, no DOM
│   └── infrastructure/
│       ├── data/              # Static in-memory data (swappable for HTTP)
│       └── repositories/      # Concrete adapters implementing the ports
├── shared/
│   ├── components/            # Reusable UI components (e.g. ArchitectureDiagram)
│   └── tokens/                # DI tokens, provider factories, theme signal
├── features/                  # Lazy-loaded page components (SPA routes)
│   ├── home/
│   ├── angular-journey/       # "The Angular Journey" interactive timeline
│   ├── projects/
│   │   ├── project-list/
│   │   ├── case-study-cancilleria/
│   │   └── case-study-minsal/
│   ├── skills/
│   └── contact/
└── layout/
    ├── header/
    └── footer/
```

### Data Flow (Dependency Rule)

```
UI Component
    │  inject(UseCase)
    ▼
Use-Case (application layer)
    │  inject(AbstractRepository)
    ▼
Abstract Repository (domain port)         ← DI boundary
    │  resolved at runtime via DI
    ▼
Concrete Repository Adapter (infrastructure)
    │
    ▼
Static Data / HTTP / GraphQL
```

The **Dependency Rule** is strictly enforced: inner layers (domain, application) have zero knowledge of outer layers (infrastructure, UI).

---

## Angular 19 — Zoneless Setup

```typescript
// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(), // ← No Zone.js
    provideRouter(APP_ROUTES, withViewTransitions()),
    provideAnimationsAsync(),
    providePrimeNG({ theme: { preset: Aura } }),
    providePortfolioCore(),                       // ← Ports wired to adapters
  ],
};
```

**What this means:**
- `zone.js` is **not imported** in `main.ts`.
- All change detection is explicit — triggered exclusively by Angular Signals.
- `ChangeDetectionStrategy.OnPush` is enforced on every component via `angular.json` schematics defaults.
- `toSignal()` bridges RxJS observables (from use-cases) into the Signal graph seamlessly.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Angular 19.2 (Standalone, Signals, Zoneless) |
| UI Library | PrimeNG 19 + Aura Theme |
| Language | TypeScript 5.7 (strict mode) |
| Styling | SCSS + CSS Custom Properties |
| Routing | Angular Router with lazy loading + View Transitions API |
| State | Angular Signals (signal, computed, effect, toSignal) |
| HTTP | Angular HttpClient (fetch-based via withFetch()) |
| Icons | PrimeIcons 7 |
| Fonts | JetBrains Mono (code), Inter (UI) |

---

## Project Setup

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

```bash
npm install
```

### Development Server

```bash
npm start
# → http://localhost:4200
```

### Production Build

```bash
npm run build:prod
# Output: dist/brayan-gamez-portfolio/
```

---

## Featured Case Studies

### Cancillería — Enterprise HR & Asset Management Platform
**Stack:** Angular 17 · Hasura GraphQL · Keycloak IAM · PostgreSQL · Docker · Nginx

Unified platform replacing dispersed Excel-based systems. Deployed on-premises using Docker Compose behind an Nginx reverse proxy, with role-based access control managed by Keycloak (OIDC/OAuth2). Hasura auto-generates a GraphQL API with row-level security enforced by JWT claims.

### MINSAL — Medical Document Validation System
**Stack:** Node.js · Express · Sequelize ORM · PostgreSQL · Redis · Angular 15

State-machine-based workflow engine for multi-stage document validation. Reduced average processing time from 3 weeks to 4 business days with full audit trail for every state transition.

---

## License

MIT — See [LICENSE](LICENSE)

---

*Built with Angular 19 (Zoneless) · Clean Architecture · SOLID principles*
