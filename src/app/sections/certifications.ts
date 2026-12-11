import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';

import { CERTIFICATIONS, type Certification } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';
import { CountUp } from '../shared/count-up.directive';
import { Icon } from '../shared/icon';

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

      <!-- Totals per area -->
      <dl class="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
        @for (area of areas; track area.key) {
          <div class="flex flex-col-reverse bg-canvas p-5">
            <dt class="mono mt-2 text-[11px] uppercase text-muted-soft">{{ area.label }}</dt>
            <dd class="screamer text-5xl" [appCountUp]="area.count">{{ area.count }}</dd>
          </div>
        }
      </dl>

      <ol appStagger [staggerGap]="45" [staggerMax]="500" class="border-b border-line">
        @for (cert of visible(); track cert.name) {
          <li class="rule-draw">
            @if (cert.url) {
              <a
                [href]="assetUrl(cert.url)"
                target="_blank"
                rel="noopener noreferrer"
                (click)="certificateOpened.emit(cert)"
                class="group relative isolate grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-12"
              >
                <ng-container *ngTemplateOutlet="row; context: { $implicit: cert }" />
                <span class="mono hidden items-center justify-end gap-2 text-[11px] uppercase text-fg transition-colors group-hover:text-accent md:col-span-2 md:flex">
                  View
                  <app-icon name="arrow-up-right" sizeClass="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
                <span class="sr-only">(opens in a new tab)</span>
              </a>
            } @else {
              <div class="relative isolate grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-12">
                <ng-container *ngTemplateOutlet="row; context: { $implicit: cert }" />
                <span class="mono hidden justify-end text-[11px] uppercase text-muted-soft md:col-span-2 md:flex">On request</span>
              </div>
            }
          </li>
        }
      </ol>

      <ng-template #row let-cert>
        <span
          class="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-xl bg-surface transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:scale-x-100"
          aria-hidden="true"
        ></span>
        <span class="mono text-[11px] uppercase text-accent md:col-span-2">{{ cert.issued }}</span>
        <span class="md:col-span-5">
          <span class="block text-lg font-semibold leading-snug tracking-[-0.01em] text-fg transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1">
            {{ cert.name }}
          </span>
          <span class="mt-1 block text-sm text-muted">{{ cert.issuer }}</span>
        </span>
        <span class="mono text-[11px] uppercase text-muted-soft md:col-span-3">{{ areaOf(cert) }}</span>
      </ng-template>

      @if (hiddenCount() > 0 || showAll()) {
        <div class="flex justify-center">
          <button
            type="button"
            class="btn btn-ghost"
            [attr.aria-expanded]="showAll()"
            (click)="toggle()"
          >
            {{ showAll() ? 'Show fewer' : 'Show all ' + certifications.length + ' certificates' }}
            <span aria-hidden="true" class="transition-transform duration-300" [class.rotate-180]="showAll()">↓</span>
          </button>
        </div>
      }
    </section>
  `,
})
export class Certifications {
  private readonly document = inject(DOCUMENT);

  protected readonly certifications = CERTIFICATIONS;
  protected readonly focusLabel: Record<Certification['focus'], string> = {
    engineering: 'Engineering',
    data: 'Data',
    infrastructure: 'Networks & security',
    product: 'Leadership & programmes',
  };
  protected areaOf(cert: Certification): string {
    return this.focusLabel[cert.focus];
  }

  protected readonly areas = (Object.keys(this.focusLabel) as Certification['focus'][])
    .map((key) => ({
      key,
      label: this.focusLabel[key],
      count: CERTIFICATIONS.filter((cert) => cert.focus === key).length,
    }))
    .sort((a, b) => b.count - a.count);
  protected readonly showAll = signal(false);

  /** Featured certificates first; the rest appear after "Show all". */
  private readonly ordered = [
    ...CERTIFICATIONS.filter((cert) => cert.featured),
    ...CERTIFICATIONS.filter((cert) => !cert.featured),
  ];
  protected readonly visible = computed(() =>
    this.showAll() ? this.ordered : this.ordered.filter((cert) => cert.featured),
  );
  protected readonly hiddenCount = computed(() => this.ordered.length - this.visible().length);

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
