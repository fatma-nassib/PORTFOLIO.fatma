import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { Icon } from './icon';
import { ThemeService } from './theme.service';

/** Icon-only theme switch. */
@Component({
  selector: 'app-theme-toggle',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="onClick($event)"
      [attr.aria-label]="themes.isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
      [attr.title]="themes.isDark() ? 'Light mode' : 'Dark mode'"
      [attr.aria-pressed]="themes.isDark()"
      class="group grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-accent hover:text-accent"
    >
      <app-icon
        [name]="themes.isDark() ? 'sun' : 'moon'"
        sizeClass="h-[18px] w-[18px] transition-transform duration-500 group-hover:rotate-[20deg]"
      />
    </button>
  `,
})
export class ThemeToggle {
  protected readonly themes = inject(ThemeService);

  protected onClick(event: MouseEvent): void {
    const button = event.currentTarget as HTMLElement;
    const rect = button.getBoundingClientRect();
    // Keyboard clicks report 0,0; start from the button centre instead.
    this.themes.toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }
}
