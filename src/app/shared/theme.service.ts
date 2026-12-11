import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'fatma-theme';

/**
 * Owns the active theme.
 *
 * Cream is the default; dark uses the same restrained editorial palette. The choice is
 * persisted and written to `<html data-theme>` (also `<html class="dark">` so
 * the palette variables in styles.css apply), and the browser chrome colour is
 * kept in step with the canvas.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);

  readonly theme = signal<Theme>(this.initialTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    effect(() => this.apply(this.theme()));
  }

  /**
   * Flips the theme. Given the click point, the new theme spreads out from it
   * in a circle (View Transitions API); without support, or with reduced
   * motion, it simply switches.
   */
  toggle(origin?: { x: number; y: number }): void {
    const next: Theme = this.theme() === 'light' ? 'dark' : 'light';
    const view = this.document.defaultView;
    const doc = this.document as Document & {
      startViewTransition?: (update: () => void) => { ready: Promise<void> };
    };
    const reduced = view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!origin || !view || !doc.startViewTransition || reduced) {
      this.theme.set(next);
      return;
    }

    const transition = doc.startViewTransition(() => {
      this.theme.set(next);
      // Apply now: the transition snapshots the DOM as soon as this returns.
      this.apply(next);
    });

    const radius = Math.hypot(
      Math.max(origin.x, view.innerWidth - origin.x),
      Math.max(origin.y, view.innerHeight - origin.y),
    );
    transition.ready
      .then(() => {
        this.document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${origin.x}px ${origin.y}px)`,
              `circle(${radius}px at ${origin.x}px ${origin.y}px)`,
            ],
          },
          {
            duration: 750,
            easing: 'cubic-bezier(0.32, 0.72, 0, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => undefined);
  }

  private initialTheme(): Theme {
    const stored = this.readStored();
    if (stored) {
      return stored;
    }
    const prefersDark = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  private readStored(): Theme | null {
    try {
      const value = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private apply(theme: Theme): void {
    const root = this.document.documentElement;
    root.dataset['theme'] = theme;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;

    const meta = this.document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute('content', theme === 'dark' ? '#0d1122' : '#f5f0e6');

    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Private mode with storage disabled, the in-memory choice still works.
    }
  }
}
