import { isPlatformBrowser } from '@angular/common';
import { Directive, ElementRef, OnDestroy, PLATFORM_ID, inject, input } from '@angular/core';
import { afterNextRender } from '@angular/core';

/**
 * Fades + lifts an element in the first time it scrolls into view.
 * Content is only hidden when JavaScript runs (see `.js .reveal` in styles.scss),
 * so the prerendered page stays fully readable for crawlers and no-JS visitors.
 */
@Directive({
  selector: '[reveal]',
  host: { class: 'reveal', '[style.transition-delay.ms]': 'revealDelay()' },
})
export class RevealDirective implements OnDestroy {
  readonly revealDelay = input(0);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    afterNextRender(() => {
      const node = this.el.nativeElement;
      if (typeof IntersectionObserver === 'undefined') {
        node.classList.add('is-visible');
        return;
      }
      this.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            node.classList.add('is-visible');
            this.observer?.disconnect();
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
