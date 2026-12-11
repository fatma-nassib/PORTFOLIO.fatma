import { ChangeDetectionStrategy, Component } from '@angular/core';

import { INTERESTS } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';

/** Interests as a slow marquee; the real list stays available to assistive tech. */
@Component({
  selector: 'app-interests',
  imports: [SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="interests" class="py-[clamp(4.5rem,10vw,8rem)]">
      <div class="mx-auto max-w-7xl px-[clamp(20px,5vw,64px)]">
        <app-section-heading text="Beyond the" accent="screen" index="06" eyebrow="Interests" />
      </div>

      <ul class="sr-only">
        @for (interest of interests; track interest) {
          <li>{{ interest }}</li>
        }
      </ul>

      <div
        class="group relative mt-14 overflow-hidden border-y border-line py-8 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
        aria-hidden="true"
      >
        <div class="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          @for (copy of [0, 1]; track copy) {
            <div class="flex shrink-0 items-center">
              @for (interest of interests; track interest; let odd = $odd) {
                <span
                  class="screamer whitespace-nowrap px-8 text-[clamp(40px,6vw,80px)]"
                  [class.accent-italic]="odd"
                >{{ interest }}</span>
                <span class="text-2xl text-accent">✦</span>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Interests {
  protected readonly interests = INTERESTS;
}
