import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  TitleStrategy, provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling, withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';
import { PageMetaStrategy } from './shared/page-meta.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Wait for the page's code before the first draw, so the prerendered HTML is reused as is.
      withEnabledBlockingInitialNavigation(),
      // A new page starts at the top; Back returns to where you were.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
      // Pages cross-fade where the browser supports it.
      withViewTransitions({ skipInitialTransition: true }),
    ),
    { provide: TitleStrategy, useClass: PageMetaStrategy },
    // Reuses the prerendered HTML instead of re-drawing it, and replays clicks made before the app wakes up.
    provideClientHydration(withEventReplay()),
  ],
};
