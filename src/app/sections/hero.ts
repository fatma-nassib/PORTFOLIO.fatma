import { ChangeDetectionStrategy, Component, DestroyRef, inject, output, signal } from '@angular/core';

import { HERO, IMAGES, PROFILE } from '../data/portfolio.data';
import { Icon } from '../shared/icon';
import { Magnetic } from '../shared/magnetic.directive';

/**
 * Typographic hero: a greeting, the name set large across three lines (each
 * letter reacts to the pointer), a typewriter line of what I build, and the
 * portrait in an arched frame.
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
        class="section-shell relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 content-center gap-x-12 gap-y-10 pb-12 pt-28 md:pt-16 lg:grid-cols-12 lg:gap-y-10 lg:pt-12"
      >
        <!-- Greeting + name -->
        <div class="lg:col-span-7">
          <p class="rise-in mb-6 inline-flex items-center gap-2.5 text-[15px] font-medium text-muted" style="--enter-delay: 80ms">
            <span class="grid h-8 w-8 place-items-center rounded-full bg-accent/10 text-accent">
              <app-icon name="hand" sizeClass="hello-wave h-4 w-4" />
            </span>
            Hello, I’m
          </p>

          <h1
            id="hero-headline"
            class="hero-name screamer [font-size:clamp(60px,min(9.6vw,14.5svh),152px)]"
            [attr.aria-label]="profile.name"
          >
            @for (line of nameLines; track line.text; let i = $index) {
              <span class="line-mask" [class]="i === 1 ? 'lg:pl-[14%]' : ''" aria-hidden="true">
                <span [class.accent-italic]="i === 2" [style.--enter-delay]="150 + i * 110 + 'ms'">
                  @for (ch of line.chars; track $index) {<span class="hero-letter">{{ ch }}</span>}
                </span>
              </span>
            }
          </h1>
        </div>

        <!-- Portrait -->
        <div class="relative mx-auto w-full max-w-[300px] sm:max-w-[360px] md:mx-0 lg:col-span-5 lg:row-span-2 lg:mx-0 lg:max-w-[440px] lg:justify-self-end lg:self-center">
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
        </div>

        <!-- What I build, bio, actions -->
        <div class="flex flex-col gap-6 lg:col-span-7">
          <p
            class="rise-in min-h-[2.6em] max-w-xl lg:min-h-0 text-[clamp(20px,1.9vw,26px)] font-medium leading-snug tracking-[-0.015em] text-fg"
            style="--enter-delay: 480ms"
            [attr.aria-label]="'I build ' + phrases.join(', ') + '.'"
          >
            <span aria-hidden="true">
              I build
              <span class="relative text-accent">{{ typed() }}<span class="type-caret ml-0.5 inline-block h-[0.95em] w-[2px] translate-y-[0.12em] bg-accent"></span></span>
            </span>
          </p>
          <p class="rise-in max-w-lg leading-relaxed text-muted" style="--enter-delay: 560ms">
            {{ hero.bio }}
          </p>
          <div class="rise-in flex flex-wrap gap-3" style="--enter-delay: 640ms">
            <a href="#projects" appMagnetic [magneticStrength]="5" class="btn btn-filled group/cta">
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

      <!-- Scroll cue -->
      <a
        href="#about"
        class="scroll-cue rise-in mono absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase text-muted-soft transition-colors hover:text-accent md:flex"
        style="--enter-delay: 900ms"
        aria-label="Scroll to About"
      >
        <span class="relative h-9 w-[22px] rounded-full border border-current">
          <span class="scroll-dot absolute left-1/2 top-2 h-1.5 w-1 -translate-x-1/2 rounded-full bg-accent"></span>
        </span>
        Scroll
      </a>
    </section>
  `,
})
export class Hero {
  protected readonly hero = HERO;
  protected readonly images = IMAGES;
  protected readonly profile = PROFILE;
  protected readonly hasCv = PROFILE.cvFile.trim().length > 0;
  readonly cvRequested = output<void>();

  /** The name as three lines of letters, so each letter can react on hover. */
  protected readonly nameLines = ['Fatma', 'Nassib', 'Abdallah.'].map((text) => ({ text, chars: [...text] }));

  /** Typewriter: what I build, typed, held, erased, next. */
  protected readonly phrases = HERO.builds;
  protected readonly typed = signal<string>(HERO.builds[0]);

  constructor() {
    const view = typeof window === 'undefined' ? null : window;
    if (!view || view.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let phrase = 0;
    let length = this.phrases[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      if (deleting) {
        length--;
        if (length === 0) {
          deleting = false;
          phrase = (phrase + 1) % this.phrases.length;
        }
      } else {
        length++;
      }
      this.typed.set(this.phrases[phrase].slice(0, length));

      const done = !deleting && length === this.phrases[phrase].length;
      if (done) {
        deleting = true;
      }
      timer = setTimeout(step, done ? 2200 : deleting ? 35 : 75);
    };

    // Let the first phrase sit while the name finishes arriving.
    timer = setTimeout(step, 3200);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }
}
