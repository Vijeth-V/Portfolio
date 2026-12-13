import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon.component';
import { PROFILE, PROJECTS } from '../data/portfolio.data';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="work" class="section">
      <div class="container">
        <div class="section-head" reveal>
          <div>
            <span class="eyebrow"><span class="idx">03</span> Selected work</span>
            <h2>Things I’ve <span class="serif">built.</span></h2>
          </div>
          <p>Real-time apps, fintech, health-tech and cloud tooling, from first commit to production.</p>
        </div>

        <div class="featured">
          @for (p of featured; track p.name; let i = $index) {
            <article class="card feat" [class.wide]="i === 0 || i === 3" reveal [revealDelay]="(i % 2) * 80"
                     (pointermove)="track($event)">
              <div class="spot"></div>
              <header>
                <span class="num">0{{ i + 1 }}</span>
                @if (p.metric) { <span class="badge">{{ p.metric }}</span> }
              </header>
              <div class="content">
                <p class="tag">{{ p.tagline }}</p>
                <h3>{{ p.name }}</h3>
                <p class="desc">{{ p.description }}</p>
                <div class="stack">
                  @for (s of p.stack; track s) { <span class="chip">{{ s }}</span> }
                </div>
              </div>
            </article>
          }
        </div>

        <div class="more" reveal>
          <div class="more-head">
            <h3>More projects</h3>
            <div class="filters" role="tablist" aria-label="Filter projects by technology">
              @for (f of filters; track f) {
                <button role="tab" [attr.aria-selected]="filter() === f" [class.on]="filter() === f"
                        (click)="filter.set(f)">{{ f }}</button>
              }
            </div>
          </div>

          <ul class="rows">
            @for (p of others(); track p.name) {
              <li class="row">
                <span class="r-name">{{ p.name }}</span>
                <span class="r-tag">{{ p.tagline }}</span>
                <span class="r-stack">{{ p.stack.slice(0, 3).join(' · ') }}</span>
                <span class="r-year">{{ p.period ?? '' }}</span>
              </li>
            } @empty {
              <li class="row empty">No other projects use {{ filter() }} yet.</li>
            }
          </ul>

          <a class="btn gh" [href]="profile.github" target="_blank" rel="noopener">
            <app-icon name="github" [size]="16" /> More on GitHub <app-icon name="arrow-up-right" [size]="16" />
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .featured { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; }
    .feat {
      grid-column: span 2; position: relative; overflow: hidden; padding: 28px;
      display: flex; flex-direction: column; justify-content: space-between; gap: 48px; min-height: 380px;
      --x: 50%; --y: 50%;
    }
    .feat.wide { grid-column: span 3; }
    .feat:hover { border-color: var(--border-strong); transform: translateY(-4px); }
    .spot {
      position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .4s;
      background: radial-gradient(420px circle at var(--x) var(--y), var(--accent-soft), transparent 60%);
    }
    .feat:hover .spot { opacity: 1; }
    header { display: flex; justify-content: space-between; align-items: center; position: relative; }
    .num { font-family: var(--font-mono); font-size: 13px; color: var(--text-3); }
    .badge {
      font-family: var(--font-mono); font-size: 12px; padding: 5px 10px; border-radius: 999px;
      background: var(--accent-soft); color: var(--accent);
    }
    .content { position: relative; }
    .tag { font-size: 13px; color: var(--text-3); font-family: var(--font-mono); text-transform: uppercase; letter-spacing: .06em; }
    h3 { font-size: clamp(30px, 3.4vw, 44px); letter-spacing: -.04em; font-weight: 600; margin: 6px 0 12px; line-height: 1.05; }
    .desc { color: var(--text-2); font-size: 15px; max-width: 52ch; }
    .stack { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 20px; }

    .more { margin-top: 72px; }
    .more-head { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; margin-bottom: 20px; }
    .more-head h3 { font-size: 22px; letter-spacing: -.02em; font-weight: 600; }
    .filters { display: flex; gap: 4px; padding: 4px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); flex-wrap: wrap; }
    .filters button {
      border: 0; background: none; padding: 7px 14px; border-radius: 999px; font-size: 13px; color: var(--text-2);
      transition: background .25s, color .25s;
    }
    .filters button.on { background: var(--text); color: var(--bg); }

    .rows { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
    .row {
      display: grid; grid-template-columns: 1.3fr 1.6fr 1.2fr 90px; gap: 20px; align-items: center;
      padding: 20px 4px; border-bottom: 1px solid var(--border); transition: background .25s, padding .35s var(--ease);
    }
    .row:hover { background: var(--surface); padding-left: 16px; }
    .r-name { font-weight: 600; letter-spacing: -.01em; }
    .r-tag { color: var(--text-2); font-size: 15px; }
    .r-stack { font-family: var(--font-mono); font-size: 12px; color: var(--text-3); }
    .r-year { font-family: var(--font-mono); font-size: 12px; color: var(--text-3); text-align: right; }
    .empty { display: block; color: var(--text-3); }
    .gh { margin-top: 32px; }

    @media (max-width: 900px) {
      .featured { grid-template-columns: 1fr; }
      .feat, .feat.wide { grid-column: auto; min-height: 0; }
      .row { grid-template-columns: 1fr auto; gap: 4px 16px; }
      .r-tag { grid-column: 1; }
      .r-stack { grid-column: 1; }
      .r-year { grid-row: 1; grid-column: 2; }
    }
  `,
})
export class ProjectsComponent {
  protected readonly profile = PROFILE;
  protected readonly featured = PROJECTS.filter((p) => p.featured);
  private readonly rest = PROJECTS.filter((p) => !p.featured);
  protected readonly filters = ['All', 'Vue.js', 'React', 'Node.js', 'AWS'];
  protected readonly filter = signal('All');
  protected readonly others = computed(() => {
    const f = this.filter();
    if (f === 'All') return this.rest;
    if (f === 'AWS') return this.rest.filter((p) => p.stack.some((s) => ['EC2', 'Lambda', 'S3', 'SNS', 'RDS'].includes(s)));
    return this.rest.filter((p) => p.stack.includes(f));
  });

  track(e: PointerEvent): void {
    const el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - r.left}px`);
    el.style.setProperty('--y', `${e.clientY - r.top}px`);
  }
}
