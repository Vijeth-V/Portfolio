import { ChangeDetectionStrategy, Component, DOCUMENT, afterNextRender, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { ThemeService } from './shared/theme.service';
import { AnalyticsService } from './shared/analytics.service';
import { NavComponent } from './sections/nav.component';
import { NextPageComponent } from './sections/next-page.component';
import { FooterComponent } from './sections/footer.component';
import { PAGES } from './pages';

@Component({
  selector: 'app-root',
  imports: [NavComponent, RouterOutlet, NextPageComponent, FooterComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#main" (click)="skipToContent($event)">Skip to content</a>
    <app-nav />
    <main id="main" tabindex="-1">
      <router-outlet />
      <app-next-page />
    </main>
    <app-footer />
  `,
  styles: `
    .skip {
      position: fixed; top: 12px; left: 12px; z-index: 200; padding: 10px 16px; border-radius: 10px;
      background: var(--accent); color: var(--accent-ink); transform: translateY(-200%);
    }
    .skip:focus { transform: none; }
    main:focus { outline: none; }
  `,
})
export class App {
  // Instantiated eagerly so the saved theme is applied on load.
  private readonly theme = inject(ThemeService);
  private readonly analytics = inject(AnalyticsService);
  private readonly doc = inject(DOCUMENT);

  constructor() {
    const router = inject(Router);
    afterNextRender(() => {
      // Links to the old one-page site (/#experience) open the matching page.
      const id = location.hash.slice(1);
      if (location.pathname === '/' && PAGES.some((p) => p.path === id)) {
        router.navigateByUrl('/' + id, { replaceUrl: true });
      }
    });
    // After each page change, start screen readers and keyboard focus at the new page.
    router.events
      .pipe(filter((e) => e instanceof NavigationEnd), skip(1))
      .subscribe(() => this.main()?.focus({ preventScroll: true }));
  }

  protected skipToContent(e: Event): void {
    // A plain #main link would resolve against <base href="/"> and leave the page.
    e.preventDefault();
    this.main()?.focus();
  }

  private main(): HTMLElement | null {
    return this.doc.getElementById('main');
  }
}
