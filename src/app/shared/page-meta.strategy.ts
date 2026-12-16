import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { environment } from '../../environments/environment';
import { HOME_DESCRIPTION, SITE_TITLE } from '../pages';

/**
 * Sets each page's tab title, search description, canonical URL and link-preview tags
 * (LinkedIn, Slack, iMessage, X) from its route. Runs while prerendering too, so every
 * page's static HTML carries its own tags.
 */
@Injectable({ providedIn: 'root' })
export class PageMetaStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const title = this.buildTitle(snapshot) ?? SITE_TITLE;
    const description: string = route.data['description'] ?? HOME_DESCRIPTION;
    const share: string = route.data['shareDescription'] ?? description;
    // Netlify serves each page at its folder address (/experience/), so that is the canonical form.
    const path = snapshot.url.split(/[?#]/)[0].replace(/\/+$/, '');
    const url = environment.siteUrl + (path ? path + '/' : '/');

    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: share });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: share });
    this.doc.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }
}
