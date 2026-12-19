import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LocationContentService, LocationPageContent } from './location-content.service';

@Component({
  selector: 'app-location-landing',
  templateUrl: './location-landing.html',
  styleUrl: './location-landing.css',
})
export class LocationLanding {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(LocationContentService);
  protected readonly location: LocationPageContent;

  constructor() {
    const slug = this.route.snapshot.data['locationSlug'];

    if (typeof slug !== 'string') {
      throw new Error('Location route is missing its location slug.');
    }

    const location = this.content.getLocation(slug);

    if (!location) {
      throw new Error(`No landing page content found for location "${slug}".`);
    }

    this.location = location;
  }
}
