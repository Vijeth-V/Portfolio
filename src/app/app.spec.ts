import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { EXPERIENCE, PROFILE, PROJECTS } from './data/portfolio.data';

describe('App', () => {
  beforeEach(async () => {
    // jsdom has no matchMedia / IntersectionObserver; the app should cope without them.
    window.matchMedia ??= (() => ({ matches: false })) as unknown as typeof window.matchMedia;
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the hero headline and the name in the nav', async () => {
    const el = await render();
    expect(el.querySelector('h1')?.textContent).toContain('Vijeth');
    expect(el.textContent).not.toContain("Open to new roles");
    expect(el.querySelector('.logo')?.textContent?.trim()).toBe('Vijeth Venkatesha');
  });

  it('renders every section the nav links to', async () => {
    const el = await render();
    const targets = [...el.querySelectorAll<HTMLAnchorElement>('nav a')].map((a) => a.getAttribute('href'));
    for (const href of targets) {
      expect(el.querySelector(href!), `missing section ${href}`).not.toBeNull();
    }
  });

  it('lists every job and every project', async () => {
    const el = await render();
    expect(el.querySelectorAll('#experience [role="tabpanel"]').length).toBe(EXPERIENCE.length);
    const featured = el.querySelectorAll('#work .feat').length;
    const others = el.querySelectorAll('#work .row').length;
    expect(featured + others).toBe(PROJECTS.length);
  });

  it('shows one start year per role on the experience timeline, newest first', async () => {
    const el = await render();
    const years = [...el.querySelectorAll('#experience [role="tab"] .year')].map((y) => y.textContent?.trim());
    expect(years).toEqual(EXPERIENCE.map((j) => j.year));
    expect([...years].sort().reverse()).toEqual(years);
    EXPERIENCE.forEach((j) => expect(j.highlights.length).toBeGreaterThanOrEqual(3));
    EXPERIENCE.forEach((j) => expect(j.highlights.length).toBeLessThanOrEqual(4));
  });

  it('changes role with the years, the arrows and the arrow keys', async () => {
    const el = await render();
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
    const el = await render();
    el.querySelector<HTMLButtonElement>('#contact button[type="submit"]')!.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(el.querySelectorAll('#contact .err').length).toBe(3);
  });
});
