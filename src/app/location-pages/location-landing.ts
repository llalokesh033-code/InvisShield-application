import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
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

type LocationPageView = LocationPageContent & {
  heroImage: string;
  images: readonly { src: string; alt: string }[];
};

@Component({
  selector: 'app-location-landing',
  imports: [SiteVisitDialog],
  templateUrl: './location-landing.html',
  styleUrl: './location-landing.css',
})
export class LocationLanding implements AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly content = inject(LocationContentService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private revealObserver?: IntersectionObserver;
  protected readonly location: LocationPageView;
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

  ngAfterViewInit(): void {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const root = this.host.nativeElement.querySelector<HTMLElement>('.location-page');
    if (!root) {
      return;
    }

    const targets = root.querySelectorAll<HTMLElement>(
      '.location-hero h1, .location-seo-sentence, .visit-banner, .location-description, ' +
        '.location-gallery figure, .location-details, .location-extra-section, .location-final-callout',
    );
    if (!targets.length) {
      return;
    }

    root.classList.add('location-motion-ready');
    targets.forEach((target, index) => {
      target.classList.add('location-motion-reveal');
      target.style.setProperty('--location-reveal-delay', `${Math.min(index, 5) * 55}ms`);
    });

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('location-motion-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    targets.forEach((target) => this.revealObserver?.observe(target));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  protected cancelSiteVisit(): void {
    this.isSiteVisitDialogOpen = false;
  }
}
