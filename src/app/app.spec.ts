import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { EXPERIENCE, PROJECTS } from './data/portfolio.data';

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
    expect(el.querySelectorAll('#experience .item').length).toBe(EXPERIENCE.length);
    const featured = el.querySelectorAll('#work .feat').length;
    const others = el.querySelectorAll('#work .row').length;
    expect(featured + others).toBe(PROJECTS.length);
  });

  it('labels the resume buttons in plain English', async () => {
    const el = await render();
    const labels = [...el.querySelectorAll('a[download]')].map((a) => a.textContent?.trim());
    expect(labels.length).toBeGreaterThan(0);
    labels.forEach((l) => expect(l).toBe('Resume'));
  });

  it('blocks the contact form until required fields are valid', async () => {
    const el = await render();
    el.querySelector<HTMLButtonElement>('#contact button[type="submit"]')!.click();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(el.querySelectorAll('#contact .err').length).toBe(3);
  });
});
