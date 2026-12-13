import { isPlatformBrowser } from '@angular/common';
import { DOCUMENT, Injectable, PLATFORM_ID, inject } from '@angular/core';
import { environment } from '../../environments/environment';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

/**
 * Google Analytics 4 (gtag.js).
 *
 * Off unless `environment.gaMeasurementId` is set, and never runs during prerendering
 * or in `ng serve` (the development environment leaves the ID empty).
 *
 * GA4 "enhanced measurement" (on by default in the GA property) already records page views,
 * scroll depth, outbound clicks (LinkedIn, GitHub) and file downloads (the resume).
 * `event()` is for anything extra, such as a successful contact-form send.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly doc = inject(DOCUMENT);
  private readonly enabled =
    isPlatformBrowser(inject(PLATFORM_ID)) && !!environment.gaMeasurementId;

  constructor() {
    if (this.enabled) this.load(environment.gaMeasurementId);
  }

  event(name: string, params: Record<string, unknown> = {}): void {
    if (this.enabled) window.gtag?.('event', name, params);
  }

  private load(id: string): void {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // gtag.js expects the real `arguments` object, not an array.
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', id);

    const script = this.doc.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    this.doc.head.appendChild(script);
  }
}
