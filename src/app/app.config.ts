import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Reuses the prerendered HTML instead of re-drawing it, and replays clicks made before the app wakes up.
    provideClientHydration(withEventReplay()),
  ],
};
