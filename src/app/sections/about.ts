import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ABOUT_TEXT, IMAGES } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';

/** First sentence becomes the pull quote; the rest is body copy. */
const [LEAD, ...REST] = ABOUT_TEXT.split(/(?<=\.)\s+/);

@Component({
  selector: 'app-about',
  imports: [SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="page-section">
      <app-section-heading text="About" accent="me" index="01" />

      <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:mx-0">
          <div class="arch aspect-[4/5] border border-line bg-surface">
            <div class="sd-parallax h-full w-full">
              <img
                [src]="images.portrait"
                alt="Portrait of Fatma Nassib Abdallah"
                loading="lazy"
                class="h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-8 lg:col-span-7 lg:self-center">
          <p class="sd-words font-display text-[clamp(28px,3.4vw,44px)] leading-[1.1] text-fg" [attr.aria-label]="lead">
            @for (word of words; track $index) {
              <span
                class="word"
                aria-hidden="true"
                [style.--from]="'cover ' + (10 + $index * 2.6) + '%'"
                [style.--to]="'cover ' + (18 + $index * 2.6) + '%'"
              >{{ word }} </span>
            }
          </p>
          <p class="max-w-2xl text-body-lg leading-relaxed text-muted">{{ rest }}</p>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly lead = LEAD;
  /** The lead split into words, so each can light up in turn on scroll. */
  protected readonly words = LEAD.split(/\s+/);
  protected readonly rest = REST.join(' ');
  protected readonly images = IMAGES;
}
