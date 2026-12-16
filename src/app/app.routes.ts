import { Routes } from '@angular/router';
import { HomeComponent } from './sections/home.component';
import { HOME_DESCRIPTION, HOME_SHARE_DESCRIPTION, PAGES, SITE_TITLE } from './pages';

// Each page's code loads only when it is visited (every page is also prerendered as static HTML).
const LOADERS: Record<string, () => Promise<unknown>> = {
  about: () => import('./sections/about.component').then((m) => m.AboutComponent),
  experience: () => import('./sections/experience.component').then((m) => m.ExperienceComponent),
  work: () => import('./sections/projects.component').then((m) => m.ProjectsComponent),
  skills: () => import('./sections/skills.component').then((m) => m.SkillsComponent),
  contact: () => import('./sections/contact.component').then((m) => m.ContactComponent),
};

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: SITE_TITLE,
    data: { description: HOME_DESCRIPTION, shareDescription: HOME_SHARE_DESCRIPTION },
  },
  ...PAGES.map((page) => ({
    path: page.path,
    loadComponent: LOADERS[page.path] as never,
    title: `${page.label} · ${SITE_TITLE}`,
    data: { description: page.description },
  })),
  { path: '**', redirectTo: '' },
];
