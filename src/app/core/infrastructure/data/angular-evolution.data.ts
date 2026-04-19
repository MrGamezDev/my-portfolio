/**
 * @infrastructure Angular Evolution static data
 * Content for "The Angular Journey" interactive section.
 */

import { EvolutionMilestone } from '../../domain/entities/angular-evolution.entity';

export const ANGULAR_EVOLUTION_DATA: readonly EvolutionMilestone[] = [
  {
    era: 'modules-era',
    version: 'Angular 15',
    year: 2022,
    title: 'The NgModule Era',
    subtitle: 'Structure through modules, reactivity through RxJS',
    description:
      'At MINSAL and early Cancillería work, the architecture relied entirely on NgModules for encapsulation and dependency injection scoping. State management was handled with RxJS BehaviorSubjects and service-based stores.',
    keyFeatures: [
      'NgModules as the primary unit of compilation and DI',
      'RxJS-driven reactivity with BehaviorSubjects as state stores',
      'Class-based services with constructor-injected dependencies',
      'RouterModule with lazy-loaded feature modules',
      'Angular Material + PrimeNG for UI components',
    ],
    tradeOffs: [
      'Verbose module declarations for every component',
      'Complex import/export chains increased cognitive overhead',
      'Change detection with Zone.js caused performance pitfalls',
      'RxJS subscription management required careful unsubscription',
    ],
    codeSnippets: [
      {
        label: 'NgModule Declaration',
        language: 'typescript',
        code: `@NgModule({
  declarations: [ProjectListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    SharedModule,
    PrimeNGModule,
  ],
  providers: [ProjectService],
})
export class ProjectsModule {}`,
      },
      {
        label: 'RxJS State Store',
        language: 'typescript',
        code: `@Injectable({ providedIn: 'root' })
export class ProjectService {
  private readonly _projects$ = new BehaviorSubject<Project[]>([]);
  readonly projects$ = this._projects$.asObservable();

  loadProjects(): void {
    this.http.get<Project[]>('/api/projects')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(data => this._projects$.next(data));
  }
}`,
      },
    ],
    isCurrentEra: false,
  },
  {
    era: 'standalone-era',
    version: 'Angular 17–19',
    year: 2023,
    title: 'The Standalone Era',
    subtitle: 'Signals-first reactivity, zero NgModule overhead',
    description:
      'Migrated to fully standalone components at Cancillería. Adopted Angular Signals as the primary reactivity primitive, replacing BehaviorSubjects. The result was dramatically simpler code with better IDE inference and fine-grained change detection.',
    keyFeatures: [
      'Standalone components — no module declarations required',
      'Angular Signals (signal(), computed(), effect()) as state primitives',
      'inject() function replacing constructor injection',
      'Deferred loading with @defer blocks for critical performance paths',
      'New control flow syntax (@if, @for, @switch) replacing structural directives',
    ],
    tradeOffs: [
      'Signals are synchronous — async patterns require toSignal() wrapper',
      'Team migration from RxJS mental model required training investment',
      'Some third-party libraries still expect NgModule-based setup',
    ],
    codeSnippets: [
      {
        label: 'Standalone + Signals',
        language: 'typescript',
        code: `@Component({
  selector: 'bg-project-list',
  standalone: true,
  imports: [CommonModule, CardModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './project-list.component.html',
})
export class ProjectListComponent {
  private readonly projectUseCase = inject(GetProjectsUseCase);

  readonly projects = toSignal(
    this.projectUseCase.execute(),
    { initialValue: [] }
  );

  readonly featured = computed(() =>
    this.projects().filter(p => p.isFeatured)
  );
}`,
      },
      {
        label: '@defer Block',
        language: 'html',
        code: `@defer (on viewport) {
  <bg-architecture-diagram [project]="project()" />
} @placeholder {
  <p-skeleton height="320px" />
} @loading {
  <p-progressSpinner />
}`,
      },
    ],
    isCurrentEra: false,
  },
  {
    era: 'zoneless-era',
    version: 'Angular 19–21',
    year: 2024,
    title: 'The Zoneless Era',
    subtitle: 'Experimental — total control over change detection',
    description:
      'Experimenting with provideExperimentalZonelessChangeDetection() in this portfolio project. Removing Zone.js eliminates the invisible monkey-patching of browser APIs, reduces bundle size, and forces explicit change detection through Signals — the final step toward a fully reactive, predictable architecture.',
    keyFeatures: [
      'provideExperimentalZonelessChangeDetection() — no Zone.js overhead',
      'All reactivity explicit via Signals (no implicit CD triggers)',
      'Smaller bundle: ~10kB saving from removing zone.js polyfill',
      'Better performance in high-frequency update scenarios',
      'Resource API (resource(), httpResource()) for async signal state',
    ],
    tradeOffs: [
      'Still experimental — not recommended for large production apps yet',
      'Third-party libraries using Zone.js primitives may break',
      'setTimeout/setInterval no longer trigger change detection automatically',
      'Requires discipline: every state mutation must go through a Signal',
    ],
    codeSnippets: [
      {
        label: 'Zoneless AppConfig',
        language: 'typescript',
        code: `export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(), // No Zone.js
    provideRouter(APP_ROUTES, withViewTransitions()),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: { preset: MyDashboardPreset, options: { darkModeSelector: '.dark' } },
    }),
  ],
};`,
      },
      {
        label: 'Resource API (v19+)',
        language: 'typescript',
        code: `export class ProjectDetailComponent {
  private readonly slug = input.required<string>();

  // Reactive HTTP call tied to a Signal input
  readonly projectResource = httpResource(
    () => \`/api/projects/\${this.slug()}\`
  );

  readonly project = this.projectResource.value;
  readonly isLoading = this.projectResource.isLoading;
}`,
      },
    ],
    isCurrentEra: true,
  },
];
