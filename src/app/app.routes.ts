import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'work/:slug',
    loadComponent: () =>
      import('./features/case-study/case-study-page.component').then(
        (m) => m.CaseStudyPageComponent
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
