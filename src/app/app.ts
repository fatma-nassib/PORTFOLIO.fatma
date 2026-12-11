import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';

import { IMAGES, NAV_ITEMS, PROFILE } from './data/portfolio.data';
import { Icon, IconName } from './shared/icon';
import { ThemeService } from './shared/theme.service';
import { ThemeToggle } from './shared/theme-toggle';
import { Reveal } from './shared/reveal.directive';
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
          <span class="intro-bar h-px w-56 bg-accent-soft"></span>
        </div>
      </div>
    }

    <!-- Phones: a slim top bar and a full-screen menu. -->
    <header
      class="fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 md:hidden"
      [class.border-b]="scrolledPast()"
      [class.border-line-soft]="scrolledPast()"
      [class.bg-canvas/85]="scrolledPast() && !menuOpen()"
      [class.backdrop-blur-xl]="scrolledPast()"
      (keydown.escape)="menuOpen.set(false)"
    >
      <div class="section-shell flex items-center justify-between gap-4 py-4">
        <a
          href="#home"
          (click)="scrollTo('home', $event)"
          class="flex items-center gap-3"
          aria-label="Fatma Nassib Abdallah, back to top"
        >
          <span class="arch grid h-10 w-9 place-items-center bg-fg font-display text-xl italic leading-none text-canvas" aria-hidden="true">fn</span>
          <span class="text-[15px] font-semibold tracking-[-0.01em]">{{ name }}</span>
        </a>
        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <button
            type="button"
            class="grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition hover:border-fg"
            [attr.aria-expanded]="menuOpen()"
            aria-controls="site-menu"
            aria-label="Toggle navigation"
            (click)="menuOpen.set(!menuOpen())"
          >
            <app-icon [name]="menuOpen() ? 'close' : 'menu'" sizeClass="h-5 w-5" />
          </button>
        </div>
      </div>

      @if (menuOpen()) {
        <div id="site-menu" class="h-[calc(100svh-4.75rem)] overflow-y-auto border-t border-line-soft bg-canvas">
          <nav aria-label="Mobile" class="section-shell flex flex-col py-6">
            @for (item of sectionLinks; track item.id) {
              <a
                [attr.href]="'#' + item.id"
                (click)="scrollTo(item.id, $event)"
                class="nav-row rise-in group flex items-center gap-4 border-b border-line-soft py-3 transition-colors hover:text-accent"
                [style.--enter-delay]="$index * 45 + 'ms'"
                [style.--motion]="look(item.id).motion"
                [class.text-accent]="activeSection() === item.id"
              >
                <span class="mono text-xs text-accent">{{ pad($index + 1) }}</span>
                <span class="screamer flex-1 text-[clamp(36px,9vw,56px)]">{{ item.label }}</span>
                <span class="grid h-10 w-10 place-items-center rounded-full bg-accent/10 text-accent">
                  <app-icon [name]="look(item.id).icon" sizeClass="nav-ic h-5 w-5" />
                </span>
              </a>
            }
            <div class="rise-in mt-6 flex items-center justify-between gap-3" [style.--enter-delay]="sectionLinks.length * 45 + 'ms'">
              <p class="mono inline-flex items-center gap-2 text-[10px] uppercase text-muted-soft">
                <span class="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true"></span>
                {{ darTime() }} in Dar
              </p>
              <div class="flex gap-2">
                @for (s of socials; track s.label) {
                  <a [href]="s.href" target="_blank" rel="noopener" class="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-fg" [attr.aria-label]="s.label">
                    <app-icon [name]="s.icon" sizeClass="h-4 w-4" />
                  </a>
                }
              </div>
            </div>
          </nav>
        </div>
      }
    </header>

    <!-- Tablet and up: the contents panel at the side. -->
    <aside
      class="panel-ink fixed bottom-4 left-4 top-4 z-50 hidden w-[208px] flex-col overflow-y-auto rounded-[28px] p-5 md:flex"
      aria-label="Site"
    >
      <a
        href="#home"
        (click)="scrollTo('home', $event)"
        class="group flex items-center gap-3"
        aria-label="Fatma Nassib Abdallah, back to top"
      >
        <span class="arch h-[52px] w-11 shrink-0 bg-white/10">
          <img [src]="images.avatar" alt="" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
        </span>
        <span class="min-w-0 leading-tight">
          <span class="block text-[14px] font-semibold">Fatma Nassib</span>
          <span class="block text-[14px] font-semibold">Abdallah</span>
        </span>
      </a>
      <p class="mono mt-3 inline-flex items-center gap-2 text-[10px] uppercase text-muted-soft" [attr.aria-label]="'Local time in Dar es Salaam: ' + darTime()">
        <span class="relative flex h-2 w-2" aria-hidden="true">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
        </span>
        {{ darTime() }} in Dar
      </p>

      <nav aria-label="Contents" class="mt-5 border-t border-line pt-5">
        <p class="eyebrow mb-3 text-muted-soft">Contents</p>
        <ul class="relative flex flex-col">
          <!-- One marker that glides to the active row (rows are 36px tall). -->
          <span
            class="pointer-events-none absolute left-0 top-0 h-9 w-full rounded-lg bg-white/[0.06] transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)]"
            [style.transform]="'translateY(' + activeIndex() * 36 + 'px)'"
            [style.opacity]="activeIndex() < 0 ? 0 : 1"
            aria-hidden="true"
          >
            <span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-accent"></span>
          </span>
          @for (item of sectionLinks; track item.id) {
            <li>
              <a
                [attr.href]="'#' + item.id"
                (click)="scrollTo(item.id, $event)"
                class="nav-row group relative flex h-9 items-center gap-3 pl-4 pr-2 text-[14px] transition-colors duration-300"
                [class.text-fg]="activeSection() === item.id"
                [class.text-muted]="activeSection() !== item.id"
                [attr.aria-current]="activeSection() === item.id ? 'true' : null"
                [style.--motion]="look(item.id).motion"
              >
                <app-icon
                  [name]="look(item.id).icon"
                  [sizeClass]="'nav-ic h-4 w-4 shrink-0 transition-colors duration-300 ' + (activeSection() === item.id ? 'text-accent' : 'text-muted-soft group-hover:text-accent')"
                />
                <span class="flex-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-fg">{{ item.label }}</span>
                <span class="mono text-[10px] text-muted-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100" [class.opacity-100]="activeSection() === item.id">{{ pad($index + 1) }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>

      <div class="mt-auto flex flex-col gap-4 pt-6">
        <div>
          <div class="mono mb-3 flex justify-between gap-2 text-[10px] uppercase text-muted-soft" aria-live="polite">
            @for (m of [mood()]; track m) {
              <span class="word-swap-in truncate">{{ m }}</span>
            }
            <span class="tabular-nums">{{ percent() }}%</span>
          </div>
          <div class="relative h-px bg-line" aria-hidden="true">
            <div class="h-px origin-left bg-accent" [style.transform]="'scaleX(' + progress() + ')'"></div>
            <span
              class="nav-bike absolute -top-[15px] text-accent-soft transition-[left] duration-300 ease-out"
              [style.left]="'calc(' + percent() + '% - ' + (percent() * 0.16).toFixed(1) + 'px)'"
              [class.is-moving]="riding()"
            >
              <app-icon name="bike" sizeClass="h-4 w-4" />
            </span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <app-theme-toggle />
          <a
            href="#contact"
            (click)="scrollTo('contact', $event)"
            class="btn btn-paper group/talk flex-1 px-3 py-2.5 text-[13px]"
          >
            Let’s talk
            <app-icon name="arrow-up-right" sizeClass="h-3.5 w-3.5 transition-transform duration-300 group-hover/talk:-translate-y-0.5 group-hover/talk:translate-x-0.5" />
          </a>
        </div>
      </div>
    </aside>

    <main id="main" class="bg-canvas text-fg md:pl-[224px]">
      <app-hero (cvRequested)="onCvRequested()" (jump)="scrollTo($event.id, $event.event)" />
      <app-about appReveal (jump)="scrollTo($event.id, $event.event)" />
      <app-skills appReveal />
      <app-experience appReveal />
      <app-projects appReveal />
      <app-certifications appReveal (certificateOpened)="onCertificateOpened($event.name)" />
      <app-interests appReveal />
      <app-contact appReveal />

      <footer appReveal class="site-footer section-shell mx-auto max-w-7xl pb-10 pt-4">
        <div class="mb-12 h-px bg-line" aria-hidden="true"></div>

        <!-- Sign-off row: a thank-you, the social links, and a launch button home. -->
        <div class="mb-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div class="flex flex-col gap-3">
            <p class="inline-flex items-center gap-2 text-sm text-muted">
              <app-icon name="sparkles" sizeClass="twinkle h-4 w-4 text-accent" />
              You made it to the bottom. Respect.
            </p>
            <p class="max-w-md text-[clamp(22px,2.4vw,30px)] font-medium leading-snug tracking-[-0.02em] text-fg">
              Thanks for scrolling this far.
            </p>
          </div>

          <div class="flex items-center gap-3">
            @for (s of socials; track s.label) {
              <a
                [href]="s.href"
                [attr.target]="s.href.startsWith('http') ? '_blank' : null"
                [attr.rel]="s.href.startsWith('http') ? 'noopener noreferrer' : null"
                [attr.aria-label]="s.label"
                [title]="s.label"
                class="social grid h-11 w-11 place-items-center rounded-full border border-line text-fg transition-[transform,background-color,border-color,color] duration-300 hover:-translate-y-1 hover:border-panel hover:bg-panel hover:text-panel-fg"
              >
                <app-icon [name]="s.icon" sizeClass="wiggle h-4 w-4" />
              </a>
            }

            <a
              href="#home"
              (click)="scrollTo('home', $event)"
              class="launch group relative ml-2 grid h-14 w-14 place-items-center rounded-full bg-panel text-panel-fg transition-transform duration-300 hover:-translate-y-1"
              aria-label="Back to top"
              title="Back to top"
            >
              <!-- The ring fills as you scroll. -->
              <svg viewBox="0 0 56 56" class="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
                <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" stroke-opacity="0.15" stroke-width="2" />
                <circle
                  cx="28" cy="28" r="26" fill="none" stroke="var(--color-accent-soft)" stroke-width="2" stroke-linecap="round"
                  pathLength="100" stroke-dasharray="100" [attr.stroke-dashoffset]="100 - percent()"
                  class="transition-[stroke-dashoffset] duration-300"
                />
              </svg>
              <span class="relative h-5 w-5 overflow-hidden">
                <app-icon name="arrow-up" sizeClass="launch-arrow absolute inset-0 h-5 w-5" />
                <app-icon name="arrow-up" sizeClass="launch-arrow-next absolute inset-0 h-5 w-5" />
              </span>
            </a>
          </div>
        </div>

        <!-- Monogram seal: the arch draws itself, fills, then "fn" rises in. -->
        <div class="footer-seal group/seal flex items-center gap-6 md:gap-10" role="img" aria-label="Fatma Nassib monogram">
          <span class="seal-line h-px flex-1 origin-right bg-line-strong/40" aria-hidden="true"></span>
          <svg viewBox="0 0 64 64" class="h-[clamp(120px,16vw,210px)] w-auto shrink-0 overflow-visible" aria-hidden="true">
            <path class="seal-fill" d="M8 60V28a24 24 0 0 1 48 0v32z" fill="var(--color-panel)" />
            <path
              class="seal-outline"
              d="M8 60V28a24 24 0 0 1 48 0v32z"
              fill="none"
              stroke="var(--color-accent)"
              stroke-width="0.8"
              pathLength="100"
            />
            <text
              class="seal-text"
              x="32"
              y="51"
              text-anchor="middle"
              font-family="'Instrument Serif', Georgia, serif"
              font-style="italic"
              font-size="34"
              fill="var(--color-panel-fg)"
            >fn</text>
            <circle class="seal-dot" cx="32" cy="15" r="3" fill="var(--color-accent-soft)" />
          </svg>
          <span class="seal-line h-px flex-1 origin-left bg-line-strong/40" aria-hidden="true"></span>
        </div>

        <div class="mono mt-10 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase text-muted-soft">
          <span>© {{ year }} {{ name }}</span>
          <span class="inline-flex items-center gap-2">
            Built with
            <app-icon name="heart" sizeClass="beat h-3.5 w-3.5 text-accent" />
            <span class="sr-only">love</span>
            Angular, Tailwind and
            <app-icon name="coffee" sizeClass="h-3.5 w-3.5 text-accent" />
            <span class="sr-only">coffee</span>
          </span>
          <span>Dar es Salaam, Tanzania</span>
        </div>
      </footer>
    </main>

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
  protected readonly socials: readonly { label: string; href: string; icon: IconName }[] = [
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: 'envelope' },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: 'linkedin' },
    { label: 'GitHub', href: PROFILE.github, icon: 'github' },
  ];
  protected readonly images = IMAGES;
  protected readonly menuOpen = signal(false);
  protected readonly activeSection = signal('home');
  protected readonly toast = signal('');
  protected readonly scrolledPast = signal(false);
  /** 0 to 1 down the page; drives the hairline under the header. */
  protected readonly progress = signal(0);
  /** Row of the active section in the contents list; -1 on the hero. */
  protected readonly activeIndex = computed(() =>
    this.sectionLinks.findIndex((item) => item.id === this.activeSection()),
  );
  protected readonly percent = computed(() => Math.round(this.progress() * 100));
  /** First visit in this tab gets the curtain; reduced motion never does. */
  protected readonly intro = signal(this.shouldPlayIntro());
  protected readonly year = new Date().getFullYear();
  /** Home is reached through the monogram, so the bar lists the sections only. */
  protected readonly sectionLinks = NAV_ITEMS.filter((item) => item.id !== 'home');

  /** Icon and hover motion for each section in the contents list. */
  private readonly looks: Record<string, { icon: IconName; motion: string }> = {
    about: { icon: 'hand', motion: 'chip-wave 900ms ease-in-out' },
    skills: { icon: 'wrench', motion: 'chip-twist 700ms ease-in-out' },
    experience: { icon: 'briefcase', motion: 'chip-hop 700ms var(--ease-out-quart)' },
    projects: { icon: 'layers', motion: 'tile-stack 800ms ease-in-out' },
    certifications: { icon: 'award', motion: 'tile-pulse 900ms ease-in-out' },
    interests: { icon: 'bike', motion: 'chip-hop 700ms var(--ease-out-quart)' },
    contact: { icon: 'envelope', motion: 'wiggle 500ms ease-in-out' },
  };

  protected look(id: string): { icon: IconName; motion: string } {
    return this.looks[id] ?? { icon: 'circle-dot', motion: 'none' };
  }

  /** Reading progress, in words. */
  protected readonly mood = computed(() => {
    const p = this.percent();
    if (p < 3) return 'Just arrived';
    if (p < 35) return 'Getting to know me';
    if (p < 65) return 'Halfway there';
    if (p < 97) return 'Nearly there';
    return 'You made it!';
  });

  /** True for a moment after each scroll, so the bike pedals. */
  protected readonly riding = signal(false);
  private rideTimer?: ReturnType<typeof setTimeout>;

  private readonly darClock = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Dar_es_Salaam',
    hour: '2-digit',
    minute: '2-digit',
  });
  protected readonly darTime = signal(this.darClock.format(new Date()));
  private clockTimer?: ReturnType<typeof setInterval>;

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
        this.riding.set(true);
        clearTimeout(this.rideTimer);
        this.rideTimer = setTimeout(() => this.riding.set(false), 250);
      });
    };
    this.clockTimer = setInterval(() => this.darTime.set(this.darClock.format(new Date())), 30_000);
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
    clearTimeout(this.rideTimer);
    clearInterval(this.clockTimer);
  }

  protected scrollTo(id: string, event: Event): void {
    event.preventDefault();
    this.menuOpen.set(false);
    const target = document.getElementById(id);
    if (!target) {
      return;
    }
    const offset = window.innerWidth >= 768 ? 24 : 72;
    const top = id === 'home' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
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
