import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, output, signal } from '@angular/core';

import { CERTIFICATIONS, EXPERIENCE, IMAGES, PROFILE, PROJECTS } from '../data/portfolio.data';
import { Icon, type IconName } from '../shared/icon';
import { Magnetic } from '../shared/magnetic.directive';

interface Hat {
  id: string;
  label: string;
  icon: IconName;
  motion: string;
  line: string;
  proof: readonly { text: string; id: string }[];
}

/** The three things I do, one "hat" at a time. */
const HATS: readonly Hat[] = [
  {
    id: 'dev',
    label: 'Developer',
    icon: 'code',
    motion: 'chip-twist',
    line: 'I build web and mobile apps that feel easy to use, from the first screen to the server behind it.',
    proof: [
      { text: 'Rishfy', id: 'projects' },
      { text: 'DHIS2', id: 'experience' },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    icon: 'shield-check',
    motion: 'tile-pulse',
    line: 'I test software and hunt for the gaps before anyone else finds them.',
    proof: [
      { text: 'Software Tester', id: 'experience' },
      { text: 'Security certificates', id: 'certifications' },
    ],
  },
  {
    id: 'networks',
    label: 'Networks',
    icon: 'network',
    motion: 'chip-hop',
    line: 'I set up and look after networks, so the office just works and nobody has to think about it.',
    proof: [{ text: 'Tanzania Revenue Authority', id: 'experience' }],
  },
];

/** How long each hat stays on before the next one (matches .hat-fill). */
const HAT_MS = 5000;

/**
 * Hero in the site's editorial style: a waving hello, the name set large
 * (letters lift under the pointer), a "pick a hat" switcher that explains
 * what I do with links to the proof, the arched portrait with a speech
 * bubble, and a row of shortcuts into the site.
 */
@Component({
  selector: 'app-hero',
  imports: [Icon, Magnetic],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="home" class="relative flex min-h-[100svh] flex-col" aria-labelledby="hero-headline">
      <div class="section-shell mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center gap-x-12 gap-y-10 pb-10 pt-28 md:pt-14 lg:grid-cols-12 lg:pt-10">
        <!-- Hello + name + hats -->
        <div class="flex flex-col lg:col-span-7">
          <p class="rise-in inline-flex items-center gap-2.5 text-[15px] font-medium text-muted" style="--enter-delay: 80ms">
            <span class="grid h-8 w-8 place-items-center rounded-full bg-accent/10 text-accent">
              <app-icon name="hand" sizeClass="hello-wave h-4 w-4" />
            </span>
            Hello, I’m
          </p>

          <h1
            id="hero-headline"
            class="screamer mt-4 [font-size:clamp(56px,min(8.4vw,12.5svh),136px)]"
            [attr.aria-label]="profile.name"
          >
            @for (line of nameLines; track line.text; let i = $index) {
              <span class="line-mask" [class]="i === 1 ? 'lg:pl-[12%]' : ''" aria-hidden="true">
                <span [class.accent-italic]="i === 2" [style.--enter-delay]="150 + i * 110 + 'ms'">
                  @for (ch of line.chars; track $index) {<span class="hero-letter">{{ ch }}</span>}
                </span>
              </span>
            }
          </h1>

          <!-- Pick a hat -->
          <div
            class="rise-in mt-8 max-w-xl"
            style="--enter-delay: 520ms"
            (mouseenter)="paused.set(true)"
            (mouseleave)="paused.set(false)"
            (focusin)="paused.set(true)"
            (focusout)="paused.set(false)"
          >
            <p class="mono mb-3 text-[10px] uppercase text-muted-soft">Pick a hat</p>
            <div class="flex flex-wrap gap-2" role="tablist" aria-label="What I do">
              @for (hat of hats; track hat.id; let i = $index) {
                <button
                  type="button"
                  role="tab"
                  [id]="'hat-' + hat.id"
                  [attr.aria-selected]="i === active()"
                  aria-controls="hat-panel"
                  (click)="pick(i)"
                  [class]="
                    'hat relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color] duration-300 ' +
                    (i === active() ? 'border-fg bg-fg text-canvas' : 'border-line text-fg hover:border-fg')
                  "
                >
                  <app-icon [name]="hat.icon" [sizeClass]="'h-4 w-4 ' + (i === active() ? hat.motion : '')" />
                  {{ hat.label }}
                  @if (i === active() && autoplay) {
                    @for (t of [tick()]; track t) {
                      <span class="hat-fill absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-accent-soft" [class.is-paused]="paused()" aria-hidden="true"></span>
                    }
                  }
                </button>
              }
            </div>

            @let hat = current();
            <div id="hat-panel" role="tabpanel" [attr.aria-labelledby]="'hat-' + hat.id" class="mt-5 min-h-[7.5rem]">
              @for (h of [hat]; track h.id) {
                <p class="word-swap-in text-[clamp(18px,1.6vw,21px)] font-medium leading-snug tracking-[-0.01em] text-fg">{{ h.line }}</p>
                <p class="word-swap-in mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
                  <span class="mono text-[10px] uppercase text-muted-soft">See it in</span>
                  @for (p of h.proof; track p.text) {
                    <a [href]="'#' + p.id" (click)="jump.emit({ id: p.id, event: $event })" class="marker font-medium text-fg no-underline">{{ p.text }}</a>
                  }
                </p>
              }
            </div>
          </div>

          <div class="rise-in mt-6 flex flex-wrap gap-3" style="--enter-delay: 640ms">
            <a href="#projects" (click)="jump.emit({ id: 'projects', event: $event })" appMagnetic [magneticStrength]="5" class="btn btn-filled">
              View my work
              <app-icon name="arrow-down" sizeClass="nudge-down h-4 w-4" />
            </a>
            <button
              type="button"
              appMagnetic
              [magneticStrength]="4"
              class="btn btn-ghost group/cv"
              (click)="cvRequested.emit()"
              [attr.aria-disabled]="!hasCv"
              [title]="hasCv ? 'Download my CV' : 'CV coming soon'"
            >
              Download CV
              <app-icon name="download" sizeClass="h-4 w-4 transition-transform duration-300 group-hover/cv:translate-y-0.5" />
            </button>
          </div>
        </div>

        <!-- Portrait -->
        <div
          class="hero-photo relative mx-auto w-full max-w-[300px] self-center sm:max-w-[360px] lg:col-span-5 lg:mx-0 lg:max-w-[420px] lg:justify-self-end"
          (pointermove)="tilt($event)"
          (pointerleave)="untilt($event)"
        >
          <!-- Arch outlines rippling out behind the photo. -->
          <svg aria-hidden="true" class="hero-rings pointer-events-none absolute bottom-0 left-1/2 h-[118%] w-auto -translate-x-1/2 text-accent" viewBox="0 0 400 520" fill="none">
            @for (r of rings; track r) {
              <path [attr.d]="'M' + (200 - r) + ' 520V' + (200 + r * 0.15) + 'a' + r + ' ' + r + ' 0 0 1 ' + r * 2 + ' 0V520'" stroke="currentColor" stroke-width="1" [style.--i]="$index" />
            }
          </svg>

          <div class="photo-tilt relative">
            <div class="arch unveil-up relative aspect-[4/5] border border-line bg-surface" style="--enter-delay: 180ms">
              <div class="sd-parallax h-full w-full">
                <img
                  [src]="images.hero"
                  alt="Portrait of Fatma Nassib Abdallah"
                  class="settle-in h-full w-full object-cover object-[center_22%]"
                  style="--enter-delay: 180ms"
                  fetchpriority="high"
                />
              </div>
            </div>

            <!-- Floating icon bubbles. -->
            @for (b of bubbles; track b.icon) {
              <span
                [class]="'float-y absolute grid h-11 w-11 place-items-center rounded-full border border-line bg-canvas text-accent shadow-[0_10px_24px_-12px_rgba(20,26,51,0.35)] ' + b.place"
                [style.animation-delay]="b.delay"
                aria-hidden="true"
              >
                <app-icon [name]="b.icon" sizeClass="h-5 w-5" />
              </span>
            }

            <!-- Speech bubble: pops on arrival and on hover. -->
            <p class="speech pointer-events-none absolute -top-4 left-0 z-10 rounded-2xl rounded-bl-sm bg-fg px-4 py-2.5 text-sm font-medium text-canvas shadow-lg sm:-left-10" role="note">
              <span class="inline-flex items-center gap-2">
                <app-icon name="sparkles" sizeClass="h-4 w-4 text-accent-soft" />
                Thanks for stopping by!
              </span>
            </p>
          </div>
        </div>

        <!-- Shortcuts into the site, with live numbers. -->
        <nav aria-label="Start here" class="rise-in grid gap-3 lg:col-span-12 lg:grid-cols-3" style="--enter-delay: 800ms">
          @for (card of tour; track card.id) {
            <a
              [href]="'#' + card.id"
              (click)="jump.emit({ id: card.id, event: $event })"
              class="tour-card group flex items-center gap-4 rounded-[22px] border border-line bg-surface/40 p-4 transition-[background-color,border-color,transform,color] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:border-fg hover:bg-fg hover:text-canvas"
            >
              <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent-soft group-hover:text-fg">
                <app-icon [name]="card.icon" [sizeClass]="'h-5 w-5 ' + card.motion" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="mono block text-[10px] uppercase text-muted-soft transition-colors duration-500 group-hover:text-canvas/60">{{ card.kicker }}</span>
                <span class="block truncate font-semibold">{{ card.title }}</span>
              </span>
              <app-icon name="arrow-up-right" sizeClass="h-4 w-4 shrink-0 opacity-50 transition-[transform,opacity] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          }
        </nav>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly images = IMAGES;
  protected readonly profile = PROFILE;
  protected readonly hasCv = PROFILE.cvFile.trim().length > 0;
  readonly cvRequested = output<void>();
  /** Asks the shell to scroll, so its offset is respected. */
  readonly jump = output<{ id: string; event: Event }>();

  /** The name as three lines of letters, so each letter can react on hover. */
  protected readonly nameLines = ['Fatma', 'Nassib', 'Abdallah.'].map((text) => ({ text, chars: [...text] }));

  protected readonly hats = HATS;
  protected readonly active = signal(0);
  protected readonly current = computed(() => HATS[this.active()]);
  protected readonly paused = signal(false);
  /** Bumped on every change, so the progress bar restarts. */
  protected readonly tick = signal(0);
  protected readonly autoplay =
    typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  protected readonly rings = [150, 175, 200];

  protected readonly bubbles: readonly { icon: IconName; place: string; delay: string }[] = [
    { icon: 'code', place: '-left-4 top-[30%] sm:-left-6', delay: '0s' },
    { icon: 'shield-check', place: '-right-3 top-[14%] sm:-right-5', delay: '-1.4s' },
    { icon: 'network', place: '-right-4 bottom-[18%] sm:-right-6', delay: '-2.8s' },
  ];

  protected readonly tour: readonly { id: string; kicker: string; title: string; icon: IconName; motion: string }[] = [
    { id: 'projects', kicker: `${PROJECTS.length} projects`, title: `Start with ${PROJECTS[0].title}`, icon: 'smartphone', motion: 'tour-wiggle' },
    { id: 'experience', kicker: `${EXPERIENCE.length} roles`, title: 'Where I’ve worked', icon: 'briefcase', motion: 'tour-hop' },
    { id: 'certifications', kicker: `${CERTIFICATIONS.length} certificates`, title: 'What I’ve trained in', icon: 'award', motion: 'tour-pulse' },
  ];

  constructor() {
    if (!this.autoplay) {
      return;
    }
    // Counts only unpaused time, so it stays in step with the progress bar.
    const timer = setInterval(() => {
      if (this.paused() || document.hidden) {
        return;
      }
      this.elapsed += 100;
      if (this.elapsed >= HAT_MS) {
        this.pick((this.active() + 1) % HATS.length);
      }
    }, 100);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  private elapsed = 0;

  protected pick(index: number): void {
    this.elapsed = 0;
    this.active.set(index);
    this.tick.update((t) => t + 1);
  }

  /** Leans the photo a little toward the pointer. */
  protected tilt(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }
    const el = event.currentTarget as HTMLElement;
    const box = el.getBoundingClientRect();
    el.style.setProperty('--px', ((event.clientX - box.left) / box.width - 0.5).toFixed(3));
    el.style.setProperty('--py', ((event.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  protected untilt(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  }
}
