import { Component, HostListener, inject } from '@angular/core';
import { LocationContentService } from '../location-pages/location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';
import { OUR_WORK_IMAGES, OurWorkCategoryId, OurWorkImage } from './our-works-images';

interface ServiceCategory {
  id: OurWorkCategoryId;
  title: string;
  filterLabel: string;
  description: string;
}

@Component({
  selector: 'app-our-works',
  standalone: true,
  imports: [SiteVisitDialog],
  templateUrl: './our-works.html',
  styleUrls: ['./our-works-motion.css', './our-works-mobile-motion.css'],
})
export class OurWorks {
  private readonly locationContent = inject(LocationContentService);

  protected readonly images = OUR_WORK_IMAGES;
  protected readonly locations = [...new Set(OUR_WORK_IMAGES.map(({ location }) => location))];
  protected readonly bookingLocations = this.locationContent.locations.map(({ name }) => name);
  protected readonly heroImages = [OUR_WORK_IMAGES[1], OUR_WORK_IMAGES[4], OUR_WORK_IMAGES[7]];
  protected readonly categoryLabels: Record<OurWorkCategoryId, string> = {
    'balcony-grills': 'Balcony Invisible Grills',
    'window-grills': 'Window Invisible Grills',
    'staircase-grills': 'Staircase Invisible Grills',
    'balcony-safety-nets': 'Balcony Safety Nets',
    'cricket-nets': 'Cricket Sports Nets',
    'cloth-hangers': 'Ceiling & Wall Mounted Cloth Hangers',
  };
  protected readonly categories: readonly ServiceCategory[] = [
    {
      id: 'balcony-grills',
      title: 'Balcony Invisible Grills',
      filterLabel: 'Balcony Grills',
      description: 'Open views, with a more reassuring boundary.',
    },
    {
      id: 'window-grills',
      title: 'Window Invisible Grills',
      filterLabel: 'Window Grills',
      description: 'Thoughtful protection that lets light in.',
    },
    {
      id: 'staircase-grills',
      title: 'Staircase Invisible Grills',
      filterLabel: 'Staircase Grills',
      description: 'A subtle safety detail for open staircases.',
    },
    {
      id: 'balcony-safety-nets',
      title: 'Balcony Safety Nets',
      filterLabel: 'Safety Nets',
      description: 'A practical protective layer for open spaces.',
    },
    {
      id: 'cricket-nets',
      title: 'Cricket Sports Nets',
      filterLabel: 'Sports Nets',
      description: 'Purpose-made netting for practice and play.',
    },
    {
      id: 'cloth-hangers',
      title: 'Ceiling Cloth Hangers & Wall Mounted Cloth Hangers',
      filterLabel: 'Cloth Hangers',
      description: 'Clever drying solutions for everyday living.',
    },
  ];

  protected activeCategory: OurWorkCategoryId | 'all' = 'all';
  protected activeLocation = 'All locations';
  protected isSiteVisitDialogOpen = false;
  protected selectedRequirement = '';
  protected isLightboxOpen = false;
  protected lightboxImages: readonly OurWorkImage[] = [];
  protected lightboxIndex = 0;

  protected get visibleImages(): readonly OurWorkImage[] {
    return this.images.filter(
      (image) =>
        (this.activeCategory === 'all' || image.category === this.activeCategory) &&
        (this.activeLocation === 'All locations' || image.location === this.activeLocation),
    );
  }

  protected get activeCategoryTitle(): string {
    if (this.activeCategory === 'all') {
      return 'Selected projects';
    }

    return this.categories.find(({ id }) => id === this.activeCategory)?.title ?? 'Selected projects';
  }

  protected categoryDescription(category: OurWorkCategoryId): string {
    return this.categories.find(({ id }) => id === category)?.description ?? '';
  }

  protected get activeImage(): OurWorkImage | null {
    return this.lightboxImages[this.lightboxIndex] ?? null;
  }

  protected imageCount(category: OurWorkCategoryId | 'all'): number {
    return this.images.filter(
      (image) =>
        (category === 'all' || image.category === category) &&
        (this.activeLocation === 'All locations' || image.location === this.activeLocation),
    ).length;
  }

  protected downloadFilename(image: OurWorkImage): string {
    const filename = image.src.split('/').pop()?.split(/[?#]/)[0] ?? 'invisshield-project';
    try {
      return decodeURIComponent(filename);
    } catch {
      return filename;
    }
  }

  protected selectCategory(category: OurWorkCategoryId | 'all'): void {
    this.activeCategory = category;
    this.closeLightbox();
  }

  protected setLocation(event: Event): void {
    if (!(event.target instanceof HTMLSelectElement)) {
      return;
    }

    this.activeLocation = event.target.value;
    this.closeLightbox();
  }

  protected openLightbox(image: OurWorkImage): void {
    this.lightboxImages = this.visibleImages;
    this.lightboxIndex = this.lightboxImages.findIndex(({ src }) => src === image.src);
    this.isLightboxOpen = this.lightboxIndex >= 0;
  }

  protected closeLightbox(): void {
    this.isLightboxOpen = false;
    this.lightboxImages = [];
    this.lightboxIndex = 0;
  }

  protected moveLightbox(direction: -1 | 1): void {
    if (this.lightboxImages.length < 2) {
      return;
    }

    this.lightboxIndex =
      (this.lightboxIndex + direction + this.lightboxImages.length) % this.lightboxImages.length;
  }

  protected openSiteVisitDialog(category?: OurWorkCategoryId): void {
    const requirementCategory =
      category ?? (this.activeCategory === 'all' ? undefined : this.activeCategory);
    this.selectedRequirement = requirementCategory
      ? this.categories.find(({ id }) => id === requirementCategory)?.title ?? ''
      : '';
    this.isSiteVisitDialogOpen = true;
  }

  protected closeSiteVisitDialog(): void {
    this.isSiteVisitDialogOpen = false;
    this.selectedRequirement = '';
  }

  @HostListener('document:keydown', ['$event'])
  protected handleKeydown(event: KeyboardEvent): void {
    if (!this.isLightboxOpen) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      this.moveLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      this.moveLightbox(1);
    }
  }
}
