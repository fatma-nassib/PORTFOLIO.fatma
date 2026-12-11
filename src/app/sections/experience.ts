import { ChangeDetectionStrategy, Component } from '@angular/core';

import { EDUCATION, EXPERIENCE, LEADERSHIP, type Experience as Job } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';
import { CountUp } from '../shared/count-up.directive';
import { Icon, type IconName } from '../shared/icon';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** "02 Sep 2026" or "Sep 2026" -> months since year 0. */
function monthIndex(text: string): number {
  const parts = text.trim().split(/\s+/);
  const year = Number(parts[parts.length - 1]);
  const month = MONTHS.indexOf(parts[parts.length - 2]?.toLowerCase() ?? '');
  return year * 12 + Math.max(month, 0);
}

/** Inclusive length of a "start - end" period, in months. */
function monthsIn(period: string): number {
  const [start, end] = period.split(' - ');
  return end ? monthIndex(end) - monthIndex(start) + 1 : 1;
}

/** Distinct calendar months covered by any role, so overlapping roles count once. */
function monthsCovered(periods: readonly string[]): number {
  const months = new Set<number>();
  for (const period of periods) {
    const [start, end] = period.split(' - ');
    for (let m = monthIndex(start); m <= monthIndex(end ?? start); m++) months.add(m);
  }
  return months.size;
}

/**
 * Experience as a timeline. The rail fills and each role's node lights up as
 * it scrolls past; roles carry an icon, a length and a location.
 */
@Component({
  selector: 'app-experience',
  imports: [SectionHeading, Stagger, CountUp, Icon],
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

      <!-- At a glance. -->
      <ul appStagger [staggerGap]="90" class="flex flex-wrap gap-3">
        @for (stat of stats; track stat.label) {
          <li class="stat-chip group inline-flex items-center gap-3 rounded-full border border-line bg-surface/40 py-2 pl-2 pr-5 transition-colors duration-300 hover:border-line-strong">
            <span class="grid h-9 w-9 place-items-center rounded-full bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-canvas">
              <app-icon [name]="stat.icon" sizeClass="wiggle h-4 w-4" />
            </span>
            <span class="screamer text-3xl leading-none" [appCountUp]="stat.value">{{ stat.value }}</span>
            <span class="mono text-[11px] uppercase text-muted-soft">{{ stat.label }}</span>
          </li>
        }
      </ul>

      <ol class="flex flex-col">
        @for (job of experience; track job.role + job.company; let first = $first; let last = $last) {
          <li class="job group grid gap-4 md:grid-cols-12 md:gap-8">
            <!-- When and where. -->
            <div class="flex flex-wrap items-center gap-2 md:col-span-3 md:flex-col md:items-start md:pt-9">
              <span class="mono text-xs uppercase text-fg/80">{{ job.period }}</span>
              <span class="mono inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[10px] uppercase text-muted">
                <app-icon name="clock" sizeClass="h-3 w-3 text-accent" />
                {{ lengthOf(job) }}
              </span>
              <span class="mono inline-flex items-center gap-1.5 text-[10px] uppercase text-muted-soft">
                <app-icon [name]="job.location.toLowerCase().includes('remote') ? 'globe' : 'map-pin'" sizeClass="h-3 w-3" />
                {{ job.location }}
              </span>
            </div>

            <!-- Rail, node and the role itself. -->
            <div class="relative pb-12 pl-16 md:col-span-9 md:pt-8">
              @if (!last) {
                <span class="absolute bottom-0 left-[19px] w-px bg-line-strong/25" [class]="first ? 'top-5 md:top-[3.25rem]' : 'top-0'" aria-hidden="true"></span>
                <span class="rail-fill absolute bottom-0 left-[19px] w-[2px] -translate-x-[0.5px] origin-top bg-accent" [class]="first ? 'top-5 md:top-[3.25rem]' : 'top-0'" aria-hidden="true"></span>
              } @else {
                <span class="absolute left-[19px] top-0 h-5 w-px bg-line-strong/25 md:h-[3.25rem]" aria-hidden="true"></span>
              }
              <span
                class="node absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-line bg-canvas text-accent md:top-8"
                aria-hidden="true"
              >
                <app-icon [name]="iconOf(job)" sizeClass="node-icon h-4 w-4" />
              </span>

              <div class="job-card -mx-4 -mt-2 rounded-2xl px-4 pb-4 pt-2 transition-colors duration-500 group-hover:bg-surface">
                <div class="flex flex-wrap items-center gap-3">
                  <h3 class="text-xl transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-1 md:text-[22px]">{{ job.role }}</h3>
                </div>
                <p class="mt-1 text-[15px] font-medium text-accent">{{ job.company }}</p>

                <ul appStagger [staggerGap]="120" class="mt-5 flex max-w-3xl flex-col gap-2 text-muted">
                  @for (highlight of job.highlights; track highlight) {
                    <li class="relative pl-6 leading-relaxed">
                      <span class="absolute left-0 top-[0.7em] h-px w-3 bg-accent transition-[width] duration-500 group-hover:w-4" aria-hidden="true"></span>
                      {{ highlight }}
                    </li>
                  }
                </ul>
              </div>
            </div>
          </li>
        }
      </ol>

      <!-- Education: a navy band, one card per qualification. -->
      <div class="edu panel-ink rounded-[28px] p-8 md:p-12">
        <div class="mb-10 flex items-center gap-3 border-b border-white/10 pb-6">
          <span class="grid h-10 w-10 place-items-center rounded-full bg-accent-soft/15 text-accent-soft">
            <app-icon name="graduation-cap" sizeClass="cap-toss h-5 w-5" />
          </span>
          <p class="eyebrow text-white/80">Education</p>
          <span class="mono ml-auto inline-flex items-center gap-2 rounded-full border border-white/15 py-1 pl-2 pr-3 text-[10px] uppercase text-white/70">
            <app-icon name="medal" sizeClass="medal-swing h-3.5 w-3.5 text-accent-soft" />
            <span class="text-[13px] text-panel-fg" [appCountUp]="honours">{{ honours }}</span>
            school honours
          </span>
        </div>
        <ul appStagger [staggerGap]="110" class="grid gap-4 md:grid-cols-3">
          @for (entry of education; track entry.qualification) {
            <li class="flex flex-col rounded-2xl border border-white/10 p-5 transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:border-white/25 hover:bg-white/5">
              <p class="mono inline-flex items-center gap-1.5 text-[11px] uppercase text-accent-soft">
                <app-icon name="calendar" sizeClass="h-3 w-3" />
                {{ entry.period }}
              </p>
              <h4 class="mt-3 text-lg !text-white">{{ entry.qualification }}</h4>
              <p class="mt-2 text-sm text-white/65">{{ entry.institution }}</p>
              @if (entry.detail) {
                <p class="mt-3 text-sm text-white/80">{{ entry.detail }}</p>
              }

              @if (entry.awards?.length) {
                <ul class="mt-5 flex flex-col gap-2">
                  @for (award of entry.awards; track award) {
                    <li class="award group/award flex items-start gap-2.5 text-sm text-white/90">
                      <span class="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-panel">
                        <app-icon [name]="award.startsWith('Best Student') ? 'crown' : 'badge-check'" sizeClass="award-icon h-3.5 w-3.5" />
                      </span>
                      <span class="pt-0.5">{{ award }}</span>
                    </li>
                  }
                </ul>
              }

              @if (entry.bestIn?.length) {
                <div class="mt-5">
                  <p class="mono mb-2 flex items-center gap-1.5 text-[10px] uppercase text-white/50">
                    <app-icon name="medal" sizeClass="h-3 w-3 text-accent-soft" />
                    Best student in
                  </p>
                  <ul appStagger [staggerGap]="60" class="flex flex-wrap gap-1.5">
                    @for (subject of entry.bestIn; track subject) {
                      <li class="rounded-full border border-accent-soft/40 bg-accent-soft/10 px-2.5 py-1 text-[12px] text-white/90 transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-accent-soft/25">{{ subject }}</li>
                    }
                  </ul>
                </div>
              }
            </li>
          }
        </ul>
      </div>

      <!-- Leadership. -->
      <div class="grid gap-6 border-y border-line py-8 md:grid-cols-12">
        <div class="flex items-center gap-3 md:col-span-3">
          <span class="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent">
            <app-icon name="trophy" sizeClass="trophy h-5 w-5" />
          </span>
          <p class="eyebrow text-muted">Leadership</p>
        </div>
        <ul appStagger [staggerGap]="110" class="grid gap-3 sm:grid-cols-2 md:col-span-9">
          @for (item of leadership; track item) {
            <li class="group/lead flex items-start gap-3 rounded-2xl border border-line p-5 transition-[background-color,border-color,transform] duration-500 ease-[var(--ease-out-quart)] hover:-translate-y-1 hover:border-line-strong hover:bg-surface">
              <app-icon name="star" sizeClass="mt-1 h-4 w-4 shrink-0 text-accent transition-transform duration-500 group-hover/lead:rotate-[72deg] group-hover/lead:scale-125" />
              <span>
                <h4 class="text-lg">{{ roleOf(item) }}</h4>
                <p class="mt-1 text-sm text-muted">{{ detailOf(item) }}</p>
              </span>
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
  /** Subject prizes plus other awards across all schools. */
  protected readonly honours = EDUCATION.reduce(
    (sum, entry) => sum + (entry.bestIn?.length ?? 0) + (entry.awards?.length ?? 0),
    0,
  );
  protected readonly leadership = LEADERSHIP;

  protected readonly stats: readonly { label: string; value: number; icon: IconName }[] = [
    { label: 'Roles', value: EXPERIENCE.length, icon: 'briefcase' },
    {
      label: 'Months in the field',
      value: monthsCovered(EXPERIENCE.map((job) => job.period)),
      icon: 'clock',
    },
    {
      label: 'Remote roles',
      value: EXPERIENCE.filter((job) => job.location.toLowerCase().includes('remote')).length,
      icon: 'globe',
    },
  ];

  /** An icon for each kind of role, read from its title. */
  protected iconOf(job: Job): IconName {
    const role = job.role.toLowerCase();
    if (role.includes('tester')) return 'bug';
    if (role.includes('conference')) return 'presentation';
    if (role.includes('mentor')) return 'users';
    if (role.includes('project manager')) return 'kanban';
    if (job.company.includes('DHIS2')) return 'heart-pulse';
    if (role.includes('technician')) return 'network';
    return 'code';
  }

  protected lengthOf(job: Job): string {
    if (job.duration) {
      return job.duration;
    }
    const months = monthsIn(job.period);
    if (months >= 12 && months % 12 === 0) {
      return months === 12 ? '1 year' : `${months / 12} years`;
    }
    return months === 1 ? '1 month' : `${months} months`;
  }

  /** "Role, Org, Dates" -> "Role" */
  protected roleOf(item: string): string {
    return item.split(',')[0].trim();
  }

  /** "Role, Org, Dates" -> "Org, Dates" */
  protected detailOf(item: string): string {
    return item.split(',').slice(1).join(',').trim();
  }
}
