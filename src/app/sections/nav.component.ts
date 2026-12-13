import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { IconComponent } from '../shared/icon.component';
import { ThemeService } from '../shared/theme.service';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-nav',
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="nav" [class.scrolled]="scrolled()">
      <div class="bar">
        <a href="#top" class="logo" aria-label="Back to top">
          <span class="name">{{ profile.name }}</span>
        </a>

        <nav class="links" [class.open]="menuOpen()" aria-label="Primary">
          @for (link of links; track link.id) {
            <a [href]="'#' + link.id" [class.active]="active() === link.id" (click)="menuOpen.set(false)">
              {{ link.label }}
            </a>
          }
        </nav>

        <div class="actions">
          <button class="icon-btn" (click)="theme.toggle()"
                  [attr.aria-label]="theme.theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'">
            <app-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" />
          </button>
          <a class="cta" href="#contact">Let’s talk</a>
          <button class="icon-btn menu" (click)="menuOpen.set(!menuOpen())"
                  [attr.aria-expanded]="menuOpen()" aria-label="Toggle menu">
            <app-icon [name]="menuOpen() ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .nav {
      position: fixed; top: 16px; left: 0; right: 0; z-index: 50;
      display: flex; justify-content: center; padding: 0 16px;
      pointer-events: none;
    }
    .bar {
      pointer-events: auto;
      width: 100%; max-width: 1080px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
      padding: 8px 8px 8px 16px;
      border-radius: 999px;
      border: 1px solid transparent;
      transition: background .4s var(--ease), border-color .4s var(--ease), backdrop-filter .4s;
    }
    .scrolled .bar {
      background: color-mix(in srgb, var(--bg) 70%, transparent);
      backdrop-filter: blur(18px) saturate(1.4);
      -webkit-backdrop-filter: blur(18px) saturate(1.4);
      border-color: var(--border);
    }
    .logo { display: flex; align-items: center; min-height: 40px; font-weight: 600; font-size: 17px; letter-spacing: -.02em; white-space: nowrap; }
    .logo:hover .name { color: var(--accent); }
    .name { transition: color .2s; }
    .links { display: flex; gap: 2px; }
    .links a {
      padding: 8px 14px; border-radius: 999px; font-size: 14px; color: var(--text-2);
      transition: color .2s, background .2s;
    }
    .links a:hover { color: var(--text); }
    .links a.active { color: var(--text); background: var(--surface-hover); }
    .actions { display: flex; align-items: center; gap: 6px; }
    .icon-btn {
      width: 40px; height: 40px; border-radius: 999px; display: grid; place-items: center;
      background: transparent; border: 1px solid var(--border); color: var(--text-2);
      transition: color .2s, background .2s;
    }
    .icon-btn:hover { color: var(--text); background: var(--surface-hover); }
    .cta {
      height: 40px; padding: 0 18px; display: inline-flex; align-items: center; border-radius: 999px;
      background: var(--text); color: var(--bg); font-size: 14px; font-weight: 500;
      transition: transform .3s var(--ease);
    }
    .cta:hover { transform: translateY(-1px); }
    .menu { display: none; }

    @media (max-width: 900px) {
      .menu { display: grid; }
      .cta { display: none; }
      .links {
        position: absolute; top: 64px; left: 16px; right: 16px;
        flex-direction: column; padding: 10px; border-radius: 20px;
        background: var(--bg-raised); border: 1px solid var(--border); box-shadow: var(--shadow);
        opacity: 0; transform: translateY(-8px); pointer-events: none;
        transition: opacity .25s var(--ease), transform .25s var(--ease);
      }
      .links.open { opacity: 1; transform: none; pointer-events: auto; }
      .links a { padding: 14px 16px; font-size: 16px; }
    }
  `,
})
export class NavComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly profile = PROFILE;
  protected readonly scrolled = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly active = signal('');
  protected readonly links = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 24);
    const probe = window.innerHeight * 0.35;
    let current = '';
    for (const { id } of this.links) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= probe) current = id;
    }
    this.active.set(current);
  }
}
