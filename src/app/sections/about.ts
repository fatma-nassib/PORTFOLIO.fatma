import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { ABOUT_TEXT, IMAGES } from '../data/portfolio.data';
import { Icon, type IconName } from '../shared/icon';
import { SectionHeading } from '../shared/section-heading';

/** First sentence becomes the pull quote; the rest is body copy. */
const [LEAD, ...REST] = ABOUT_TEXT.split(/(?<=\.)\s+/);

/** Phrases in the body that get a highlighter stroke and link to their section. */
const KEYWORDS: readonly { text: string; href: string }[] = [
  { text: 'Rishfy', href: '#projects' },
  { text: 'DHIS2', href: '#experience' },
  { text: 'Tanzania Revenue Authority', href: '#experience' },
  { text: 'mentored students', href: '#experience' },
];

type Segment = { text: string; href?: string };

/** Splits the body into plain text and keyword links, in order. */
function segment(text: string): Segment[] {
  const pattern = new RegExp(`(${KEYWORDS.map((k) => k.text).join('|')})`, 'g');
  return text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: part, href: KEYWORDS.find((k) => k.text === part)?.href }));
}

@Component({
  selector: 'app-about',
  imports: [SectionHeading, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="page-section overflow-x-clip">
      <app-section-heading text="About" accent="me" index="01" />

      <div class="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div class="about-photo group relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:mx-0">
          <!-- Outline arch behind the photo; slides home on hover. -->
          <div
            class="arch absolute inset-0 translate-x-3 translate-y-3 border border-accent transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:translate-x-0 group-hover:translate-y-0"
            aria-hidden="true"
          ></div>
          <div class="arch relative aspect-[4/5] border border-line bg-surface">
            <div class="sd-parallax h-full w-full">
              <img
                [src]="images.portrait"
                alt="Portrait of Fatma Nassib Abdallah"
                loading="lazy"
                class="h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>

          <!-- Stickers. -->
          @for (sticker of stickers; track sticker.text) {
            <span
              class="sticker mono absolute z-10 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-canvas py-1.5 pl-1.5 pr-3 text-[10px] uppercase text-fg shadow-[0_12px_30px_-16px_rgb(20_26_51/0.5)]"
              [class]="sticker.place"
              [style.animation-delay]="sticker.delay"
            >
              <span class="grid h-6 w-6 place-items-center rounded-full bg-accent text-canvas">
                <app-icon [name]="sticker.icon" sizeClass="h-3.5 w-3.5" />
              </span>
              {{ sticker.text }}
            </span>
          }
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

          <!-- Kept on one line: whitespace between the pieces would show as stray spaces. -->
          <p class="max-w-2xl text-body-lg leading-relaxed text-muted">@for (part of parts; track $index) {@if (part.href) {<a [href]="part.href" (click)="jump.emit({ id: part.href.slice(1), event: $event })" class="marker text-fg no-underline">{{ part.text }}</a>} @else {<span>{{ part.text }}</span>}}</p>

          <div class="flex flex-wrap items-center gap-3">
            <a href="#contact" (click)="jump.emit({ id: 'contact', event: $event })" class="btn btn-filled group/hi">
              <app-icon name="hand" sizeClass="wave-hand h-4 w-4" />
              Say hi
            </a>
            <a href="#projects" (click)="jump.emit({ id: 'projects', event: $event })" class="btn btn-ghost group/see">
              See my projects
              <app-icon name="arrow-up-right" sizeClass="h-4 w-4 transition-transform duration-300 group-hover/see:-translate-y-0.5 group-hover/see:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly lead = LEAD;
  /** The lead split into words, so each can light up in turn on scroll. */
  protected readonly words = LEAD.split(/\s+/);
  protected readonly parts = segment(REST.join(' '));
  protected readonly images = IMAGES;

  /** Asks the shell to scroll to a section, so the fixed header offset is respected. */
  readonly jump = output<{ id: string; event: Event }>();

  protected readonly stickers: readonly { text: string; icon: IconName; place: string; delay: string }[] = [
    { text: 'UDSM, Class of 2026', icon: 'graduation-cap', place: 'right-2 top-[12%] sm:-right-8', delay: '0s' },
    { text: 'Dar es Salaam', icon: 'map-pin', place: 'left-2 top-[48%] sm:-left-8', delay: '-1.2s' },
    { text: 'Flutter + Angular', icon: 'code', place: 'right-2 bottom-[10%] sm:-right-6', delay: '-2.4s' },
  ];
}
