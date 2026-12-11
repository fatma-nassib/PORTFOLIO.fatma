import { ChangeDetectionStrategy, Component } from '@angular/core';

import { ABOUT_TEXT, CERTIFICATIONS, EXPERIENCE, IMAGES, PROJECTS } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';

/** First sentence becomes the pull quote; the rest is body copy. */
const [LEAD, ...REST] = ABOUT_TEXT.split(/(?<=\.)\s+/);

@Component({
  selector: 'app-about',
  imports: [SectionHeading, Stagger],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="page-section">
      <app-section-heading text="About" accent="me" index="01" />

      <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <figure class="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:mx-0">
          <div class="arch aspect-[4/5] border border-line bg-surface">
            <img
              [src]="images.portrait"
              alt="Portrait of Fatma Nassib Abdallah"
              loading="lazy"
              class="h-full w-full object-cover object-[center_20%] transition-transform duration-[1.4s] ease-[var(--ease-out-quart)] hover:scale-[1.03]"
            />
          </div>
          <figcaption class="mono mt-4 flex justify-between text-[11px] uppercase text-muted-soft">
            <span>Fig. 01</span>
            <span>Dar es Salaam, 2026</span>
          </figcaption>
        </figure>

        <div class="flex flex-col gap-8 lg:col-span-7 lg:pt-6">
          <p class="font-display text-[clamp(28px,3.4vw,44px)] leading-[1.1] text-fg">
            <span class="accent-italic">“</span>{{ lead }}<span class="accent-italic">”</span>
          </p>
          <p class="max-w-2xl text-body-lg leading-relaxed text-muted">{{ rest }}</p>

          <dl appStagger [staggerGap]="90" class="mt-4 grid grid-cols-2 border-t border-line sm:grid-cols-4">
            @for (fact of facts; track fact.label) {
              <div class="flex flex-col-reverse border-b border-line py-5 pr-4 sm:border-b-0 [&:not(:last-child)]:sm:border-r sm:px-5 sm:first:pl-0">
                <dt class="mono mt-2 text-[11px] uppercase leading-snug text-muted-soft">{{ fact.label }}</dt>
                <dd class="screamer text-5xl text-fg">{{ fact.value }}</dd>
              </div>
            }
          </dl>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly lead = LEAD;
  protected readonly rest = REST.join(' ');
  protected readonly images = IMAGES;

  protected readonly facts = [
    { value: '’26', label: 'B.Sc. Computer Science, UDSM' },
    { value: String(EXPERIENCE.length), label: 'Roles across tech' },
    { value: String(PROJECTS.length), label: 'Shipped projects' },
    { value: `${CERTIFICATIONS.length}`, label: 'Certificates earned' },
  ];
}
