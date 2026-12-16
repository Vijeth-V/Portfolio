import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';
import { IconComponent } from '../shared/icon.component';
import { PAGES } from '../pages';

/** "Next: Experience →" at the bottom of every page but Home and the last one. */
@Component({
  selector: 'app-next-page',
  imports: [IconComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (next(); as page) {
      <div class="container">
        <a class="next" [routerLink]="'/' + page.path">
          <span class="eyebrow">Next <span class="idx">{{ page.idx }}</span></span>
          <span class="row">
            <span class="label">{{ page.label }}</span>
            <span class="go"><app-icon name="arrow-up-right" [size]="22" /></span>
          </span>
        </a>
      </div>
    }
  `,
  styles: `
    :host { display: block; }
    .next {
      display: flex; flex-direction: column; gap: 10px; padding: 40px 0 72px; border-top: 1px solid var(--border);
    }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
    .label {
      font-size: clamp(36px, 5.2vw, 64px); line-height: 1.02; font-weight: 600; letter-spacing: -.035em;
      transition: color .25s var(--ease);
    }
    .go {
      flex: none; width: 56px; height: 56px; border-radius: 50%; border: 1px solid var(--border-strong);
      display: grid; place-items: center; color: var(--text-2);
      transition: background .3s var(--ease), color .3s var(--ease), transform .3s var(--ease), border-color .3s var(--ease);
    }
    .next:hover .label { color: var(--accent); }
    .next:hover .go { background: var(--accent); color: var(--accent-ink); border-color: transparent; transform: rotate(45deg); }
  `,
})
export class NextPageComponent {
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), map(() => this.router.url)),
    { initialValue: this.router.url },
  );
  protected readonly next = computed(() => {
    const path = this.url().split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
    const i = PAGES.findIndex((p) => p.path === path);
    return i >= 0 && i < PAGES.length - 1 ? PAGES[i + 1] : null;
  });
}
