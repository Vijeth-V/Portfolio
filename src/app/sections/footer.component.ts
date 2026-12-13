import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="container">
      <span>© {{ year }} {{ profile.name }}</span>
      <span class="mid">Built with Angular · Designed &amp; engineered in Indiana</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  `,
  styles: `
    footer {
      display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap;
      padding-top: 32px; padding-bottom: 40px; border-top: 1px solid var(--border);
      font-size: 13px; color: var(--text-3); font-family: var(--font-mono);
    }
    a:hover { color: var(--text); }
    @media (max-width: 720px) { .mid { order: 3; width: 100%; } }
  `,
})
export class FooterComponent {
  protected readonly profile = PROFILE;
  protected readonly year = new Date().getFullYear();
}
