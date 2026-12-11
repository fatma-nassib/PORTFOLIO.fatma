import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { HERO, IMAGES, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { Magnetic } from '../shared/magnetic.directive';

/**
 * Typographic hero: the name is set large across three lines and slides up out
 * of a mask on load; the portrait sits in an arched frame. A hairline strip
 * closes the fold.
 */
@Component({
  selector: 'app-hero',
  imports: [Icon, Magnetic],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="home"
      class="relative flex min-h-[100svh] flex-col overflow-hidden"
      aria-labelledby="hero-headline"
    >

      <div
        class="section-shell relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-x-12 gap-y-10 pb-10 pt-28 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:pt-28"
      >
        <!-- Status + name -->
        <div class="lg:col-span-7">
          <p
            class="rise-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-[13px] text-muted"
            style="--enter-delay: 80ms"
          >
            <span class="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true"></span>
            Available for graduate roles
          </p>

          <h1
            id="hero-headline"
            class="screamer [font-size:clamp(60px,min(9.6vw,14.5svh),152px)]"
            [attr.aria-label]="profile.name"
          >
            <span class="line-mask" aria-hidden="true"><span style="--enter-delay: 150ms">Fatma</span></span>
            <span class="line-mask lg:pl-[14%]" aria-hidden="true"><span style="--enter-delay: 260ms">Nassib</span></span>
            <span class="line-mask" aria-hidden="true">
              <span class="accent-italic" style="--enter-delay: 370ms">Abdallah.</span>
            </span>
          </h1>
        </div>

        <!-- Portrait -->
        <div class="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:col-span-5 lg:row-span-2 lg:mx-0 lg:max-w-[440px] lg:justify-self-end lg:self-center">
          <div class="arch settle-in relative aspect-[4/5] border border-line bg-surface" style="--enter-delay: 200ms">
            <img
              [src]="images.hero"
              alt="Portrait of Fatma Nassib Abdallah"
              class="h-full w-full object-cover object-[center_22%]"
              fetchpriority="high"
            />
          </div>

          <p class="mono mt-4 hidden text-right text-[11px] uppercase text-muted-soft sm:block">
            B.Sc. Computer Science · UDSM ’26
          </p>
        </div>

        <!-- Roles, bio, actions -->
        <div class="flex flex-col gap-6 lg:col-span-7 lg:self-end">
          <p
            class="rise-in max-w-xl text-[clamp(19px,1.7vw,22px)] font-medium leading-snug tracking-[-0.01em] text-fg"
            style="--enter-delay: 480ms"
          >
            {{ hero.roles }}
          </p>
          <p class="rise-in max-w-lg leading-relaxed text-muted" style="--enter-delay: 560ms">
            {{ hero.bio }}
          </p>
          <div class="rise-in flex flex-wrap gap-3" style="--enter-delay: 640ms">
            <a href="#projects" appMagnetic [magneticStrength]="5" class="btn btn-filled group/cta">
              View my work
              <app-icon
                name="arrow-down"
                sizeClass="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-y-0.5"
              />
            </a>
            <button
              type="button"
              appMagnetic
              [magneticStrength]="4"
              class="btn btn-ghost"
              (click)="cvRequested.emit()"
              [attr.aria-disabled]="!hasCv"
              [title]="hasCv ? 'Download my CV' : 'CV coming soon'"
            >
              Download CV
              <app-icon name="download" sizeClass="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <!-- Closing strip -->
      <div class="section-shell relative mx-auto w-full max-w-7xl pb-6">
        <div class="mono flex border-t border-line pt-4 flex-wrap items-center justify-between gap-3 text-[11px] uppercase text-muted-soft">
          <span>{{ profile.location }}</span>
          <span class="hidden sm:inline">6.7924° S, 39.2083° E</span>
          <a href="#about" class="group inline-flex items-center gap-2 text-fg transition-colors hover:text-accent">
            Scroll
            <app-icon name="arrow-down" sizeClass="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly images = IMAGES;
  protected readonly profile = PROFILE;
  protected readonly hasCv = PROFILE.cvFile.trim().length > 0;

  readonly cvRequested = output<void>();
}
