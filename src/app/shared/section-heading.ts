import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Editorial section heading: a mono index and label over a kanga-border rule,
 * then a serif title whose last words (`accent`) are set in clay italic.
 * The subtitle sits to the right on wide screens, like a standfirst.
 */
@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-8 md:gap-10">
      <div class="flex items-center gap-4 text-muted-soft">
        @if (index()) {
          <span class="eyebrow text-accent">({{ index() }})</span>
        }
        <span class="eyebrow">{{ eyebrow() || text() }}</span>
        <span class="kanga flex-1 text-line opacity-80" aria-hidden="true"></span>
      </div>

      <div class="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
        <h2 class="screamer size-heading">
          {{ text() }}
          @if (accent()) {
            <span class="accent-italic">{{ accent() }}</span>
          }
        </h2>
        @if (subtitle()) {
          <p class="max-w-md text-body-lg leading-relaxed text-muted lg:justify-self-end lg:pb-3">
            {{ subtitle() }}
          </p>
        }
      </div>
    </div>
  `,
})
export class SectionHeading {
  readonly text = input.required<string>();
  /** Trailing words set in italic clay, e.g. text="Selected" accent="work". */
  readonly accent = input<string>('');
  readonly subtitle = input<string>('');
  /** Small mono label; defaults to the title. */
  readonly eyebrow = input<string>('');
  /** Two-digit section number, e.g. "01". */
  readonly index = input<string>('');
}
