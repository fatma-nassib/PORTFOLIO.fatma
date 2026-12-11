import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, output, signal } from '@angular/core';

import { CERTIFICATIONS, type Certification } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Spotlight } from '../shared/spotlight.directive';
import { Stagger } from '../shared/stagger.directive';

@Component({
  selector: 'app-certifications',
  imports: [SectionHeading, Stagger, Spotlight],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="certifications"
      class="page-section scroll-mt-24"
    >
      <app-section-heading text="Certifications" index="05" subtitle="Certifications and training." />

      <div appStagger [staggerGap]="60" [staggerMax]="420" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        @for (cert of visible(); track cert.name) {
          <article appSpotlight class="card-outline group flex flex-col p-6">
            <h3 class="text-base font-semibold leading-snug text-fg">{{ cert.name }}</h3>
            <p class="mt-2 text-sm text-muted">{{ cert.issuer }}</p>
            <p class="mt-1 text-xs uppercase tracking-[0.14em] text-muted-soft">Issued {{ cert.issued }}</p>

            @if (cert.url) {
              <a
                [href]="assetUrl(cert.url)"
                target="_blank"
                rel="noopener noreferrer"
                (click)="certificateOpened.emit(cert)"
                class="mt-auto inline-block pt-4 text-sm font-medium text-accent transition-colors hover:text-fg"
              >
                View Certificate
                <span class="sr-only">(opens in a new tab)</span>
              </a>
            } @else {
              <p class="mt-auto pt-4 text-sm text-muted-soft">Certificate available on request.</p>
            }
          </article>
        }
      </div>

      @if (hiddenCount() > 0 || showAll()) {
        <div class="mt-8 flex justify-center">
          <button
            type="button"
            class="rounded-[20px] border border-line-strong px-5 py-2.5 text-sm text-fg transition-[background-color,color,transform] duration-200 hover:bg-fg hover:text-canvas active:scale-[0.97]"
            [attr.aria-expanded]="showAll()"
            (click)="toggle()"
          >
            {{ showAll() ? 'Show fewer' : 'Show all ' + certifications.length + ' certificates' }}
          </button>
        </div>
      }
    </section>
  `,
})
export class Certifications {
  private readonly document = inject(DOCUMENT);

  protected readonly certifications = CERTIFICATIONS;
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
