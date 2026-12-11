import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';

import { CERTIFICATIONS, type Certification } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';
import { CountUp } from '../shared/count-up.directive';
import { Icon, type IconName } from '../shared/icon';

type Area = Certification['focus'];
type Filter = 'all' | Area;

/**
 * Certificates as a ledger. The area tiles double as filters; each row carries
 * a small seal for its area that "stamps" down on hover.
 */
@Component({
  selector: 'app-certifications',
  imports: [SectionHeading, Stagger, NgTemplateOutlet, CountUp, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="certifications" class="page-section">
      <app-section-heading
        text="Certified &"
        accent="trained"
        index="05"
        eyebrow="Certificates"
        subtitle="Networking, security, data and health-information training, with the certificates to open."
      />

      <!-- Area tiles: totals that also filter the list. -->
      <div role="group" aria-label="Filter certificates by area" class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        @for (tile of tiles; track tile.key; let first = $first) {
          <button
            type="button"
            (click)="pick(tile.key)"
            [attr.aria-pressed]="filter() === tile.key"
            class="cert-tile group flex flex-col justify-between gap-6 rounded-[20px] border p-5 text-left transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1"
            [class]="filter() === tile.key
              ? 'border-panel bg-panel text-panel-fg'
              : 'border-line bg-surface/40 text-fg hover:border-line-strong'"
            [class.col-span-2]="first"
            [class.sm:col-span-1]="first"
          >
            <span class="flex items-center justify-between">
              <span
                class="grid h-9 w-9 place-items-center rounded-full transition-colors duration-500"
                [class]="filter() === tile.key ? 'bg-accent-soft text-panel' : 'bg-accent/10 text-accent'"
              >
                <app-icon [name]="tile.icon" [sizeClass]="'tile-icon h-4 w-4 ' + tile.motion" />
              </span>
              @if (filter() === tile.key) {
                <span class="mono pop-in text-[10px] uppercase text-accent-soft">Showing</span>
              }
            </span>
            <span>
              <span class="screamer block text-5xl" [appCountUp]="tile.count">{{ tile.count }}</span>
              <span
                class="mono mt-2 block text-[11px] uppercase transition-colors duration-500"
                [class]="filter() === tile.key ? 'text-panel-fg/70' : 'text-muted-soft'"
              >{{ tile.label }}</span>
            </span>
          </button>
        }
      </div>

      <p class="mt-8 flex items-center gap-2 text-sm text-muted" aria-live="polite">
        <app-icon name="award" sizeClass="twinkle h-4 w-4 text-accent" />
        {{ caption() }}
      </p>

      @for (key of [filter() + showAll()]; track key) {
        <ol appStagger [staggerGap]="45" [staggerMax]="500" class="mt-4 border-b border-line">
          @for (cert of visible(); track cert.name; let i = $index) {
            @if (i === 0 || yearOf(visible()[i - 1]) !== yearOf(cert)) {
              <li class="year-row flex items-end gap-4 pb-3 pt-10 first:pt-4" aria-hidden="true">
                <span class="numeral text-[56px] md:text-[72px]">{{ yearOf(cert) }}</span>
                <span class="mono mb-2 text-[11px] uppercase text-muted-soft">{{ countIn(yearOf(cert)) }} {{ countIn(yearOf(cert)) === 1 ? 'certificate' : 'certificates' }}</span>
                <span class="mb-3 h-px flex-1 bg-line"></span>
              </li>
            }
            <li
              class="rule-draw"
              (mouseenter)="showPreview(cert, $event)"
              (mousemove)="movePreview($event)"
              (mouseleave)="preview.set(null)"
            >
              @if (cert.url) {
                <a
                  [href]="assetUrl(cert.url)"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="certificateOpened.emit(cert)"
                  class="cert-row group relative isolate grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 py-5 md:grid-cols-12 md:gap-x-8"
                >
                  <ng-container *ngTemplateOutlet="row; context: { $implicit: cert }" />
                  <span class="mono hidden items-center justify-end gap-2 text-[11px] uppercase text-fg transition-colors group-hover:text-accent md:col-span-2 md:flex">
                    <app-icon name="file-text" sizeClass="h-3.5 w-3.5" />
                    View
                    <app-icon name="arrow-up-right" sizeClass="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <span class="sr-only">(opens in a new tab)</span>
                </a>
              } @else {
                <div class="cert-row group relative isolate grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 py-5 md:grid-cols-12 md:gap-x-8">
                  <ng-container *ngTemplateOutlet="row; context: { $implicit: cert }" />
                  <span class="mono hidden justify-end text-[11px] uppercase text-muted-soft md:col-span-2 md:flex">On request</span>
                </div>
              }
            </li>
          }
        </ol>
      }

      <ng-template #row let-cert>
        <span
          class="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-xl bg-surface transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:scale-x-100"
          aria-hidden="true"
        ></span>

        <!-- Seal: dashed ring turns slowly; the badge stamps down on hover. -->
        @if (thumbOf(cert); as thumb) {
          <img
            [src]="thumb"
            alt=""
            loading="lazy"
            class="row-span-2 h-14 w-20 rounded-md border border-line object-cover object-top shadow-sm md:hidden"
          />
        } @else {
          <span class="row-span-2 grid h-14 w-20 place-items-center rounded-md border border-dashed border-line text-accent md:hidden" aria-hidden="true">
            <app-icon [name]="iconOf(cert)" sizeClass="h-5 w-5" />
          </span>
        }
        <span class="relative hidden h-12 w-12 place-items-center md:col-span-1 md:grid" aria-hidden="true">
          <svg viewBox="0 0 48 48" class="seal-ring absolute inset-0 h-full w-full text-accent/50">
            <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="2 4" />
          </svg>
          <span class="seal-badge grid h-9 w-9 place-items-center rounded-full bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-canvas">
            <app-icon [name]="iconOf(cert)" sizeClass="h-4 w-4" />
          </span>
        </span>

        <span class="mono text-[11px] uppercase text-accent md:col-span-2">{{ cert.issued }}</span>
        <span class="col-start-2 md:col-span-5 md:col-start-auto">
          <span class="block text-lg font-semibold leading-snug tracking-[-0.01em] text-fg transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1">
            {{ cert.name }}
          </span>
          <span class="mt-1 block text-sm text-muted">{{ cert.issuer }}</span>
        </span>
        <span class="mono hidden text-[11px] uppercase text-muted-soft md:col-span-2 md:block">{{ areaOf(cert) }}</span>
      </ng-template>

      @if (filter() === 'all') {
        <div class="mt-10 flex justify-center">
          <button
            type="button"
            class="btn btn-ghost group/more"
            [attr.aria-expanded]="showAll()"
            (click)="toggle()"
          >
            {{ showAll() ? 'Show fewer' : 'Show all ' + certifications.length + ' certificates' }}
            <app-icon
              name="chevron-down"
              [sizeClass]="'h-4 w-4 transition-transform duration-300 ' + (showAll() ? 'rotate-180' : 'group-hover/more:translate-y-0.5')"
            />
          </button>
        </div>
      }
      <!-- Floating preview of the certificate under the pointer (mouse only). -->
      @if (preview(); as p) {
        <div
          class="cert-preview pointer-events-none fixed left-0 top-0 z-[60] hidden w-[300px] md:block"
          [style.transform]="'translate3d(' + p.x + 'px,' + p.y + 'px,0)'"
          aria-hidden="true"
        >
          <div class="cert-preview-card overflow-hidden rounded-xl border border-line bg-canvas p-2 shadow-[0_30px_60px_-25px_rgb(20_26_51/0.55)]">
            <img [src]="p.src" alt="" class="w-full rounded-lg" />
            <p class="mono flex items-center gap-1.5 px-1 pb-0.5 pt-2 text-[10px] uppercase text-muted-soft">
              <app-icon name="file-text" sizeClass="h-3 w-3 text-accent" />
              Click to open the full PDF
            </p>
          </div>
        </div>
      }
    </section>
  `,
})
export class Certifications {
  private readonly document = inject(DOCUMENT);

  protected readonly certifications = CERTIFICATIONS;

  private readonly meta: Record<Area, { label: string; icon: IconName; motion: string }> = {
    infrastructure: { label: 'Networks & security', icon: 'shield-check', motion: 'tile-pulse' },
    product: { label: 'Leadership & programmes', icon: 'users', motion: 'tile-bob' },
    engineering: { label: 'Engineering', icon: 'code', motion: 'tile-wiggle' },
    data: { label: 'Data', icon: 'database', motion: 'tile-stack' },
  };

  protected areaOf(cert: Certification): string {
    return this.meta[cert.focus].label;
  }

  protected iconOf(cert: Certification): IconName {
    return this.meta[cert.focus].icon;
  }

  protected readonly tiles: readonly { key: Filter; label: string; icon: IconName; motion: string; count: number }[] = [
    { key: 'all', label: 'All certificates', icon: 'layout-grid', motion: 'tile-spin', count: CERTIFICATIONS.length },
    ...(Object.keys(this.meta) as Area[])
      .map((key) => ({ key, ...this.meta[key], count: CERTIFICATIONS.filter((c) => c.focus === key).length }))
      .sort((a, b) => b.count - a.count),
  ];

  protected readonly filter = signal<Filter>('all');

  /** First-page previews, rendered from each PDF into images/certs. */
  protected thumbOf(cert: Certification): string | null {
    if (!cert.url) return null;
    const slug = cert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `images/certs/${slug}.jpg`;
  }

  protected yearOf(cert: Certification): string {
    return cert.issued.slice(-4);
  }

  protected countIn(year: string): number {
    return this.visible().filter((cert) => this.yearOf(cert) === year).length;
  }

  protected readonly preview = signal<{ src: string; x: number; y: number } | null>(null);
  private readonly finePointer =
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  protected showPreview(cert: Certification, event: MouseEvent): void {
    const src = this.thumbOf(cert);
    if (!src || !this.finePointer) return;
    this.preview.set({ src, ...this.place(event) });
  }

  protected movePreview(event: MouseEvent): void {
    const current = this.preview();
    if (current) this.preview.set({ src: current.src, ...this.place(event) });
  }

  /** Sit the card beside the pointer, flipped to stay inside the window. */
  private place(event: MouseEvent): { x: number; y: number } {
    const w = 300;
    const h = 260;
    const x = event.clientX + 28 + w > window.innerWidth ? event.clientX - w - 28 : event.clientX + 28;
    const y = Math.min(Math.max(event.clientY - h / 2, 16), window.innerHeight - h - 16);
    return { x, y };
  }
  protected readonly showAll = signal(false);

  /** Newest first; before "Show all", only the featured ones. */
  private readonly ordered = [...CERTIFICATIONS].sort((a, b) => this.when(b) - this.when(a));

  /** Sortable value for "May 2025" or "2025" (year-only sorts to the end of its year). */
  private when(cert: Certification): number {
    const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
    const [first, second] = cert.issued.split(' ');
    const year = Number(second ?? first);
    const month = second ? months.indexOf(first.toLowerCase()) : -1;
    return year * 100 + month;
  }

  protected readonly visible = computed(() => {
    const filter = this.filter();
    if (filter !== 'all') {
      return this.ordered.filter((cert) => cert.focus === filter);
    }
    return this.showAll() ? this.ordered : this.ordered.filter((cert) => cert.featured);
  });

  protected readonly caption = computed(() => {
    const filter = this.filter();
    const count = this.visible().length;
    if (filter !== 'all') {
      return `${count} in ${this.meta[filter].label.toLowerCase()}. Tap “All certificates” to reset.`;
    }
    return this.showAll()
      ? `All ${CERTIFICATIONS.length} of them, and counting.`
      : `${CERTIFICATIONS.length} certificates and counting. Here are the highlights.`;
  });

  protected pick(key: Filter): void {
    this.filter.set(key);
    this.showAll.set(false);
  }

  protected toggle(): void {
    const collapsing = this.showAll();
    this.showAll.set(!collapsing);
    // Collapsing removes a lot of height; bring the section back into view.
    if (collapsing) {
      this.document.getElementById('certifications')?.scrollIntoView({ block: 'start' });
    }
  }

  readonly certificateOpened = output<Certification>();

  protected assetUrl(path: string): string {
    return new URL(path.replace(/^\/+/, ''), this.document.baseURI).href;
  }
}
