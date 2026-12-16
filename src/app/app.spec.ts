import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, TitleStrategy, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { EXPERIENCE, PROFILE, PROJECTS } from './data/portfolio.data';
import { PAGES } from './pages';
import { PageMetaStrategy } from './shared/page-meta.strategy';

describe('App', () => {
  beforeEach(async () => {
    // jsdom has no matchMedia / IntersectionObserver; the app should cope without them.
    window.matchMedia ??= (() => ({ matches: false })) as unknown as typeof window.matchMedia;
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), { provide: TitleStrategy, useClass: PageMetaStrategy }],
    }).compileComponents();
  });

  /** Renders the app on one page, e.g. '/experience'. */
  async function render(url = '/'): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the hero headline and the name in the nav', async () => {
    const el = await render();
    expect(el.querySelector('h1')?.textContent).toContain('Vijeth');
    expect(el.textContent).not.toContain("Open to new roles");
    expect(el.querySelector('.logo')?.textContent?.trim()).toBe('Vijeth Venkatesha');
  });

  it('links the header to a separate page for each section', async () => {
    const el = await render();
    const hrefs = [...el.querySelectorAll<HTMLAnchorElement>('nav a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/about', '/experience', '/work', '/skills', '/contact']);
    expect(el.querySelector('#about')).toBeNull(); // the home page no longer holds every section
  });

  it('shows only the chosen section on each page, with its own title and a link to the next page', async () => {
    const ids: Record<string, string> = { about: 'about', experience: 'experience', work: 'work', skills: 'skills', contact: 'contact' };
    for (const [i, page] of PAGES.entries()) {
      const el = await render('/' + page.path);
      expect(el.querySelector('#' + ids[page.path]), page.path).not.toBeNull();
      expect(el.querySelectorAll('main section.section').length, page.path).toBe(1);
      expect(document.title).toBe(`${page.label} · Vijeth Portfolio`);
      expect(el.querySelector('nav a.active')?.textContent?.trim()).toBe(page.label);
      const next = el.querySelector('app-next-page a')?.getAttribute('href') ?? null;
      expect(next, page.path).toBe(i < PAGES.length - 1 ? '/' + PAGES[i + 1].path : null);
    }
  });

  it('lists every page on the home page', async () => {
    const el = await render();
    expect(document.title).toBe('Vijeth Portfolio');
    const hrefs = [...el.querySelectorAll<HTMLAnchorElement>('.explore a')].map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(PAGES.map((p) => '/' + p.path));
  });

  it('lists every job and every project', async () => {
    let el = await render('/experience');
    expect(el.querySelectorAll('#experience [role="tabpanel"]').length).toBe(EXPERIENCE.length);
    el = await render('/work');
    const featured = el.querySelectorAll('#work .feat').length;
    const others = el.querySelectorAll('#work .row').length;
    expect(featured + others).toBe(PROJECTS.length);
  });

  it('shows one start year per role on the experience timeline, newest first', async () => {
    const el = await render('/experience');
    const years = [...el.querySelectorAll('#experience [role="tab"] .year')].map((y) => y.textContent?.trim());
    expect(years).toEqual(EXPERIENCE.map((j) => j.year));
    expect([...years].sort().reverse()).toEqual(years);
    EXPERIENCE.forEach((j) => expect(j.highlights.length).toBeGreaterThanOrEqual(3));
    EXPERIENCE.forEach((j) => expect(j.highlights.length).toBeLessThanOrEqual(4));
  });

  it('changes role with the years, the arrows and the arrow keys', async () => {
    const el = await render('/experience');
    const app = TestBed.inject(ApplicationRef);
    const tabs = [...el.querySelectorAll<HTMLButtonElement>('#experience [role="tab"]')];
    const selected = () => tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const [newer, earlier] = [...el.querySelectorAll<HTMLButtonElement>('#experience .arrow')];
    expect(selected()).toBe(0);
    expect(newer.getAttribute('aria-disabled')).toBe('true');

    earlier.click();
    await app.whenStable();
    expect(selected()).toBe(1);

    tabs[3].click();
    await app.whenStable();
    expect(selected()).toBe(3);
    expect(el.querySelector('#xp-panel-3')?.getAttribute('aria-hidden')).toBeNull();
    expect(el.querySelector('#xp-panel-0')?.getAttribute('aria-hidden')).toBe('true');

    tabs[3].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await app.whenStable();
    expect(selected()).toBe(EXPERIENCE.length - 1);
    expect(earlier.getAttribute('aria-disabled')).toBe('true');

    tabs[4].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await app.whenStable();
    expect(selected()).toBe(EXPERIENCE.length - 2);
  });

  it('keeps the card under the finger when a phone hands the touch from a bullet point to the deck', async () => {
    const el = await render('/experience');
    const app = TestBed.inject(ApplicationRef);
    const deck = el.querySelector<HTMLElement>('#experience .viewport')!;
    const point = el.querySelector<HTMLElement>('#xp-panel-0 li')!;
    const track = el.querySelector<HTMLElement>('#experience .track')!;
    const tabs = [...el.querySelectorAll('#experience [role="tab"]')];
    const fire = (target: HTMLElement, type: string, x: number) =>
      target.dispatchEvent(new MouseEvent(type, { bubbles: true, clientX: x, clientY: 100 }));

    fire(point, 'pointerdown', 300);
    fire(point, 'pointermove', 280);
    fire(point, 'lostpointercapture', 280); // the browser moves the finger over to the deck
    for (let x = 260; x >= 100; x -= 20) fire(deck, 'pointermove', x);
    await app.whenStable();
    expect(track.style.getPropertyValue('--dx')).toBe('-200px');

    fire(deck, 'pointerup', 100);
    await app.whenStable();
    expect(tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true')).toBe(1);
    expect(track.style.getPropertyValue('--dx')).toBe('0px');
  });

  it('labels the resume buttons in plain English and links them to Drive', async () => {
    const el = await render();
    const links = [...el.querySelectorAll<HTMLAnchorElement>('a.resume-link')];
    expect(links.length).toBeGreaterThan(0);
    links.forEach((a) => {
      expect(a.textContent?.trim()).toBe('Resume');
      expect(a.getAttribute('href')).toBe(PROFILE.resume);
    });
  });

  it('blocks the contact form until required fields are valid', async () => {
    const el = await render('/contact');
    el.querySelector<HTMLButtonElement>('#contact button[type="submit"]')!.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(el.querySelectorAll('#contact .err').length).toBe(3);
  });
});
