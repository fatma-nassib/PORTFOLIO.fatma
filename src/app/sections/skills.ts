import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CERTIFICATIONS, EXPERIENCE, PROJECTS, SKILL_GROUPS, type SkillGroup } from '../data/portfolio.data';
import { SectionHeading } from '../shared/section-heading';
import { Stagger } from '../shared/stagger.directive';
import { Icon, type IconName } from '../shared/icon';

/** Extra words that show a skill was used, where its name alone would not match. */
const ALIASES: Record<string, readonly string[]> = {
  'Git & GitHub': ['github'],
  'LAN Configuration and Maintenance': ['lan'],
  Networking: ['lan', 'network'],
  'IT Technician Support': ['hardware', 'workstations'],
  'REST APIs': ['rest api'],
  Cybersecurity: ['security', 'cyber', 'red and blue teaming'],
};

/** Lower-case, and drop a plural "s" so "REST APIs" meets "REST API". */
function norm(text: string): string {
  return text.toLowerCase().replace(/s\b/g, '');
}

/** Whole-word match, so "Java" does not match "JavaScript" nor "SQL" "PostgreSQL". */
function mentions(haystack: string, needle: string): boolean {
  const escaped = norm(needle).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(norm(haystack));
}

/** Short names for organisations whose full names are long. */
const SHORT: Record<string, string> = {
  'District Health Information Software (DHIS2)': 'DHIS2',
  'Tanzania Revenue Authority (TRA)': 'Tanzania Revenue Authority',
};

/** Projects, roles and certificates whose stack, description or title mention a skill. */
function usedIn(skill: string): string[] {
  const terms = [skill, ...(ALIASES[skill] ?? [])];
  const hit = (text: string) => terms.some((term) => mentions(text, term));
  const projects = PROJECTS.filter((project) =>
    hit([...project.stack, ...(project.parts ?? []).map((part) => part.detail)].join(' | ')),
  ).map((project) => project.title);
  const roles = EXPERIENCE.filter((job) => hit(job.highlights.join(' | '))).map(
    (job) => SHORT[job.company] ?? job.company.split(',')[0],
  );
  const certificates = CERTIFICATIONS.filter((cert) => hit(cert.name)).length;
  const places = [...new Set([...projects, ...roles])];
  if (certificates) {
    places.push(certificates === 1 ? '1 certificate' : `${certificates} certificates`);
  }
  return places;
}

/**
 * Skills on a full-width navy band: one ruled row per discipline, each with an
 * animated icon. Every skill can be hovered, focused or tapped to show where
 * it was actually used, read from the projects and roles on this page.
 */
@Component({
  selector: 'app-skills',
  imports: [SectionHeading, Stagger, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel-ink overflow-x-clip">
    <section id="skills" class="page-section">
      <app-section-heading
        text="Skills &"
        accent="tools"
        index="02"
        eyebrow="Skills"
        subtitle="The languages, frameworks and infrastructure I reach for, grouped by where they sit in a system."
      />

      <p class="flex items-center gap-2 text-sm text-muted">
        <app-icon name="sparkles" sizeClass="twinkle h-4 w-4 text-accent" />
        Hover or tap a skill to see where I’ve used it.
      </p>

      <ol appStagger [staggerGap]="90" class="border-b border-line">
        @for (group of groups; track group.title) {
          <li
            class="skill-row rule-draw group relative isolate grid gap-5 py-8 transition-colors duration-500 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <!-- Hover wash -->
            <span
              class="pointer-events-none absolute inset-y-0 -inset-x-4 -z-10 origin-left scale-x-0 rounded-2xl bg-surface transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-x-100 md:-inset-x-6"
              aria-hidden="true"
            ></span>

            <span
              class="grid h-12 w-12 place-items-center rounded-full border border-line text-accent transition-[background-color,color,border-color,transform] duration-500 group-hover:scale-110 group-hover:border-accent group-hover:bg-accent group-hover:text-panel md:col-span-1"
              aria-hidden="true"
            >
              <app-icon [name]="look(group).icon" [sizeClass]="'h-5 w-5 ' + look(group).motion" />
            </span>

            <div class="md:col-span-4">
              <h3 class="serif text-[clamp(30px,3.2vw,42px)] transition-transform duration-500 ease-[var(--ease-out-quart)] group-hover:translate-x-2">
                {{ group.title }}
              </h3>
              <p class="mt-2 text-sm text-muted">{{ group.summary }}</p>
            </div>

            <ul appStagger [staggerGap]="35" [staggerStart]="150" class="flex flex-wrap content-start gap-2 md:col-span-7 md:pt-2">
              @for (skill of group.skills; track skill.name) {
                @let places = used[skill.name];
                <li
                  class="skill-tag tag relative inline-flex cursor-default items-center gap-2 bg-canvas/60 text-fg/85 outline-none transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-panel focus-visible:border-accent focus-visible:bg-accent focus-visible:text-panel"
                  [attr.tabindex]="places.length ? 0 : null"
                  (mouseenter)="flip($event)"
                  (focus)="flip($event)"
                  [attr.aria-label]="places.length ? skill.name + ', used in ' + places.join(', ') : skill.name"
                >
                  {{ skill.name }}
                  @if (places.length) {
                    <span class="mono grid h-4 min-w-4 place-items-center rounded-full bg-accent/20 px-1 text-[9px] leading-none" aria-hidden="true">{{ places.length }}</span>

                    <!-- Where it was used. -->
                    <span
                      class="skill-pop pointer-events-none absolute bottom-[calc(100%+10px)] left-0 z-20 w-max max-w-[240px] rounded-xl bg-panel-fg p-3 text-left text-panel shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]"
                      aria-hidden="true"
                    >
                      <span class="mono mb-1.5 flex items-center gap-1.5 text-[9px] uppercase text-panel/55">
                        <app-icon name="map-pin" sizeClass="h-3 w-3 text-accent" />
                        Used in
                      </span>
                      @for (place of places; track place) {
                        <span class="block text-[13px] font-medium leading-snug">{{ place }}</span>
                      }
                    </span>
                  }
                </li>
              }
            </ul>
          </li>
        }
      </ol>
    </section>
    </div>
  `,
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;

  /** Where each skill shows up, worked out once from the page's own data. */
  protected readonly used: Record<string, string[]> = Object.fromEntries(
    SKILL_GROUPS.flatMap((group) => group.skills).map((skill) => [skill.name, usedIn(skill.name)]),
  );

  /** Opens the pop-over leftwards when it would run off the right edge. */
  protected flip(event: Event): void {
    const tag = event.currentTarget as HTMLElement;
    tag.classList.toggle('flip-pop', tag.getBoundingClientRect().left + 250 > window.innerWidth);
  }

  protected look(group: SkillGroup): { icon: IconName; motion: string } {
    const title = group.title.toLowerCase();
    if (title.includes('frontend')) return { icon: 'monitor', motion: 'row-wiggle' };
    if (title.includes('backend')) return { icon: 'server', motion: 'row-pulse' };
    if (title.includes('data')) return { icon: 'database', motion: 'row-stack' };
    return { icon: 'shield-check', motion: 'row-pulse' };
  }
}
