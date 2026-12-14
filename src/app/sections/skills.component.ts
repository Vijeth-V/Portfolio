import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { SKILLS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="skills" class="section">
      <div class="container">
        <div class="section-head" reveal>
          <div>
            <span class="eyebrow"><span class="idx">04</span> Toolkit</span>
            <h2>The <span class="serif">stack</span> I reach for.</h2>
          </div>
          <p>Strongest across the .NET and JavaScript ecosystems, deployed on AWS and Docker, secured with JWT, OAuth and role-based access.</p>
        </div>

        <div class="grid">
          @for (g of groups; track g.title; let i = $index) {
            <div class="card group" [class.hl]="i < 2" reveal [revealDelay]="(i % 4) * 60">
              <div class="g-head">
                <h3>{{ g.title }}</h3>
                <span class="count">{{ g.items.length }}</span>
              </div>
              <div class="items">
                @for (s of g.items; track s) { <span class="pill">{{ s }}</span> }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
    .group { padding: 24px; display: flex; flex-direction: column; gap: 22px; }
    .group:hover { border-color: var(--border-strong); background: var(--surface-hover); }
    .group.hl { grid-column: span 2; }
    .g-head { display: flex; justify-content: space-between; align-items: baseline; }
    h3 { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
    .count { font-family: var(--font-mono); font-size: 12px; color: var(--accent); }
    .items { display: flex; flex-wrap: wrap; gap: 8px; }
    .pill {
      padding: 8px 13px; border-radius: 10px; background: var(--bg-raised); border: 1px solid var(--border);
      font-size: 14px; transition: border-color .2s, color .2s;
    }
    .pill:hover { border-color: var(--accent); color: var(--accent); }

    @media (max-width: 1000px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) {
      .grid { grid-template-columns: 1fr; }
      .group.hl { grid-column: auto; }
    }
  `,
})
export class SkillsComponent {
  protected readonly groups = SKILLS;
}
