import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';
import { IconComponent } from '../shared/icon.component';
import { EDUCATION, PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-about',
  imports: [RevealDirective, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="section">
      <div class="container">
        <div class="section-head" reveal>
          <div>
            <span class="eyebrow"><span class="idx">01</span> About</span>
            <h2>Engineer first, <span class="serif">craftsman</span> always.</h2>
          </div>
        </div>

        <div class="bento">
          <figure class="card photo" reveal>
            <picture>
              <source type="image/webp" srcset="assets/profile-600.webp 600w, assets/profile-1000.webp 1000w"
                      sizes="(max-width: 900px) 92vw, 420px" />
              <img src="assets/profile-600.jpg" srcset="assets/profile-600.jpg 600w, assets/profile-1000.jpg 1000w"
                   sizes="(max-width: 900px) 92vw, 420px" width="1000" height="974"
                   [alt]="'Portrait of ' + profile.name" loading="lazy" decoding="async" />
            </picture>
            <figcaption>
              <span class="name">{{ profile.name }}</span>
              <span class="loc"><app-icon name="pin" [size]="14" /> {{ profile.location }}</span>
            </figcaption>
          </figure>

          <div class="card story" reveal [revealDelay]="80">
            <p class="big">{{ profile.intro }}</p>
            @for (p of profile.about; track $index) {
              <p>{{ p }}</p>
            }
          </div>

          <div class="card focus" reveal [revealDelay]="120">
            <span class="eyebrow">Currently</span>
            <p class="now">Modernizing a <span class="serif">.NET 4 → .NET 10</span> billing platform into microservices, with zero downtime.</p>
            <div class="chips">
              @for (c of ['Billing', 'Payments', 'Accounting & GL', 'Sales Onboarding', 'AI Reads']; track c) {
                <span class="chip">{{ c }}</span>
              }
            </div>
          </div>

          <div class="card edu" reveal [revealDelay]="160">
            <span class="eyebrow">Education</span>
            @for (e of education; track e.degree) {
              <div class="edu-row">
                <div>
                  <h4>{{ e.degree }}</h4>
                  <p>{{ e.school }} · {{ e.location }}</p>
                </div>
                <span class="yr">{{ e.period }}</span>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .bento {
      display: grid; gap: 16px;
      grid-template-columns: 1fr 1.6fr;
      grid-template-areas: "photo story" "focus story" "edu edu";
    }
    .photo { grid-area: photo; position: relative; overflow: hidden; margin: 0; aspect-ratio: 1 / 1; }
    .photo picture { display: contents; }
    .photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; filter: saturate(.9); transition: transform 1.2s var(--ease); }
    .photo:hover img { transform: scale(1.04); }
    figcaption {
      position: absolute; left: 12px; right: 12px; bottom: 12px; padding: 12px 16px;
      display: flex; justify-content: space-between; align-items: center; gap: 8px;
      border-radius: 14px; background: rgba(10,10,12,.55); color: #fff;
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); font-size: 14px;
    }
    .name { font-weight: 600; }
    .loc { display: inline-flex; align-items: center; gap: 6px; opacity: .8; }

    .story { grid-area: story; padding: 40px; display: flex; flex-direction: column; gap: 18px; color: var(--text-2); }
    .story .big { font-size: 22px; line-height: 1.5; color: var(--text); letter-spacing: -.01em; }

    .focus { grid-area: focus; padding: 28px; display: flex; flex-direction: column; gap: 16px; }
    .now { font-size: 20px; line-height: 1.35; letter-spacing: -.01em; }
    .now .serif { color: var(--accent); font-size: 1.1em; }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; }

    .edu { grid-area: edu; padding: 28px 32px; display: grid; grid-template-columns: auto 1fr 1fr; gap: 32px; align-items: center; }
    .edu-row { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; padding-left: 32px; border-left: 1px solid var(--border); }
    .edu-row h4 { font-size: 18px; font-weight: 600; letter-spacing: -.01em; }
    .edu-row p { color: var(--text-2); font-size: 14px; margin-top: 2px; }
    .yr { font-family: var(--font-mono); font-size: 12px; color: var(--text-3); white-space: nowrap; }

    @media (max-width: 900px) {
      .bento { grid-template-columns: 1fr; grid-template-areas: "photo" "story" "focus" "edu"; }
      .photo { aspect-ratio: 4 / 4.2; }
      .story { padding: 28px; }
      .story .big { font-size: 19px; }
      .edu { grid-template-columns: 1fr; gap: 18px; }
      .edu-row { padding-left: 0; border-left: 0; padding-top: 18px; border-top: 1px solid var(--border); flex-wrap: wrap; }
    }
  `,
})
export class AboutComponent {
  protected readonly profile = PROFILE;
  protected readonly education = EDUCATION;
}
