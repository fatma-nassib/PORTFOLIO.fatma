import { ChangeDetectionStrategy, Component } from '@angular/core';

import { INTERESTS } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';

type Icon = 'book' | 'skate' | 'bike' | 'pot' | 'waves' | 'plane' | 'notes' | 'spark';

/** A light, playful caption and an animated line icon for each interest. */
const EXTRAS: Record<string, { line: string; icon: Icon }> = {
  'Reading novels': { line: 'One more chapter. Repeatedly. Until 2 a.m.', icon: 'book' },
  Skating: { line: 'Falling with style, getting up with more.', icon: 'skate' },
  'Bike riding': { line: 'Cardio, but with a breeze.', icon: 'bike' },
  Cooking: { line: 'Debugging recipes until they compile.', icon: 'pot' },
  Swimming: { line: 'The one place notifications can’t follow.', icon: 'waves' },
  Travelling: { line: 'New places, same playlist.', icon: 'plane' },
  Music: { line: 'The soundtrack to every late build.', icon: 'notes' },
};

/**
 * Interests as a grid of equal tiles. Each has a small line drawing that
 * moves: some idle gently, all come alive on hover.
 */
@Component({
  selector: 'app-interests',
  imports: [SectionHeading, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="interests" class="page-section">
      <app-section-heading text="Beyond the" accent="screen" index="06" eyebrow="Interests" />

      <ul appStagger [staggerGap]="70" class="grid grid-cols-2 gap-3 lg:grid-cols-4">
        @for (item of items; track item.name) {
          <li
            class="hobby group relative flex min-h-[170px] flex-col justify-between overflow-hidden rounded-[22px] border p-5 transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:-rotate-[0.6deg] hover:border-panel hover:bg-panel hover:text-panel-fg md:min-h-[200px] md:p-6"
            [class]="item.extra ? 'border-dashed border-line-strong' : 'border-line bg-surface/40'"
          >
            <div class="flex items-start justify-between">
              <span class="mono text-[11px] text-accent transition-colors duration-500 group-hover:text-accent-soft">{{ pad($index + 1) }}</span>
              <svg
                viewBox="0 0 40 40"
                class="h-11 w-11 overflow-visible text-accent transition-colors duration-500 group-hover:text-accent-soft"
                fill="none"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                @switch (item.icon) {
                  @case ('book') {
                    <path d="M20 11c-4-2.5-9-2.5-14 0v19c5-2.5 10-2.5 14 0z" />
                    <path d="M20 11c4-2.5 9-2.5 14 0v19c-5-2.5-10-2.5-14 0z" />
                    <path class="ic-page" d="M20 11c4-2.5 9-2.5 14 0v19c-5-2.5-10-2.5-14 0z" />
                  }
                  @case ('skate') {
                    <g class="ic-ollie">
                      <path d="M5 24c1 2 3 2 5 2h20c2 0 4 0 5-2" />
                      <circle cx="12" cy="30" r="2.5" />
                      <circle cx="28" cy="30" r="2.5" />
                    </g>
                  }
                  @case ('bike') {
                    <g class="ic-wheel"><circle cx="10" cy="27" r="7" /><path d="M10 20v14M3 27h14" /></g>
                    <g class="ic-wheel"><circle cx="30" cy="27" r="7" /><path d="M30 20v14M23 27h14" /></g>
                    <path d="M10 27l6-11h10l4 11M16 16l4 11 6-11M14 12h5M25 12l1 4" />
                  }
                  @case ('pot') {
                    <path d="M8 21h24v7a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" />
                    <path d="M4 22h4M32 22h4" />
                    <path class="ic-steam" d="M14 17c-2-2 2-4 0-7" />
                    <path class="ic-steam" style="animation-delay: .5s" d="M20 17c-2-2 2-4 0-7" />
                    <path class="ic-steam" style="animation-delay: 1s" d="M26 17c-2-2 2-4 0-7" />
                  }
                  @case ('waves') {
                    <circle class="ic-bob" cx="20" cy="14" r="3" />
                    <clipPath id="swim-clip"><rect x="2" y="16" width="36" height="22" /></clipPath>
                    <g clip-path="url(#swim-clip)">
                      <g class="ic-wave"><path d="M-8 24c4-4 8 4 12 0s8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0" /></g>
                      <g class="ic-wave ic-wave-slow"><path d="M-8 31c4-4 8 4 12 0s8 4 12 0 8 4 12 0 8 4 12 0 8 4 12 0" /></g>
                    </g>
                  }
                  @case ('plane') {
                    <g class="ic-fly">
                      <path d="M5 20L35 8 26 32l-6-10z" />
                      <path d="M20 22L35 8" />
                    </g>
                  }
                  @case ('notes') {
                    <g class="ic-note"><path d="M14 28V11l8-2" /><circle cx="11" cy="28" r="3" /></g>
                    <g class="ic-note" style="animation-delay: .3s"><path d="M30 25V9l-8 0" /><circle cx="27" cy="25" r="3" /></g>
                  }
                  @default {
                    <circle class="ic-dot" cx="10" cy="20" r="2.2" fill="currentColor" stroke="none" />
                    <circle class="ic-dot" style="animation-delay: .2s" cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
                    <circle class="ic-dot" style="animation-delay: .4s" cx="30" cy="20" r="2.2" fill="currentColor" stroke="none" />
                  }
                }
              </svg>
            </div>

            <div class="transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1">
              <p class="text-lg font-semibold leading-snug tracking-[-0.01em] md:text-xl">{{ item.name }}</p>
              <p class="mt-1.5 text-[13px] leading-snug text-muted transition-colors duration-500 group-hover:text-panel-fg/70">
                {{ item.line }}
              </p>
            </div>
          </li>
        }
      </ul>
    </section>
  `,
})
export class Interests {
  protected readonly items = [
    ...INTERESTS.map((name) => ({
      name,
      line: EXTRAS[name]?.line ?? '',
      icon: (EXTRAS[name]?.icon ?? 'spark') as Icon,
      extra: false,
    })),
    // A closing tile so the grid stays even, and a wink to finish on.
    { name: 'Next hobby', line: 'Loading… suggestions welcome.', icon: 'spark' as Icon, extra: true },
  ];

  protected pad(n: number): string {
    return n < 10 ? '0' + n : String(n);
  }
}
