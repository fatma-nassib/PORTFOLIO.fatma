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
          @for (cert of visible(); track cert.name) {
            <li class="rule-draw">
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
        <span class="relative row-span-2 grid h-12 w-12 place-items-center md:col-span-1 md:row-span-1" aria-hidden="true">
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
  protected readonly showAll = signal(false);

  /** Featured certificates first; the rest appear after "Show all". */
  private readonly ordered = [
    ...CERTIFICATIONS.filter((cert) => cert.featured),
    ...CERTIFICATIONS.filter((cert) => !cert.featured),
  ];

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
