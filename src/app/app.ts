import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ThemeService } from './shared/theme.service';
import { AnalyticsService } from './shared/analytics.service';
import { NavComponent } from './sections/nav.component';
import { HeroComponent } from './sections/hero.component';
import { AboutComponent } from './sections/about.component';
import { ExperienceComponent } from './sections/experience.component';
import { ProjectsComponent } from './sections/projects.component';
import { SkillsComponent } from './sections/skills.component';
import { ContactComponent } from './sections/contact.component';
import { FooterComponent } from './sections/footer.component';

@Component({
  selector: 'app-root',
  imports: [
    NavComponent, HeroComponent, AboutComponent, ExperienceComponent,
    ProjectsComponent, SkillsComponent, ContactComponent, FooterComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#about">Skip to content</a>
    <app-nav />
    <main>
      <app-hero />
      <app-about />
      <app-experience />
      <app-projects />
      <app-skills />
      <app-contact />
    </main>
    <app-footer />
  `,
  styles: `
    .skip {
      position: fixed; top: 12px; left: 12px; z-index: 200; padding: 10px 16px; border-radius: 10px;
      background: var(--accent); color: var(--accent-ink); transform: translateY(-200%);
    }
    .skip:focus { transform: none; }
  `,
})
export class App {
  // Instantiated eagerly so the saved theme is applied on load.
  private readonly theme = inject(ThemeService);
  private readonly analytics = inject(AnalyticsService);
}
