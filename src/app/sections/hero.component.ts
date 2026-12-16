import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../shared/analytics.service';
import { IconComponent } from '../shared/icon.component';
import { MARQUEE, PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-hero',
  imports: [IconComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="top" class="hero">
      <div class="glow g1"></div>
      <div class="glow g2"></div>
      <div class="grid-bg"></div>

      <div class="container inner">

        <h1 class="fade" style="--d:80ms">
          Hi, I’m {{ profile.firstName }}.<br />
          I build <span class="serif accent">software</span> that<br class="br" />
          scales <span class="serif">quietly.</span>
        </h1>

        <div class="row fade" style="--d:180ms">
          <p class="lede">
            {{ profile.role }} with <strong>6+ years</strong> building secure, scalable SaaS for
            <strong>utility billing</strong>, <strong>fintech</strong> and <strong>healthcare</strong> on
            .NET 10, Angular, SQL Server and AWS.
            {{ profile.headline }}
          </p>

          <div class="ctas">
            <a class="btn primary" routerLink="/work">
              See my work <app-icon name="arrow-up-right" [size]="16" />
            </a>
            <a class="btn resume-link" [href]="profile.resume" rel="noopener" (click)="trackResume()">
              <app-icon name="download" [size]="16" /> Resume
            </a>
          </div>
        </div>

        <div class="meta fade" style="--d:260ms">
          @for (s of profile.stats; track s.label) {
            <div class="stat">
              <span class="v">{{ s.value }}</span>
              <span class="l">{{ s.label }}</span>
            </div>
          }
        </div>
      </div>

      <div class="marquee" aria-hidden="true">
        <div class="track">
          @for (pass of [0, 1]; track pass) {
            @for (t of marquee; track t) {
              <span>{{ t }}</span><span class="sep">✦</span>
            }
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative; min-height: 100svh; display: flex; flex-direction: column;
      justify-content: flex-end; padding-top: 140px; overflow: hidden;
    }
    .inner { position: relative; z-index: 1; padding-bottom: 72px; }
    .glow { position: absolute; border-radius: 50%; filter: blur(90px); pointer-events: none; }
    .g1 { width: 720px; height: 720px; background: var(--glow-1); top: -260px; right: -160px; animation: drift 18s ease-in-out infinite alternate; }
    .g2 { width: 520px; height: 520px; background: var(--glow-2); bottom: -120px; left: -160px; animation: drift 22s ease-in-out infinite alternate-reverse; }
    @keyframes drift { to { transform: translate(-60px, 40px) scale(1.08); } }
    .grid-bg {
      position: absolute; inset: 0; pointer-events: none;
      background-image:
        linear-gradient(var(--border) 1px, transparent 1px),
        linear-gradient(90deg, var(--border) 1px, transparent 1px);
      background-size: 72px 72px;
      mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%);
      -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 30%, #000 20%, transparent 75%);
      opacity: .5;
    }

    h1 {
      font-size: clamp(44px, 8.4vw, 124px);
      line-height: .95; letter-spacing: -.055em; font-weight: 600;
    }
    h1 .serif { font-weight: 400; letter-spacing: -.03em; }
    .accent { color: var(--accent); }

    .row {
      display: flex; justify-content: space-between; align-items: flex-end; gap: 40px;
      margin-top: 44px; flex-wrap: wrap;
    }
    .lede { max-width: 56ch; font-size: 18px; color: var(--text-2); line-height: 1.6; }
    .lede strong { color: var(--text); font-weight: 500; }
    .ctas { display: flex; gap: 12px; flex-wrap: wrap; }

    .meta {
      margin-top: 64px; display: grid; grid-template-columns: repeat(4, 1fr);
      border-top: 1px solid var(--border);
    }
    .stat { padding: 22px 20px 0 0; display: flex; flex-direction: column; gap: 4px; }
    .stat + .stat { padding-left: 20px; border-left: 1px solid var(--border); }
    .v { font-size: 30px; font-weight: 600; letter-spacing: -.03em; }
    .l { font-size: 13px; color: var(--text-3); }

    .marquee {
      position: relative; z-index: 1; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
      overflow: hidden; padding: 18px 0;
      mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
    }
    .track {
      display: flex; gap: 28px; width: max-content; animation: scroll 40s linear infinite;
      font-family: var(--font-mono); font-size: 14px; color: var(--text-2); text-transform: uppercase; letter-spacing: .08em;
    }
    .sep { color: var(--accent); }
    @keyframes scroll { to { transform: translateX(-50%); } }

    .fade { opacity: 0; transform: translateY(20px); animation: in 1s var(--ease) forwards; animation-delay: var(--d); }
    @keyframes in { to { opacity: 1; transform: none; } }

    @media (max-width: 720px) {
      .br { display: none; }
      .meta { grid-template-columns: repeat(2, 1fr); }
      .stat:nth-child(3) { padding-left: 0; border-left: 0; }
      .stat { padding-bottom: 18px; }
      .lede { font-size: 16px; }
    }
  `,
})
export class HeroComponent {
  protected readonly profile = PROFILE;
  protected readonly marquee = MARQUEE;
  private readonly analytics = inject(AnalyticsService);

  protected trackResume(): void {
    this.analytics.event('file_download', { file_name: 'resume', link_location: 'hero' });
  }
}
