import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';

import { NAV_ITEMS, PROFILE } from './data/portfolio.data';
import { Icon } from './shared/icon';
import { ThemeService } from './shared/theme.service';
import { ThemeToggle } from './shared/theme-toggle';
import { Reveal } from './shared/reveal.directive';
import { Magnetic } from './shared/magnetic.directive';
import { About } from './sections/about';
import { Certifications } from './sections/certifications';
import { Contact } from './sections/contact';
import { Experience } from './sections/experience';
import { Hero } from './sections/hero';
import { Interests } from './sections/interests';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';

@Component({
  selector: 'app-root',
  imports: [
    Icon,
    ThemeToggle,
    Reveal,
    Magnetic,
    Hero,
    About,
    Experience,
    Interests,
    Skills,
    Certifications,
    Projects,
    Contact,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[1100] focus:rounded-full focus:bg-fg focus:px-5 focus:py-3 focus:text-caption focus:font-medium focus:text-canvas"
    >
      Skip to content
    </a>

    @if (intro()) {
      <div class="intro-curtain fixed inset-0 z-[1000] grid place-items-center bg-panel text-panel-fg" aria-hidden="true">
        <div class="intro-mark flex flex-col items-center gap-6">
          <span class="arch grid h-24 w-20 place-items-center bg-panel-fg font-display text-5xl italic text-panel">fn</span>
          <span class="font-display text-3xl">Fatma Nassib <span class="italic text-accent-soft">Abdallah</span></span>
          <span class="intro-bar kanga w-56 text-accent-soft"></span>
        </div>
      </div>
    }

    <header
      class="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500"
      [class.border-b]="scrolledPast()"
      [class.border-line-soft]="scrolledPast()"
      [class.bg-canvas/80]="scrolledPast() && !menuOpen()"
      [class.backdrop-blur-xl]="scrolledPast()"
      (keydown.escape)="menuOpen.set(false)"
    >
      <div class="section-shell mx-auto flex max-w-7xl items-center justify-between gap-4 py-4">
        <a
          href="#home"
          (click)="scrollTo('home', $event)"
          class="group flex items-center gap-3"
          aria-label="Fatma Nassib Abdallah, back to top"
        >
          <span
            class="arch grid h-10 w-9 place-items-center bg-fg font-display text-xl italic leading-none text-canvas transition-colors duration-300 group-hover:bg-accent"
            aria-hidden="true"
          >fn</span>
          <span class="hidden leading-tight sm:block">
            <span class="block font-display text-lg">{{ name }}</span>
            <span class="mono block text-[10px] uppercase text-muted-soft">Software · Security · Networks</span>
          </span>
        </a>

        <nav aria-label="Primary" class="hidden xl:block">
          <ul class="flex items-center gap-0.5 rounded-full border border-line-soft bg-canvas/60 p-1 backdrop-blur">
            @for (item of sectionLinks; track item.id) {
              <li>
                <a
                  [attr.href]="'#' + item.id"
                  (click)="scrollTo(item.id, $event)"
                  class="nav-link"
                  [class.is-active]="activeSection() === item.id"
                  [attr.aria-current]="activeSection() === item.id ? 'true' : null"
                >
                  <span class="nav-index">{{ pad($index + 1) }}</span>{{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <a
            href="#contact"
            appMagnetic
            [magneticStrength]="4"
            (click)="scrollTo('contact', $event)"
            class="btn btn-filled hidden px-5 py-2.5 text-caption sm:inline-flex"
          >
            Let’s talk
            <app-icon name="arrow-up-right" sizeClass="h-4 w-4" />
          </a>
          <button
            type="button"
            class="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition hover:border-fg xl:hidden"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="site-menu"
            aria-label="Toggle navigation"
            (click)="menuOpen.set(!menuOpen())"
          >
            <app-icon [name]="menuOpen() ? 'close' : 'menu'" sizeClass="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Reading progress -->
      <span
        class="absolute inset-x-0 bottom-0 h-px origin-left bg-accent transition-opacity duration-300"
        [style.transform]="'scaleX(' + progress() + ')'"
        [style.opacity]="scrolledPast() ? 1 : 0"
        aria-hidden="true"
      ></span>

      @if (menuOpen()) {
        <div id="site-menu" class="h-[calc(100svh-4.75rem)] overflow-y-auto border-t border-line-soft bg-canvas xl:hidden">
          <nav aria-label="Mobile" class="section-shell mx-auto flex max-w-7xl flex-col py-6">
            @for (item of sectionLinks; track item.id) {
              <a
                [attr.href]="'#' + item.id"
                (click)="scrollTo(item.id, $event)"
                class="rise-in flex items-baseline gap-4 border-b border-line-soft py-3 transition-colors hover:text-accent"
                [style.--enter-delay]="$index * 45 + 'ms'"
                [class.text-accent]="activeSection() === item.id"
              >
                <span class="mono text-xs text-accent">{{ pad($index + 1) }}</span>
                <span class="screamer text-[clamp(36px,9vw,56px)]">{{ item.label }}</span>
              </a>
            }
            <span class="kanga mt-8 text-accent/50" aria-hidden="true"></span>
          </nav>
        </div>
      }
    </header>

    <main id="main" class="bg-canvas text-fg">
      <app-hero (cvRequested)="onCvRequested()" />
      <app-about appReveal />
      <app-skills appReveal />
      <app-experience appReveal />
      <app-projects appReveal />
      <app-certifications appReveal (certificateOpened)="onCertificateOpened($event.name)" />
      <app-interests appReveal />
      <app-contact appReveal />
    </main>

    <footer class="section-shell mx-auto max-w-7xl pb-10 pt-4">
      <span class="kanga mb-10 text-accent/50" aria-hidden="true"></span>
      <p class="screamer select-none text-center text-[clamp(44px,10.5vw,168px)] leading-none text-fg/90" aria-hidden="true">
        Fatma <span class="accent-italic">Nassib</span> Abdallah
      </p>
      <div class="mono mt-10 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase text-muted-soft">
        <span>© {{ year }} {{ name }}</span>
        <span>Built with Angular &amp; Tailwind · Dar es Salaam</span>
        <a href="#home" (click)="scrollTo('home', $event)" class="link-draw text-fg">Back to top ↑</a>
      </div>
    </footer>

    <!-- Toast -->
    <div class="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2">
      @if (toast()) {
        <div class="rise-in flex items-center gap-3 rounded-full bg-panel py-2.5 pl-4 pr-5 text-sm text-panel-fg shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)]" role="status">
          <span class="h-2 w-2 rounded-full bg-accent-soft" aria-hidden="true"></span>
          {{ toast() }}
        </div>
      }
    </div>
  `,
})
export class App implements OnInit, OnDestroy {
  protected readonly themes = inject(ThemeService);
  protected readonly navItems = NAV_ITEMS;
  protected readonly name = PROFILE.name;
  protected readonly menuOpen = signal(false);
  protected readonly activeSection = signal('home');
  protected readonly toast = signal('');
  protected readonly scrolledPast = signal(false);
  /** 0 to 1 down the page; drives the hairline under the header. */
  protected readonly progress = signal(0);
  /** First visit in this tab gets the curtain; reduced motion never does. */
  protected readonly intro = signal(this.shouldPlayIntro());
  protected readonly year = new Date().getFullYear();
  /** Home is reached through the monogram, so the bar lists the sections only. */
  protected readonly sectionLinks = NAV_ITEMS.filter((item) => item.id !== 'home');

  protected pad(n: number): string {
    return n < 10 ? '0' + n : String(n);
  }

  private toastTimer?: ReturnType<typeof setTimeout>;
  private scrollHandler?: () => void;
  private scrollFrame?: number;

  private shouldPlayIntro(): boolean {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      if (sessionStorage.getItem('fn-intro')) {
        return false;
      }
      sessionStorage.setItem('fn-intro', '1');
      return true;
    } catch {
      return false;
    }
  }

  ngOnInit(): void {
    if (this.intro()) {
      const root = document.documentElement;
      root.classList.add('is-intro');
      // Release the hero entrance as the curtain starts to lift, then drop it.
      setTimeout(() => root.classList.remove('is-intro'), 1150);
      setTimeout(() => this.intro.set(false), 2100);
    }

    this.scrollHandler = () => {
      if (this.scrollFrame !== undefined) {
        return;
      }
      this.scrollFrame = requestAnimationFrame(() => {
        this.scrollFrame = undefined;
        this.scrolledPast.set(window.scrollY > 24);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        this.updateActiveSection();
      });
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
    this.updateActiveSection();
  }

  ngOnDestroy(): void {
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
    if (this.scrollFrame !== undefined) {
      cancelAnimationFrame(this.scrollFrame);
    }
    clearTimeout(this.toastTimer);
  }

  protected scrollTo(id: string, event: Event): void {
    event.preventDefault();
    this.menuOpen.set(false);
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  protected notify(message: string): void {
    this.toast.set(message);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(''), 2600);
  }

  protected onCvRequested(): void {
    const file = PROFILE.cvFile.trim();
    if (!file) {
      this.notify('CV download will be available soon.');
      return;
    }

    const url = this.assetUrl(file);

    // The `download` attribute only works for same-origin URLs. If the CV lives
    // on another origin the browser ignores it and may render the PDF instead,
    // so fall back to opening it in a new tab.
    if (new URL(url, window.location.origin).origin !== window.location.origin) {
      window.open(url, '_blank', 'noopener');
      return;
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = file.split('/').pop() ?? 'Fatma-Nassib-CV.pdf';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /** Resolves a `public/` asset so it works regardless of the deployment base path. */
  private assetUrl(path: string): string {
    return new URL(path.replace(/^\/+/, ''), document.baseURI).href;
  }

  protected onCertificateOpened(name: string): void {
    this.notify(`Opening certificate: ${name}`);
  }

  private updateActiveSection(): void {
    const marker = window.innerHeight * 0.35;
    let current = this.activeSection();

    for (const section of Array.from(document.querySelectorAll<HTMLElement>('section[id]'))) {
      if (section.getBoundingClientRect().top <= marker) {
        current = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      const last = sections[sections.length - 1];
      if (last) {
        current = last.id;
      }
    }

    if (current !== this.activeSection()) {
      this.activeSection.set(current);
    }
  }
}
