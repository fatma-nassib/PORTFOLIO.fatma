import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { CERTIFICATIONS, EXPERIENCE, HERO, IMAGES, PROFILE, PROJECTS } from '../data/portfolio.data';
import { Icon, type IconName } from '../shared/icon';
import { Magnetic } from '../shared/magnetic.directive';

type Token = { text: string; accent?: boolean } | { pill: IconName; motion: string; label: string };

/**
 * Hero as a navy poster: a one-sentence introduction set large, with small
 * icon pills living inside the sentence, the portrait rising from the bottom
 * edge, and a "start here" row of shortcuts underneath.
 */
@Component({
  selector: 'app-hero',
  imports: [Icon, Magnetic],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="home" class="section-shell mx-auto flex min-h-[100svh] max-w-7xl flex-col gap-4 pb-10 pt-24 md:pt-6" aria-labelledby="hero-headline">
      <div class="hero-panel panel-ink relative flex flex-1 flex-col overflow-hidden rounded-[32px] md:min-h-[600px]">
        <!-- Decor: a warm glow and arch outlines rippling out behind the portrait. -->
        <div class="pointer-events-none absolute inset-0" aria-hidden="true">
          <div class="absolute -bottom-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-accent/25 blur-[120px]"></div>
        </div>
        <div class="relative z-10 grid flex-1 gap-10 p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div class="flex flex-col lg:col-span-8">
            <p class="rise-in mono inline-flex items-center gap-2.5 text-[11px] uppercase text-white/60" style="--enter-delay: 80ms">
              <span class="grid h-7 w-7 place-items-center rounded-full bg-accent-soft/15 text-accent-soft">
                <app-icon name="hand" sizeClass="hello-wave h-3.5 w-3.5" />
              </span>
              {{ hero.eyebrow }}
            </p>

            <h1
              id="hero-headline"
              class="screamer mt-8 text-[clamp(44px,6.4vw,104px)] leading-[0.98] text-panel-fg"
              [attr.aria-label]="sentence"
            >
              @for (token of tokens; track $index) {
                @if ('pill' in token) {
                  <span
                    class="hero-pill rise-in mx-[0.06em] inline-grid h-[0.68em] w-[1.3em] translate-y-[0.04em] place-items-center rounded-full bg-accent align-baseline text-white"
                    [style.--enter-delay]="200 + $index * 55 + 'ms'"
                    aria-hidden="true"
                  >
                    <app-icon [name]="token.pill" [sizeClass]="'h-[0.42em] w-[0.42em] ' + token.motion" />
                  </span>
                } @else {
                  <span class="rise-in inline-block" [style.--enter-delay]="200 + $index * 55 + 'ms'" aria-hidden="true">
                    @if (token.accent) {
                      <span class="accent-italic">@for (ch of chars(token.text); track $index) {<span class="hero-letter">{{ ch }}</span>}</span>
                    } @else {
                      {{ token.text }}
                    }
                  </span>
                }
                {{ ' ' }}
              }
            </h1>

            <div class="mt-auto flex flex-col gap-6 pt-10">
              <p class="rise-in max-w-md leading-relaxed text-white/70" style="--enter-delay: 900ms">{{ hero.bio }}</p>
              <div class="rise-in flex flex-wrap gap-3" style="--enter-delay: 1000ms">
                <a href="#projects" (click)="jump.emit({ id: 'projects', event: $event })" appMagnetic [magneticStrength]="5" class="btn btn-paper">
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
          </div>

          <!-- Portrait rising from the bottom edge of the panel. -->
          <div class="relative -mb-7 -mr-7 self-end sm:-mb-10 sm:-mr-10 lg:col-span-4 lg:-mb-14 lg:mr-0">
          <svg aria-hidden="true" class="hero-rings pointer-events-none absolute bottom-0 left-1/2 hidden h-[150%] w-auto -translate-x-1/2 text-accent-soft lg:block" viewBox="0 0 400 520" fill="none">
              @for (r of rings; track r) {
                <path [attr.d]="'M' + (200 - r) + ' 520V' + (200 + r * 0.15) + 'a' + r + ' ' + r + ' 0 0 1 ' + r * 2 + ' 0V520'" stroke="currentColor" stroke-width="1" [style.--i]="$index" />
              }
            </svg>
            <div class="hero-portrait unveil-up mx-auto w-[min(78vw,340px)] lg:w-full" style="--enter-delay: 300ms">
              <div class="arch relative aspect-[3/4] overflow-hidden rounded-b-none bg-white/5">
                <img
                  [src]="images.hero"
                  alt="Portrait of Fatma Nassib Abdallah"
                  class="settle-in h-full w-full object-cover object-[center_18%]"
                  style="--enter-delay: 300ms"
                  fetchpriority="high"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Start here: a short tour, with live numbers. -->
      <nav aria-label="Start here" class="rise-in grid gap-3 lg:grid-cols-3" style="--enter-delay: 1150ms">
        @for (card of tour; track card.id) {
          <a
            [href]="'#' + card.id"
            (click)="jump.emit({ id: card.id, event: $event })"
            class="tour-card group flex items-center gap-4 rounded-[22px] border border-line bg-surface/40 p-4 transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:border-panel hover:bg-panel hover:text-panel-fg"
          >
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent/10 text-accent transition-colors duration-500 group-hover:bg-accent-soft group-hover:text-panel">
              <app-icon [name]="card.icon" [sizeClass]="'h-5 w-5 ' + card.motion" />
            </span>
            <span class="min-w-0 flex-1">
              <span class="mono block text-[10px] uppercase text-muted-soft transition-colors duration-500 group-hover:text-panel-fg/60">{{ card.kicker }}</span>
              <span class="block truncate font-semibold">{{ card.title }}</span>
            </span>
            <app-icon name="arrow-up-right" sizeClass="h-4 w-4 shrink-0 opacity-50 transition-[transform,opacity] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </a>
        }
      </nav>
    </section>
  `,
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly images = IMAGES;
  protected readonly hasCv = PROFILE.cvFile.trim().length > 0;
  readonly cvRequested = output<void>();
  /** Asks the shell to scroll, so its offset is respected. */
  readonly jump = output<{ id: string; event: Event }>();

  /** "Hi, I'm Fatma. I build [phone] apps and keep [shield] networks safe." */
  protected readonly tokens: readonly Token[] = [
    { text: 'Hi,' },
    { text: 'I’m' },
    { text: 'Fatma.', accent: true },
    { text: 'I' },
    { text: 'build' },
    { pill: 'smartphone', motion: 'pill-tilt', label: '' },
    { text: 'apps' },
    { text: 'and' },
    { text: 'keep' },
    { pill: 'shield-check', motion: 'pill-beat', label: '' },
    { text: 'networks' },
    { text: 'safe.' },
  ];
  protected readonly sentence = this.tokens
    .filter((t): t is { text: string } => 'text' in t)
    .map((t) => t.text)
    .join(' ');

  protected readonly rings = [120, 155, 190];

  protected chars(text: string): string[] {
    return [...text];
  }

  protected readonly tour: readonly { id: string; kicker: string; title: string; icon: IconName; motion: string }[] = [
    { id: 'projects', kicker: `${PROJECTS.length} projects`, title: `Start with ${PROJECTS[0].title}`, icon: 'smartphone', motion: 'tour-wiggle' },
    { id: 'experience', kicker: `${EXPERIENCE.length} roles`, title: 'Where I’ve worked', icon: 'briefcase', motion: 'tour-hop' },
    { id: 'certifications', kicker: `${CERTIFICATIONS.length} certificates`, title: 'What I’ve trained in', icon: 'award', motion: 'tour-pulse' },
  ];
}
