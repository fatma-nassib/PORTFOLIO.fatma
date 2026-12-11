import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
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

import { Icon, type IconName } from '../shared/icon';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';

type ProjectFilter = ProjectCategory | 'all';

@Component({
  selector: 'app-projects',
  imports: [Icon, NgTemplateOutlet, SectionHeading, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="projects" class="page-section">
      <app-section-heading
        text="Selected"
        accent="work"
        index="04"
        eyebrow="Projects"
        subtitle="Software, data and systems work, from a final-year platform to tools used in health reporting."
      />

      <div class="flex flex-wrap items-center gap-2" role="tablist" aria-label="Project categories">
        @for (filter of filters; track filter.value) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="activeFilter() === filter.value"
            (click)="activeFilter.set(filter.value)"
            class="filter-pill group/pill inline-flex items-center gap-2 rounded-full border py-2 pl-3 pr-4 text-sm transition-[color,background-color,border-color,transform] duration-300 active:scale-[0.97]"
            [class]="
              activeFilter() === filter.value
                ? 'border-fg bg-fg text-canvas'
                : 'border-line text-muted hover:border-line-strong hover:text-fg'
            "
          >
            <app-icon [name]="filterIcon[filter.value].icon" [sizeClass]="'pill-icon h-4 w-4 ' + filterIcon[filter.value].motion" />
            {{ filter.label }}
            <span class="mono text-[10px] opacity-55">{{ count(filter.value) }}</span>
          </button>
        }
      </div>

      <!-- Keyed on the filter so switching tabs replays the stagger. -->
      <div
        #grid
        appStagger
        [staggerGap]="80"
        [staggerMax]="400"
        [attr.data-filter]="activeFilter()"
        class="flex flex-col gap-6"
      >
        @for (project of visibleProjects(); track project.title; let i = $index) {
            <!-- Editorial row; the image swaps sides on alternate rows. -->
            <article class="group grid items-center gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-14 lg:pt-14">
              <div class="relative min-w-0 lg:col-span-7" [class.lg:order-2]="i % 2 === 0">
                <div
                  class="browser sd-unveil overflow-hidden rounded-[20px] border border-line bg-surface shadow-[0_30px_60px_-40px_rgb(20_26_51/0.45)]"
                  (mouseenter)="paused.set(project.title)"
                  (mouseleave)="paused.set(null)"
                >
                  <!-- Browser chrome: traffic lights, the real address, and a load bar. -->
                  <div class="relative flex items-center gap-3 border-b border-line bg-canvas/70 px-4 py-2.5" aria-hidden="true">
                    <span class="flex gap-1.5">
                      <span class="dot h-2.5 w-2.5 rounded-full bg-line-strong/30"></span>
                      <span class="dot h-2.5 w-2.5 rounded-full bg-line-strong/30"></span>
                      <span class="dot h-2.5 w-2.5 rounded-full bg-line-strong/30"></span>
                    </span>
                    <span class="mono flex min-w-0 flex-1 items-center gap-2 truncate rounded-full bg-surface px-3 py-1 text-[10px] text-muted-soft">
                      <app-icon [name]="project.url ? 'lock' : 'server'" sizeClass="h-3 w-3 shrink-0" />
                      <span class="truncate">{{ address(project) }}</span>
                    </span>
                    <span class="load-bar absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent"></span>
                  </div>

                  <div class="shot-stage relative aspect-[16/10] overflow-hidden" (mousemove)="trackCursor($event)">
                    @if (project.images?.length) {
                      <button
                        type="button"
                        class="block h-full w-full cursor-none"
                        (click)="openLightbox(project, shotIndex(project))"
                        [attr.aria-label]="'Enlarge screenshot: ' + project.images![shotIndex(project)].alt"
                      >
                        <!-- All shots stacked; the active one fades and settles in. -->
                        @for (img of project.images; track img.src; let k = $index) {
                          <img
                            [src]="img.src"
                            [alt]="k === shotIndex(project) ? img.alt : ''"
                            loading="lazy"
                            decoding="async"
                            class="shot absolute inset-0 h-full w-full object-cover object-top"
                            [class.is-active]="k === shotIndex(project)"
                          />
                        }
                      </button>

                      <!-- Cursor bubble. -->
                      <span class="cursor-bubble mono pointer-events-none absolute left-0 top-0 z-10 grid h-20 w-20 place-items-center rounded-full bg-accent text-[10px] uppercase text-white shadow-lg" aria-hidden="true">
                        <span class="flex flex-col items-center gap-1">
                          <app-icon name="zoom-in" sizeClass="h-4 w-4" />
                          View
                        </span>
                      </span>

                      @if (project.images!.length > 1) {
                        <div class="absolute bottom-3 right-3 z-20 flex gap-1.5 rounded-full bg-black/45 px-2 py-1.5 backdrop-blur-sm">
                          @for (img of project.images; track img.src; let k = $index) {
                            <button
                              type="button"
                              (click)="setShot(project, k)"
                              class="relative h-2 overflow-hidden rounded-full transition-all duration-300"
                              [class]="k === shotIndex(project) ? 'w-6 bg-white/35' : 'w-2 bg-white/50 hover:bg-white/80'"
                              [attr.aria-label]="'Show screenshot ' + (k + 1) + ' of ' + project.images!.length"
                              [attr.aria-pressed]="k === shotIndex(project)"
                            >
                              @if (k === shotIndex(project)) {
                                @for (tick of [ticks()]; track tick) {
                                  <span
                                    class="dot-fill absolute inset-0 origin-left rounded-full bg-white"
                                    [class.is-paused]="paused() === project.title || !autoplay"
                                  ></span>
                                }
                              }
                            </button>
                          }
                        </div>
                      }
                    } @else {
                      <div
                        class="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle,var(--color-line)_1px,transparent_1px)] [background-size:18px_18px] p-6 text-center"
                        aria-hidden="true"
                      >
                        <span class="font-display text-7xl italic text-accent">{{ initials(project.title) }}</span>
                        <span class="mono text-[10px] uppercase text-muted-soft">
                          {{ project.url ? 'Screenshots coming soon' : 'Internal tool, no public preview' }}
                        </span>
                      </div>
                    }
                  </div>
                </div>
              </div>

              <div class="flex min-w-0 flex-col lg:col-span-5" [class.lg:order-1]="i % 2 === 0">
                <span class="flex flex-wrap items-center gap-3">
                  <span class="mono text-xs text-accent">{{ pad(i + 1) }} / {{ pad(visibleProjects().length) }}</span>
                  <ng-container *ngTemplateOutlet="status; context: { $implicit: project, dark: false }" />
                </span>
                <h3 class="serif mt-4 text-[clamp(38px,4vw,56px)] leading-[0.95] transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1.5">
                  {{ project.title }}
                </h3>
                <p class="mono mt-3 text-[11px] uppercase text-accent">{{ project.subtitle }}</p>
                <p class="mt-5 leading-relaxed text-muted">{{ project.description }}</p>
                <ul appStagger [staggerGap]="40" class="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
                  @for (tech of project.stack; track tech) {
                    <li class="tag mono text-[11px] text-muted">{{ tech }}</li>
                  }
                </ul>
                @if (project.parts?.length) {
                  <dl class="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2" aria-label="How the system is built">
                    @for (part of project.parts; track part.label) {
                      <div class="part-cell bg-canvas p-4 transition-colors duration-300 hover:bg-surface">
                        <dt class="mono flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] uppercase text-muted-soft">
                          {{ part.label }}
                          @if (part.mine) {
                            <span class="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-accent px-1.5 py-px text-[9px] text-canvas">
                              <app-icon name="star" sizeClass="h-2.5 w-2.5" />
                              My part
                            </span>
                          }
                        </dt>
                        <dd class="mt-1.5 text-sm font-medium leading-snug text-fg">{{ part.detail }}</dd>
                      </div>
                    }
                  </dl>
                }
                <div class="mt-7">
                  <ng-container *ngTemplateOutlet="projectLink; context: { $implicit: project, dark: false }" />
                </div>
              </div>
            </article>
        }
      </div>

      @if (visibleProjects().length === 0) {
        <p class="flex flex-col items-center gap-3 py-10 text-center text-muted-soft">
          <app-icon name="search-x" sizeClass="wiggle-once h-6 w-6 text-accent" />
          Nothing here yet. Watch this space.
        </p>
      }

      <!-- Status pill: where the project lives, read from its link. -->
      <ng-template #status let-project let-dark="dark">
        @let kind = statusOf(project);
        <span
          class="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] uppercase"
          [class]="dark ? 'border-white/15 text-white/70' : 'border-line text-muted'"
        >
          @switch (kind) {
            @case ('live') {
              <span class="relative flex h-1.5 w-1.5">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70"></span>
                <span class="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              </span>
              Live
            }
            @case ('here') {
              <app-icon name="sparkles" sizeClass="twinkle h-3 w-3 text-accent" />
              You’re looking at it
            }
            @case ('code') {
              <app-icon name="github" sizeClass="h-3 w-3" />
              Open source
            }
            @default {
              <app-icon name="lock" sizeClass="h-3 w-3" />
              Internal tool
            }
          }
        </span>
      </ng-template>

      <ng-template #projectLink let-project let-dark="dark">
        @if (project.url) {
          <a
            [href]="project.url"
            target="_blank"
            rel="noopener noreferrer"
            [class]="dark ? 'btn btn-paper group/link px-5 py-2.5 text-sm' : 'btn btn-ghost group/link px-5 py-2.5 text-sm'"
          >
            {{ project.linkLabel }}
            <app-icon
              name="arrow-up-right"
              sizeClass="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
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
        class="m-auto max-h-none max-w-none bg-transparent p-0 outline-none focus:outline-none backdrop:bg-[#0d1122]/90 backdrop:backdrop-blur-md"
        (click)="onLightboxClick($event)"
        (keydown.arrowRight)="stepLightbox(1)"
        (keydown.arrowLeft)="stepLightbox(-1)"
        (close)="lightbox.set(null)"
        aria-label="Project screenshot"
      >
        @if (lightboxShot(); as view) {
          <figure class="flex w-[min(92vw,1400px)] flex-col items-center gap-5">
            <img [src]="view.shot.src" [alt]="view.shot.alt" class="rise-in max-h-[78vh] w-auto rounded-2xl shadow-2xl" />
            <figcaption class="flex w-full flex-wrap items-center justify-between gap-4 text-sm text-white/80">
              <span>
                <span class="font-display text-2xl text-white">{{ view.project.title }}</span>
                <span class="ml-3 text-white/60">{{ view.shot.alt }}</span>
              </span>
              <span class="flex shrink-0 items-center gap-2">
                @if (view.total > 1) {
                  <button type="button" class="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-[#141a33]" (click)="stepLightbox(-1)" aria-label="Previous screenshot"><app-icon name="chevron-left" sizeClass="h-4 w-4" /></button>
                  <span class="mono px-2 text-xs tabular-nums">{{ pad(view.index + 1) }} / {{ pad(view.total) }}</span>
                  <button type="button" class="grid h-10 w-10 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-[#141a33]" (click)="stepLightbox(1)" aria-label="Next screenshot"><app-icon name="chevron-right" sizeClass="h-4 w-4" /></button>
                }
                <button type="button" class="ml-2 grid h-10 w-10 place-items-center rounded-full bg-white text-[#141a33] transition hover:bg-[#e48b5f]" (click)="closeLightbox()" aria-label="Close">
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
    if (this.autoplay) {
      const timer = setInterval(() => this.advance(), this.slideMs);
      inject(DestroyRef).onDestroy(() => clearInterval(timer));
    }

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
  protected readonly filterIcon: Record<ProjectFilter, { icon: IconName; motion: string }> = {
    all: { icon: 'layout-grid', motion: 'pill-spin' },
    web: { icon: 'globe', motion: 'pill-spin' },
    mobile: { icon: 'smartphone', motion: 'pill-wiggle' },
    data: { icon: 'chart-column', motion: 'pill-stack' },
    systems: { icon: 'server', motion: 'pill-pulse' },
  };

  /** Where a project lives, from its link: live site, this site, source, or private. */
  protected statusOf(project: Project): 'live' | 'here' | 'code' | 'internal' {
    const url = project.url ?? '';
    if (!url) return 'internal';
    if (url.includes('PORTFOLIO.fatma')) return 'here';
    if (url.includes('github.com')) return 'code';
    return 'live';
  }

  /** The address shown in the browser frame. */
  protected address(project: Project): string {
    if (!project.url) return 'localhost:4200';
    const { host, pathname } = new URL(project.url);
    return (host + pathname).replace(/\/$/, '');
  }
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

  protected count(filter: ProjectFilter): number {
    return filter === 'all'
      ? PROJECTS.length
      : PROJECTS.filter((project) =>
          (Array.isArray(project.category) ? project.category : [project.category]).includes(filter),
        ).length;
  }

  protected pad(n: number): string {
    return n < 10 ? '0' + n : String(n);
  }

  /** Which screenshot each card shows, keyed by project title. */
  private readonly shots = signal<Record<string, number>>({});

  protected shotIndex(project: Project): number {
    return this.shots()[project.title] ?? 0;
  }

  protected setShot(project: Project, index: number): void {
    this.shots.update((current) => ({ ...current, [project.title]: index }));
    this.ticks.update((n) => n + 1);
  }

  /** Slideshow: every project with several shots advances on its own. */
  private readonly slideMs = 4500;
  protected readonly autoplay =
    typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /** Project under the pointer; its slideshow holds still. */
  protected readonly paused = signal<string | null>(null);
  /** Bumped on every advance so the dot's fill animation restarts. */
  protected readonly ticks = signal(0);

  private advance(): void {
    if (this.lightbox()) return;
    const held = this.paused();
    this.shots.update((current) => {
      const next = { ...current };
      for (const project of this.visibleProjects()) {
        const total = project.images?.length ?? 0;
        if (total > 1 && project.title !== held) {
          next[project.title] = ((current[project.title] ?? 0) + 1) % total;
        }
      }
      return next;
    });
    this.ticks.update((n) => n + 1);
  }

  /** Moves the "View" bubble to the pointer, without a change-detection pass per pixel. */
  protected trackCursor(event: MouseEvent): void {
    const stage = event.currentTarget as HTMLElement;
    const box = stage.getBoundingClientRect();
    stage.style.setProperty('--mx', `${event.clientX - box.left - 40}px`);
    stage.style.setProperty('--my', `${event.clientY - box.top - 40}px`);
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
