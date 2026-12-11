import { ChangeDetectionStrategy, Component } from '@angular/core';

import { EDUCATION, EXPERIENCE, LEADERSHIP } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, Stagger, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="page-section">
      <app-section-heading
        text="Where I’ve"
        accent="worked"
        index="03"
        eyebrow="Experience"
        subtitle="Roles in software, testing, IT support and mentoring, most recent first."
      />

      <ol appStagger [staggerGap]="90" class="border-b border-line">
        @for (job of experience; track job.role + job.company) {
          <li class="group grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8 md:py-10">
            <div class="mono flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase text-muted-soft md:col-span-3 md:flex-col md:pt-1">
              <span class="text-fg/80">{{ job.period }}</span>
              <span>{{ job.location }}</span>
            </div>

            <div class="md:col-span-9">
              <h3 class="text-xl md:text-[22px]">{{ job.role }}</h3>
              <p class="mt-1 text-[15px] font-medium text-accent">{{ job.company }}</p>

              <ul class="mt-5 flex max-w-3xl flex-col gap-2 text-muted">
                @for (highlight of job.highlights; track highlight) {
                  <li class="relative pl-6 leading-relaxed">
                    <span class="absolute left-0 top-[0.7em] h-px w-3 bg-accent" aria-hidden="true"></span>
                    {{ highlight }}
                  </li>
                }
              </ul>
            </div>
          </li>
        }
      </ol>

      <!-- Education: a navy band, one column per qualification. -->
      <div class="panel-ink rounded-[28px] p-8 md:p-12">
        <div class="mb-10 flex items-center gap-3 border-b border-white/10 pb-6">
          <app-icon name="graduation-cap" sizeClass="h-5 w-5 text-accent-soft" />
          <p class="eyebrow text-white/80">Education</p>
        </div>
        <ul appStagger [staggerGap]="110" class="grid gap-10 md:grid-cols-3 md:gap-8">
          @for (entry of education; track entry.qualification) {
            <li class="flex flex-col">
              <p class="mono text-[11px] uppercase text-accent-soft">{{ entry.period }}</p>
              <h4 class="mt-3 text-lg !text-white">{{ entry.qualification }}</h4>
              <p class="mt-2 text-sm text-white/65">{{ entry.institution }}</p>
              @if (entry.detail) {
                <p class="mt-3 text-sm text-white/80">{{ entry.detail }}</p>
              }
            </li>
          }
        </ul>
      </div>

      <!-- Leadership: two quiet entries, side by side. -->
      <div class="grid gap-6 border-y border-line py-8 md:grid-cols-12">
        <div class="flex items-center gap-3 md:col-span-3">
          <app-icon name="award" sizeClass="h-5 w-5 text-accent" />
          <p class="eyebrow text-muted">Leadership</p>
        </div>
        <ul class="grid gap-6 sm:grid-cols-2 md:col-span-9">
          @for (item of leadership; track item) {
            <li>
              <h4 class="text-lg">{{ roleOf(item) }}</h4>
              <p class="mt-1 text-sm text-muted">{{ detailOf(item) }}</p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class Experience {
  protected readonly experience = EXPERIENCE;
  protected readonly education = EDUCATION;
  protected readonly leadership = LEADERSHIP;

  /** "Role, Org, Dates" -> "Role" */
  protected roleOf(item: string): string {
    return item.split(',')[0].trim();
  }

  /** "Role, Org, Dates" -> "Org, Dates" */
  protected detailOf(item: string): string {
    return item.split(',').slice(1).join(',').trim();
  }
}
