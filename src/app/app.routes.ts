import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { HomeContent } from './home-content/home-content';
import { HYDERABAD_LOCATIONS } from './location-pages/location-content.service';
import { SERVICE_SOLUTIONS } from './home-content/service-solutions';

export const routes: Routes = [
  { path: '', component: HomeContent, pathMatch: 'full' },
  ...HYDERABAD_LOCATIONS.map(({ slug }) => ({
    path: `hyderabad/invisible-grills-in-${slug}`,
    loadComponent: () =>
      import('./location-pages/location-landing').then(({ LocationLanding }) => LocationLanding),
    data: { locationSlug: slug },
  })),
  ...SERVICE_SOLUTIONS.map(({ slug }) => ({
    path: `solutions/${slug}`,
    loadComponent: () =>
      import('./solution-page/solution-page').then(({ SolutionPage }) => SolutionPage),
    data: { solutionSlug: slug },
  })),
  {
    path: 'our-works',
    loadComponent: () => import('./our-works/our-works').then(({ OurWorks }) => OurWorks),
  },
  { path: 'about', component: About },
  { path: 'blog', loadComponent: () => import('./blog/blog').then(({ Blog }) => Blog) },
  { path: 'contact', component: Contact },
];
