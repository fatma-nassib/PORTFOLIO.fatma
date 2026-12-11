import { ChangeDetectionStrategy, Component } from '@angular/core';

import { INTERESTS } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';

/**
 * Interests as a grid of tiles on cream. The first tile spans two columns so
 * seven interests fill the grid evenly; tiles fill with navy on hover.
 */
@Component({
  selector: 'app-interests',
  imports: [SectionHeading, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="interests" class="page-section">
      <app-section-heading text="Beyond the" accent="screen" index="06" eyebrow="Interests" />

      <ul appStagger [staggerGap]="70" class="grid grid-cols-2 gap-3 lg:grid-cols-4">
        @for (interest of interests; track interest; let first = $first) {
          <li
            class="group relative flex min-h-[150px] flex-col justify-between overflow-hidden rounded-[22px] border border-line bg-surface/40 p-5 transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:border-panel hover:bg-panel hover:text-panel-fg md:min-h-[180px] md:p-6"
            [class.col-span-2]="first"
          >
            <div class="flex items-start justify-between">
              <span class="mono text-[11px] text-accent transition-colors duration-500 group-hover:text-accent-soft">{{ pad($index + 1) }}</span>
              <span
                class="text-lg text-accent opacity-0 transition-[opacity,transform] duration-500 group-hover:rotate-90 group-hover:text-accent-soft group-hover:opacity-100"
                aria-hidden="true"
              >✦</span>
            </div>
            <span
              class="transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1"
              [class]="first ? 'serif text-[clamp(36px,4.2vw,60px)] leading-[0.95]' : 'text-lg font-semibold leading-snug tracking-[-0.01em] md:text-xl'"
            >
              @if (first) {
                {{ firstWord }} <span class="accent-italic group-hover:text-accent-soft">{{ restWords }}</span>
              } @else {
                {{ interest }}
              }
            </span>
          </li>
        }
      </ul>
    </section>
  `,
})
export class Interests {
  protected readonly interests = INTERESTS;
  /** The feature tile sets its title like the section headings: last words italic. */
  protected readonly firstWord = INTERESTS[0]?.split(' ')[0] ?? '';
  protected readonly restWords = INTERESTS[0]?.split(' ').slice(1).join(' ') ?? '';

  protected pad(n: number): string {
    return n < 10 ? '0' + n : String(n);
  }
}
