import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Editorial section heading: a large outlined numeral beside the label and a
 * serif title whose last words (`accent`) are set in italic accent colour,
 * with the subtitle beneath it as a standfirst.
 * Colours come from tokens, so it works on cream and inside colour bands.
 */
@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-start gap-5 border-t border-line pt-8 md:gap-8">
      @if (index()) {
        <span class="numeral shrink-0 text-[clamp(64px,8vw,120px)]" aria-hidden="true">{{ index() }}</span>
      }
      <div class="flex min-w-0 flex-col gap-4">
        <span class="eyebrow text-muted">{{ eyebrow() || text() }}</span>
        <h2 class="screamer size-heading">
          <span class="title-mask"><span>
            {{ text() }}
            @if (accent()) {
              <span class="accent-italic">{{ accent() }}</span>
            }
          </span></span>
        </h2>
        @if (subtitle()) {
          <p class="mt-2 max-w-xl text-body-lg leading-relaxed text-muted">{{ subtitle() }}</p>
        }
      </div>
    </div>
  `,
})
export class SectionHeading {
  readonly text = input.required<string>();
  /** Trailing words set in italic accent colour, e.g. text="Selected" accent="work". */
  readonly accent = input<string>('');
  readonly subtitle = input<string>('');
  /** Small mono label; defaults to the title. */
  readonly eyebrow = input<string>('');
  /** Two-digit section number, e.g. "01". */
  readonly index = input<string>('');
}
