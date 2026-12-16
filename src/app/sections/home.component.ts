import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroComponent } from './hero.component';
import { IconComponent } from '../shared/icon.component';
import { RevealDirective } from '../shared/reveal.directive';
import { PAGES } from '../pages';

/** Home page: the intro, then a short index of the other pages. */
@Component({
  selector: 'app-home',
  imports: [HeroComponent, IconComponent, RevealDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-hero />

    <section class="section explore" aria-labelledby="explore-title">
      <div class="container">
        <h2 id="explore-title" class="eyebrow" reveal>Explore</h2>
        <ol class="index">
          @for (page of pages; track page.path; let i = $index) {
            <li reveal [revealDelay]="i * 60">
              <a [routerLink]="'/' + page.path">
                <span class="idx">{{ page.idx }}</span>
                <span class="text">
                  <span class="label">{{ page.label }}</span>
                  <span class="blurb">{{ page.blurb }}</span>
                </span>
                <span class="go"><app-icon name="arrow-up-right" [size]="20" /></span>
              </a>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .explore { padding-top: 96px; @media (max-width: 720px) { padding-top: 64px; } }
    .eyebrow { margin-bottom: 24px; }
    .index { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
    li { border-bottom: 1px solid var(--border); }
    a {
      display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; align-items: center; gap: 20px;
      padding: 28px 4px;
      @media (max-width: 720px) { grid-template-columns: 36px minmax(0, 1fr) auto; gap: 14px; padding: 22px 0; }
    }
    .idx { font-family: var(--font-mono); font-size: 13px; color: var(--accent); }
    .text { display: flex; align-items: baseline; gap: 8px 28px; flex-wrap: wrap; }
    .label {
      font-size: clamp(30px, 4.4vw, 52px); line-height: 1.05; font-weight: 600; letter-spacing: -.035em;
      transition: color .25s var(--ease);
    }
    .blurb { color: var(--text-2); font-size: 15px; @media (max-width: 720px) { flex-basis: 100%; font-size: 14px; } }
    .go {
      width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--border-strong);
      display: grid; place-items: center; color: var(--text-2);
      transition: background .3s var(--ease), color .3s var(--ease), transform .3s var(--ease), border-color .3s var(--ease);
      @media (max-width: 720px) { width: 40px; height: 40px; }
    }
    a:hover .label { color: var(--accent); }
    a:hover .go { background: var(--accent); color: var(--accent-ink); border-color: transparent; transform: rotate(45deg); }
  `,
})
export class HomeComponent {
  protected readonly pages = PAGES;
}
