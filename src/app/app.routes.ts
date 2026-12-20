import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { EmptyPage } from './empty-page';
import { HomeContent } from './home-content/home-content';
import { LocationLanding } from './location-pages/location-landing';
import { HYDERABAD_LOCATIONS } from './location-pages/location-content.service';

export const routes: Routes = [
  { path: '', component: HomeContent, pathMatch: 'full' },
  ...HYDERABAD_LOCATIONS.map(({ slug }) => ({
    path: `hyderabad/invisible-grills-in-${slug}`,
    component: LocationLanding,
    data: { locationSlug: slug },
  })),
  {
    path: 'our-works',
    loadComponent: () => import('./our-works/our-works').then(({ OurWorks }) => OurWorks),
  },
  { path: 'about', component: About },
  { path: 'blog', component: EmptyPage },
  { path: 'contact', component: Contact },
];
