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
            <div class="mono flex flex-wrap gap-x-4 gap-y-1 text-xs uppercase text-muted-soft md:col-span-3 md:flex-col md:pt-2">
              <span class="text-fg/80">{{ job.period }}</span>
              <span>{{ job.location }}</span>
            </div>

            <div class="md:col-span-9">
              <div class="flex items-start justify-between gap-6">
                <div>
                  <h3 class="text-[clamp(26px,2.6vw,36px)] leading-[1.05] transition-colors duration-300 group-hover:text-accent">
                    {{ job.role }}
                  </h3>
                  <p class="mt-2 text-[15px] font-semibold text-accent">{{ job.company }}</p>
                </div>
                <span
                  class="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas md:grid"
                  aria-hidden="true"
                >
                  <app-icon name="arrow-up-right" sizeClass="h-4 w-4" />
                </span>
              </div>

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

      <div appStagger [staggerGap]="120" class="grid gap-5 lg:grid-cols-12">
        <div class="panel-ink relative overflow-hidden rounded-[28px] p-8 md:p-10 lg:col-span-7">
          <span class="kanga absolute inset-x-0 top-0 text-accent-soft/40" aria-hidden="true"></span>
          <div class="mb-8 flex items-center gap-3">
            <app-icon name="graduation-cap" sizeClass="h-5 w-5 text-accent-soft" />
            <h3 class="mono text-xs uppercase tracking-[0.12em]">Education</h3>
          </div>
          <ul class="flex flex-col divide-y divide-white/10">
            @for (entry of education; track entry.qualification) {
              <li class="py-5 first:pt-0 last:pb-0">
                <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h4 class="text-2xl leading-tight md:text-[28px]">{{ entry.qualification }}</h4>
                  <p class="mono text-xs uppercase text-white/55">{{ entry.period }}</p>
                </div>
                <p class="mt-1.5 text-sm text-white/70">{{ entry.institution }}</p>
                @if (entry.detail) {
                  <p class="mt-1 text-sm text-accent-soft">{{ entry.detail }}</p>
                }
              </li>
            }
          </ul>
        </div>

        <div class="rounded-[28px] border border-line bg-accent/[0.07] p-8 md:p-10 lg:col-span-5">
          <div class="mb-8 flex items-center gap-3">
            <app-icon name="award" sizeClass="h-5 w-5 text-accent" />
            <h3 class="mono text-xs uppercase tracking-[0.12em]">Leadership</h3>
          </div>
          <ul class="flex flex-col gap-6">
            @for (item of leadership; track item) {
              <li class="border-l-2 border-accent pl-5">
                <p class="font-display text-2xl leading-snug text-fg">{{ roleOf(item) }}</p>
                <p class="mt-1 text-sm text-muted">{{ detailOf(item) }}</p>
              </li>
            }
          </ul>
        </div>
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
