import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';
import { DOCUMENT } from '@angular/common';

/**
 * Counts the host's text up from 0 to `appCountUp` the first time it scrolls
 * into view. The final number is in the DOM from the start, so screen readers
 * and reduced-motion users get it directly.
 */
@Directive({
  selector: '[appCountUp]',
  standalone: true,
})
export class CountUp implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly element = inject(ElementRef<HTMLElement>);

  readonly appCountUp = input.required<number>();
  /** Animation length in ms. */
  readonly countDuration = input(1400);

  private observer?: IntersectionObserver;
  private frame?: number;

  ngAfterViewInit(): void {
    const host = this.element.nativeElement as HTMLElement;
    const view = this.document.defaultView;
    const target = this.appCountUp();
    host.textContent = String(target);

    if (!view?.IntersectionObserver || view.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    host.textContent = '0';
    this.observer = new view.IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) {
          return;
        }
        this.observer?.disconnect();
        const start = view.performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / this.countDuration());
          const eased = 1 - Math.pow(2, -10 * t);
          host.textContent = String(Math.round(target * (t === 1 ? 1 : eased)));
          if (t < 1) {
            this.frame = view.requestAnimationFrame(step);
          }
        };
        this.frame = view.requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    this.observer.observe(host);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.frame !== undefined) {
      this.document.defaultView?.cancelAnimationFrame(this.frame);
    }
  }
}
