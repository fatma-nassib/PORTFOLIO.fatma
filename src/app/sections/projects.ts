import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  Injector,
  inject,
  runInInjectionContext,
  signal,
  viewChild,
} from '@angular/core';

import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from '../data/portfolio.data';
import { NgTemplateOutlet } from '@angular/common';

import { Icon } from '../shared/icon';
import { SectionHeading } from '../shared/section-heading';
import { Spotlight } from '../shared/spotlight.directive';
import { Stagger } from '../shared/stagger.directive';

type ProjectFilter = ProjectCategory | 'all';

@Component({
  selector: 'app-projects',
  imports: [Icon, NgTemplateOutlet, SectionHeading, Stagger, Spotlight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="page-section scroll-mt-24">
      <app-section-heading text="Projects" index="04" subtitle="Selected work across software, data, and IT." />

      <div class="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Project categories">
        @for (filter of filters; track filter.value) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeFilter() === filter.value"
            (click)="activeFilter.set(filter.value)"
            class="rounded-[20px] border px-4 py-2 text-sm transition-[color,background-color,border-color,transform] duration-200 ease-[var(--ease-out-quart)] active:scale-[0.97]"
            [class]="
              activeFilter() === filter.value
                ? 'border-fg bg-fg text-canvas'
                : 'border-line-soft text-muted hover:border-line-strong hover:text-fg'
            "
          >
            {{ filter.label }}
          </button>
        }
      </div>

      <!--
        Keyed on the filter so switching tabs replays the sequence: the @for
        re-creates the cards and the stagger directive runs again over them.
      -->
      <div
        #grid
        appStagger
        [staggerGap]="60"
        [staggerMax]="420"
        [attr.data-filter]="activeFilter()"
        class="grid gap-6 md:grid-cols-2"
      >
        @for (project of visibleProjects(); track project.title) {
          @if (project.featured) {
            <!-- Featured: full width. With a screenshot, the system parts move under the story as a compact grid. -->
            @let cover = project.images?.[0];
            <article
              appSpotlight
              class="group relative grid gap-8 rounded-3xl border border-line-strong p-6 sm:p-8 md:col-span-2 lg:gap-12 lg:p-10"
              [class]="cover ? 'lg:grid-cols-[1fr_1.2fr]' : 'lg:grid-cols-[1.15fr_1fr]'"
            >
              <div class="flex flex-col">
                <span class="w-fit rounded-full bg-fg px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-canvas">
                  Featured project
                </span>
                <h3 class="mt-5 font-display text-4xl leading-none text-fg sm:text-5xl">{{ project.title }}</h3>
                <p class="mt-3 text-[11px] uppercase tracking-[0.14em] text-accent">{{ project.subtitle }}</p>
                <p class="mt-5 max-w-prose text-base leading-relaxed text-muted">{{ project.description }}</p>

                @if (cover && project.parts?.length) {
                  <dl class="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 border-t border-line-soft pt-5" aria-label="How the system is built">
                    @for (part of project.parts; track part.label) {
                      <div>
                        <dt class="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-soft">
                          {{ part.label }}
                          @if (part.mine) {
                            <span class="rounded-full bg-accent px-1.5 py-px text-[9px] tracking-[0.12em] text-canvas">My part</span>
                          }
                        </dt>
                        <dd class="mt-1 font-display text-lg leading-snug text-fg">{{ part.detail }}</dd>
                      </div>
                    }
                  </dl>
                }

                <ul class="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
                  @for (tech of project.stack; track tech) {
                    <li class="tag px-2.5 py-0.5 font-mono text-[11px] text-muted">{{ tech }}</li>
                  }
                </ul>

                <div class="mt-auto pt-8">
                  <ng-container *ngTemplateOutlet="projectLink; context: { $implicit: project }" />
                </div>
              </div>

              @if (cover) {
                <button
                  type="button"
                  class="relative self-center overflow-hidden rounded-2xl border border-line-soft cursor-zoom-in"
                  (click)="openLightbox(project, 0)"
                  [attr.aria-label]="'Enlarge screenshot: ' + cover.alt"
                >
                  <img
                    [src]="cover.src"
                    [alt]="cover.alt"
                    loading="lazy"
                    decoding="async"
                    class="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.02]"
                  />
                </button>
              } @else if (project.parts?.length) {
                <div class="rounded-2xl bg-surface p-6 sm:p-7" aria-label="How the system is built">
                  <p class="text-[10px] uppercase tracking-[0.18em] text-muted-soft">System overview</p>
                  <ol class="relative mt-6 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-line-strong">
                    @for (part of project.parts; track part.label; let i = $index) {
                      <li class="relative pl-8">
                        <span
                          class="absolute top-1.5 left-0 h-[11px] w-[11px] rounded-full border-2 border-accent bg-canvas transition-colors duration-300 group-hover:bg-accent"
                          [style.transition-delay.ms]="i * 80"
                          aria-hidden="true"
                        ></span>
                        <p class="text-[11px] uppercase tracking-[0.14em] text-muted-soft">{{ part.label }}</p>
                        <p class="mt-1 font-display text-xl leading-snug text-fg">{{ part.detail }}</p>
                      </li>
                    }
                  </ol>
                </div>
              }
            </article>
          } @else {
            <article
              appSpotlight
              class="group relative flex flex-col overflow-hidden rounded-2xl border border-line-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_24px_48px_-36px_rgba(0,0,0,0.5)]"
            >
              <!-- Media: a screenshot (click to enlarge) or a typographic stand-in. -->
              <div class="relative aspect-[16/10] overflow-hidden border-b border-line-soft bg-surface">
                @if (project.images?.length) {
                  @let shot = project.images![shotIndex(project)];
                  <button
                    type="button"
                    class="block h-full w-full cursor-zoom-in"
                    (click)="openLightbox(project, shotIndex(project))"
                    [attr.aria-label]="'Enlarge screenshot: ' + shot.alt"
                  >
                    <img
                      [src]="shot.src"
                      [alt]="shot.alt"
                      loading="lazy"
                      decoding="async"
                      class="h-full w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.03]"
                    />
                  </button>


                  @if (project.images!.length > 1) {
                    <div class="absolute right-3 bottom-3 flex gap-1.5 rounded-full bg-black/45 px-2 py-1.5 backdrop-blur-sm">
                      @for (img of project.images; track img.src; let i = $index) {
                        <button
                          type="button"
                          (click)="setShot(project, i)"
                          class="h-2 rounded-full transition-all duration-300"
                          [class]="i === shotIndex(project) ? 'w-5 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'"
                          [attr.aria-label]="'Show screenshot ' + (i + 1) + ' of ' + project.images!.length"
                          [attr.aria-pressed]="i === shotIndex(project)"
                        ></button>
                      }
                    </div>
                  }
                } @else {
                  <div
                    class="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle,var(--color-line-soft)_1px,transparent_1px)] [background-size:18px_18px] p-6 text-center"
                    aria-hidden="true"
                  >
                    <span class="font-display text-5xl text-fg/80 transition-transform duration-500 group-hover:scale-105">
                      {{ initials(project.title) }}
                    </span>
                    <span class="text-[10px] uppercase tracking-[0.18em] text-muted-soft">
                      {{ project.url ? 'Screenshots coming soon' : 'Internal tool, no public preview' }}
                    </span>
                  </div>
                }
              </div>

              <div class="flex flex-1 flex-col p-6">
                <h3 class="font-display text-2xl leading-tight text-fg">{{ project.title }}</h3>
                <p class="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-accent/90">{{ project.subtitle }}</p>
                <p class="mt-4 text-sm leading-relaxed text-muted">{{ project.description }}</p>

                <ul class="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                  @for (tech of project.stack; track tech) {
                    <li class="tag px-2 py-0.5 font-mono text-[11px] text-muted-soft">{{ tech }}</li>
                  }
                </ul>

                <div class="mt-auto pt-6">
                  <ng-container *ngTemplateOutlet="projectLink; context: { $implicit: project }" />
                </div>
              </div>
            </article>
          }
        }
      </div>

      @if (visibleProjects().length === 0) {
        <p class="py-10 text-center text-muted-soft">No projects in this category yet.</p>
      }

      <ng-template #projectLink let-project>
        @if (project.url) {
          <a
            [href]="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="link-draw inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-fg"
          >
            {{ project.linkLabel }}
            <app-icon
              name="arrow-up-right"
              sizeClass="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        } @else {
          <p class="text-sm text-muted-soft">{{ project.linkLabel }}</p>
        }
      </ng-template>

      <!-- Lightbox: native dialog gives focus trapping and Escape-to-close for free. -->
      <dialog
        #lightboxDialog
        class="m-auto max-h-none max-w-none bg-transparent p-0 outline-none focus:outline-none backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        (click)="onLightboxClick($event)"
        (keydown.arrowRight)="stepLightbox(1)"
        (keydown.arrowLeft)="stepLightbox(-1)"
        (close)="lightbox.set(null)"
        aria-label="Project screenshot"
      >
        @if (lightboxShot(); as view) {
          <figure class="flex w-[min(92vw,1400px)] flex-col items-center gap-4">
            <img [src]="view.shot.src" [alt]="view.shot.alt" class="max-h-[80vh] w-auto rounded-xl shadow-2xl" />
            <figcaption class="flex w-full items-center justify-between gap-4 text-sm text-white/80">
              <span>{{ view.project.title }}: {{ view.shot.alt }}</span>
              <span class="flex shrink-0 items-center gap-2">
                @if (view.total > 1) {
                  <button type="button" class="rounded-full border border-white/30 px-3 py-1 hover:bg-white/10" (click)="stepLightbox(-1)" aria-label="Previous screenshot">←</button>
                  <span class="tabular-nums">{{ view.index + 1 }} / {{ view.total }}</span>
                  <button type="button" class="rounded-full border border-white/30 px-3 py-1 hover:bg-white/10" (click)="stepLightbox(1)" aria-label="Next screenshot">→</button>
                }
                <button type="button" class="ml-2 rounded-full border border-white/30 p-1.5 hover:bg-white/10" (click)="closeLightbox()" aria-label="Close">
                  <app-icon name="close" sizeClass="h-4 w-4" />
                </button>
              </span>
            </figcaption>
          </figure>
        }
      </dialog>
    </section>
  `,
})
export class Projects {
  private readonly injector = inject(Injector);
  private readonly grid = viewChild<ElementRef<HTMLElement>>('grid');
  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('lightboxDialog');

  constructor() {
    // Replays the entrance after a filter switch. The directive timings are read
    // untracked, so only the filter itself triggers a run; the empty read forces
    // the cards in and the write on the next tick lets the directive fade them
    // back up in sequence.
    effect(() => {
      this.activeFilter();
      const grid = this.grid()?.nativeElement;
      if (!grid) {
        return;
      }
      grid.classList.remove('is-staggered');
      void grid.offsetHeight;
      runInInjectionContext(this.injector, () => {
        afterNextRender(() => grid.classList.add('is-staggered'));
      });
    });
  }

  protected readonly filters = PROJECT_FILTERS;
  protected readonly activeFilter = signal<ProjectFilter>('all');

  protected readonly visibleProjects = computed<readonly Project[]>(() => {
    const filter = this.activeFilter();
    return filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => {
        const categories = Array.isArray(project.category)
          ? project.category
          : [project.category];
        return categories.includes(filter);
      });
  });

  /** Which screenshot each card shows, keyed by project title. */
  private readonly shots = signal<Record<string, number>>({});

  protected shotIndex(project: Project): number {
    return this.shots()[project.title] ?? 0;
  }

  protected setShot(project: Project, index: number): void {
    this.shots.update((current) => ({ ...current, [project.title]: index }));
  }

  protected initials(title: string): string {
    return title
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0])
      .join('')
      .toUpperCase();
  }

  protected readonly lightbox = signal<{ project: Project; index: number } | null>(null);

  protected readonly lightboxShot = computed(() => {
    const state = this.lightbox();
    const images = state?.project.images;
    if (!state || !images?.length) {
      return null;
    }
    return { project: state.project, index: state.index, total: images.length, shot: images[state.index] };
  });

  protected openLightbox(project: Project, index: number): void {
    this.lightbox.set({ project, index });
    this.dialog()?.nativeElement.showModal();
  }

  protected closeLightbox(): void {
    this.dialog()?.nativeElement.close();
  }

  protected stepLightbox(step: number): void {
    const state = this.lightbox();
    const total = state?.project.images?.length ?? 0;
    if (!state || total < 2) {
      return;
    }
    const index = (state.index + step + total) % total;
    this.lightbox.set({ project: state.project, index });
    this.setShot(state.project, index);
  }

  /** Clicks on the backdrop land on the dialog itself; close on those. */
  protected onLightboxClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeLightbox();
    }
  }
}
