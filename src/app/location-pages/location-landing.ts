import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LocationContentService, LocationPageContent } from './location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';
import { OUR_WORK_IMAGES } from '../our-works/our-works-images';

const galleryLocationAliases: Readonly<Record<string, string>> = {
  gachibowli: 'gochibowli',
};

function normalizeLocationName(name: string): string {
  return name.replace(/\s+/g, '').toLowerCase();
}

@Component({
  selector: 'app-location-landing',
  imports: [SiteVisitDialog],
  templateUrl: './location-landing.html',
  styleUrl: './location-landing.css',
})
export class LocationLanding {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(LocationContentService);
  protected readonly location: LocationPageContent;
  protected readonly locationNames = this.content.locations.map(({ name }) => name);
  protected isSiteVisitDialogOpen = false;

  constructor() {
    const slug = this.route.snapshot.data['locationSlug'];

    if (typeof slug !== 'string') {
      throw new Error('Location route is missing its location slug.');
    }

    const location = this.content.getLocation(slug);

    if (!location) {
      throw new Error(`No landing page content found for location "${slug}".`);
    }

    const normalizedLocation = normalizeLocationName(location.name);
    const locationKey = galleryLocationAliases[normalizedLocation] ?? normalizedLocation;
    const projectImages = OUR_WORK_IMAGES.filter(
      (image) => normalizeLocationName(image.location) === locationKey,
    ).map(({ src, alt }) => ({ src, alt }));

    if (projectImages.length === 0) {
      throw new Error(`No project gallery images found for location "${location.name}".`);
    }

    this.location = {
      ...location,
      heroImage: projectImages[0].src,
      images: projectImages,
    };
  }

  protected cancelSiteVisit(): void {
    this.isSiteVisitDialogOpen = false;
  }
}
