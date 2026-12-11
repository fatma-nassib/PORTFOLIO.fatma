import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { HERO, IMAGES, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { Magnetic } from '../shared/magnetic.directive';

/**
 * Typographic hero: the name is set large across three lines and slides up out
 * of a mask on load; the portrait sits in an arched frame with a slowly
 * turning badge. A kanga-border strip closes the fold.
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
      <!-- Soft clay glow behind the portrait. -->
      <div
        class="pointer-events-none absolute -right-40 top-10 h-[640px] w-[640px] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      ></div>

      <div
        class="section-shell relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-x-12 gap-y-10 pb-10 pt-28 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:pt-28"
      >
        <!-- Status + name -->
        <div class="lg:col-span-7">
          <p
            class="rise-in mb-6 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-[13px] text-muted"
            style="--enter-delay: 80ms"
          >
            <span class="relative flex h-2 w-2" aria-hidden="true">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60"></span>
              <span class="relative inline-flex h-2 w-2 rounded-full bg-accent"></span>
            </span>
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
              class="h-full w-full object-cover object-[center_18%]"
              fetchpriority="high"
            />
          </div>

          <!-- Rotating badge -->
          <div
            class="rise-in absolute -bottom-6 -left-6 grid h-28 w-28 place-items-center rounded-full border border-line bg-canvas text-fg sm:-left-10 sm:h-32 sm:w-32"
            style="--enter-delay: 700ms"
            aria-hidden="true"
          >
            <svg viewBox="0 0 200 200" class="absolute inset-0 h-full w-full animate-spin-slow">
              <defs>
                <path id="badge-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
              </defs>
              <text class="mono" font-size="15" fill="currentColor" letter-spacing="2">
                <textPath href="#badge-circle" textLength="462">SOFTWARE ✦ SECURITY ✦ NETWORKS ✦ DATA ✦</textPath>
              </text>
            </svg>
            <span class="screamer text-4xl italic text-accent">fn</span>
          </div>

          <p class="mono mt-4 hidden text-right text-[11px] uppercase text-muted-soft sm:block">
            B.Sc. Computer Science · UDSM ’26
          </p>
        </div>

        <!-- Roles, bio, actions -->
        <div class="flex flex-col gap-6 lg:col-span-7 lg:self-end">
          <p
            class="rise-in max-w-xl font-display text-[clamp(22px,2.4vw,30px)] leading-tight text-fg"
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
        <span class="kanga mb-4 text-accent/60" aria-hidden="true"></span>
        <div class="mono flex flex-wrap items-center justify-between gap-3 text-[11px] uppercase text-muted-soft">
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
