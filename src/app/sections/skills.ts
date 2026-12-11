import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SKILL_GROUPS } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';

/** Skills as an editorial index on a full-width navy band: one ruled row per discipline. */
@Component({
  selector: 'app-skills',
  imports: [SectionHeading, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel-ink">
    <section id="skills" class="page-section">
      <app-section-heading
        text="Skills &"
        accent="tools"
        index="02"
        eyebrow="Skills"
        subtitle="The languages, frameworks and infrastructure I reach for, grouped by where they sit in a system."
      />

      <ol appStagger [staggerGap]="90" class="border-b border-line">
        @for (group of groups; track group.title) {
          <li
            class="rule-draw group relative isolate grid gap-5 py-8 transition-colors duration-500 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <!-- Hover wash -->
            <span
              class="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-2xl bg-surface transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-x-100 md:-inset-x-6"
              aria-hidden="true"
            ></span>

            <span class="mono text-xs text-accent md:col-span-1 md:pt-3">{{ pad($index + 1) }}</span>

            <div class="md:col-span-4">
              <h3 class="serif text-[clamp(30px,3.2vw,42px)] transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-2">
                {{ group.title }}
              </h3>
              <p class="mt-2 text-sm text-muted">{{ group.summary }}</p>
            </div>

            <ul appStagger [staggerGap]="35" [staggerStart]="150" class="flex flex-wrap content-start gap-2 md:col-span-7 md:pt-2">
              @for (skill of group.skills; track skill.name) {
                <li
                  class="tag bg-canvas/60 text-fg/85 transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-canvas"
                >
                  {{ skill.name }}
                </li>
              }
            </ul>
          </li>
        }
      </ol>
    </section>
    </div>
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;

  protected pad(n: number): string {
    return n < 10 ? '0' + n : String(n);
  }
}
