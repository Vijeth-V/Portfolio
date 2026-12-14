import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon.component';
import { EXPERIENCE } from '../data/portfolio.data';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experience" class="section">
      <div class="container">
        <div class="section-head" reveal>
          <div>
            <span class="eyebrow"><span class="idx">02</span> Experience</span>
            <h2>Six years of <span class="serif">shipping.</span></h2>
          </div>
          <p>From health-tech and fintech in Bangalore to utility-billing SaaS in Indiana: production systems, measurable outcomes.</p>
        </div>

        <ol class="list">
          @for (job of jobs; track $index; let i = $index) {
            <li class="item" [class.open]="open() === i" reveal [revealDelay]="i * 60">
              <button class="head" (click)="toggle(i)" [attr.aria-expanded]="open() === i"
                      [attr.aria-controls]="'job-' + i">
                <span class="period">
                  @if (job.current) { <span class="live"></span> }
                  {{ job.period }}
                </span>
                <span class="title">
                  <span class="role">{{ job.role }}</span>
                  <span class="company">{{ job.company }}</span>
                </span>
                <span class="metrics">
                  @for (m of job.metrics; track m.label) {
                    <span class="m"><b>{{ m.value }}</b> {{ m.label }}</span>
                  }
                </span>
                <span class="toggle"><app-icon [name]="open() === i ? 'minus' : 'plus'" [size]="16" /></span>
              </button>

              <div class="body" [id]="'job-' + i">
                <div class="body-inner">
                  <div class="detail">
                    <p class="summary">{{ job.summary }}</p>
                    <ul>
                      @for (h of job.highlights; track $index) { <li>{{ h }}</li> }
                    </ul>
                  </div>
                  <aside>
                    <span class="eyebrow">{{ job.location }}</span>
                    <div class="stack">
                      @for (s of job.stack; track s) { <span class="chip">{{ s }}</span> }
                    </div>
                  </aside>
                </div>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .list { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
    .item { border-bottom: 1px solid var(--border); }
    .head {
      width: 100%; background: none; border: 0; text-align: left;
      display: grid; grid-template-columns: 180px 1fr auto 40px; gap: 24px; align-items: center;
      padding: 30px 4px; transition: padding .4s var(--ease);
    }
    .head:hover .role { color: var(--accent); }
    .period { font-family: var(--font-mono); font-size: 13px; color: var(--text-3); display: flex; align-items: center; gap: 8px; }
    .live { width: 7px; height: 7px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px var(--accent); }
    .title { display: flex; flex-direction: column; gap: 2px; }
    .role { font-size: clamp(20px, 2.4vw, 28px); font-weight: 600; letter-spacing: -.025em; transition: color .25s; }
    .company { color: var(--text-2); font-size: 15px; }
    .metrics { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
    .m {
      font-size: 12px; color: var(--text-3); padding: 6px 10px; border-radius: 10px; background: var(--surface);
      border: 1px solid var(--border); white-space: nowrap;
    }
    .m b { color: var(--text); font-weight: 600; margin-right: 2px; }
    .toggle {
      width: 40px; height: 40px; border-radius: 50%; border: 1px solid var(--border);
      display: grid; place-items: center; color: var(--text-2); transition: all .3s var(--ease);
    }
    .open .toggle { background: var(--accent); color: var(--accent-ink); border-color: transparent; transform: rotate(180deg); }

    .body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .55s var(--ease); }
    .open .body { grid-template-rows: 1fr; }
    .body-inner { overflow: hidden; display: grid; grid-template-columns: 180px 1fr 260px; gap: 24px; }
    .detail { grid-column: 2; padding-bottom: 36px; }
    aside { grid-column: 3; padding-bottom: 36px; display: flex; flex-direction: column; gap: 14px; }
    .summary { font-size: 18px; color: var(--text); margin-bottom: 18px; line-height: 1.5; }
    ul { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; }
    ul li { position: relative; padding-left: 22px; color: var(--text-2); font-size: 15px; line-height: 1.6; }
    ul li::before { content: ''; position: absolute; left: 2px; top: .7em; width: 8px; height: 1px; background: var(--accent); }
    .stack { display: flex; flex-wrap: wrap; gap: 6px; }

    @media (max-width: 1000px) {
      .head { grid-template-columns: 1fr 40px; gap: 10px 16px; }
      .period { grid-column: 1; }
      .title { grid-column: 1; }
      .metrics { grid-column: 1; justify-content: flex-start; }
      .toggle { grid-column: 2; grid-row: 1 / span 3; }
      .body-inner { grid-template-columns: 1fr; }
      .detail, aside { grid-column: 1; }
      .detail { padding-bottom: 8px; }
    }
  `,
})
export class ExperienceComponent {
  protected readonly jobs = EXPERIENCE;
  protected readonly open = signal<number | null>(0);

  toggle(i: number): void {
    this.open.update((cur) => (cur === i ? null : i));
  }
}
