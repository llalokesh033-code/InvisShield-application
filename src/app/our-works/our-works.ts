import { Component, HostListener, inject } from '@angular/core';
import { LocationContentService } from '../location-pages/location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';
import { ErrorNotificationService } from '../shared/error-notification.service';
import { INSTALLATION_VIDEOS } from '../shared/installation-videos';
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
  private readonly errorNotifications = inject(ErrorNotificationService);
  private readonly locationContent = inject(LocationContentService);

  protected readonly images = OUR_WORK_IMAGES;
  protected readonly videos = INSTALLATION_VIDEOS;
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

  protected activeCategory: OurWorkCategoryId | 'all' | 'videos' = 'all';
  protected activeLocation = 'All locations';
  protected isSiteVisitDialogOpen = false;
  protected selectedRequirement = '';
  protected isLightboxOpen = false;
  protected lightboxImages: readonly OurWorkImage[] = [];
  protected lightboxIndex = 0;

  protected get visibleImages(): readonly OurWorkImage[] {
    if (this.activeCategory === 'videos') {
      return [];
    }

    return this.images.filter(
      (image) =>
        (this.activeCategory === 'all' || image.category === this.activeCategory) &&
        (this.activeLocation === 'All locations' || image.location === this.activeLocation),
    );
  }

  protected get visibleMediaCount(): number {
    return this.activeCategory === 'videos' ? this.videos.length : this.visibleImages.length;
  }

  protected get visibleMediaType(): string {
    return this.activeCategory === 'videos' ? 'videos' : 'photos';
  }

  protected get activeCategoryTitle(): string {
    if (this.activeCategory === 'all') {
      return 'Selected projects';
    }

    if (this.activeCategory === 'videos') {
      return 'Installation videos';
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

  protected async downloadImage(image: OurWorkImage): Promise<void> {
    try {
      const response = await fetch(image.src);
      if (!response.ok) {
        throw new Error(`Unable to load image: ${response.status}`);
      }

      const sourceBlob = await response.blob();
      const sourceUrl = URL.createObjectURL(sourceBlob);
      const sourceImage = new Image();
      sourceImage.src = sourceUrl;
      await sourceImage.decode();

      const canvas = document.createElement('canvas');
      canvas.width = sourceImage.naturalWidth;
      canvas.height = sourceImage.naturalHeight;
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('Canvas is unavailable');
      }

      context.drawImage(sourceImage, 0, 0);
      const fontSize = Math.max(34, Math.round(canvas.width * 0.058));
      const text = '© InvisShield';
      context.font = `700 ${fontSize}px Arial, sans-serif`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';

      context.save();
      context.translate(canvas.width * 0.5, canvas.height * 0.5);
      context.rotate(-Math.atan2(canvas.height, canvas.width));
      context.fillStyle = 'rgba(255, 255, 255, 0.34)';
      context.shadowColor = 'rgba(0, 0, 0, 0.22)';
      context.shadowBlur = Math.max(1, fontSize * 0.08);
      context.fillText(text, 0, 0);
      context.restore();

      URL.revokeObjectURL(sourceUrl);
      const outputBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('Unable to create download'))),
          'image/png',
        );
      });
      const downloadUrl = URL.createObjectURL(outputBlob);
      const link = document.createElement('a');
      const baseName = this.downloadFilename(image).replace(/\.[^.]+$/, '') || 'invisshield-project';
      link.href = downloadUrl;
      link.download = `${baseName}-invisshield.png`;
      link.click();
      URL.revokeObjectURL(downloadUrl);
    } catch {
      this.errorNotifications.show('The protected image download failed. Opening the original image instead.');
      try {
        window.open(image.src, '_blank');
      } catch {
        this.errorNotifications.show('Unable to open or download this image.');
      }
    }
  }

  protected selectCategory(category: OurWorkCategoryId | 'all' | 'videos'): void {
    this.activeCategory = category;
    if (category === 'videos') {
      this.activeLocation = 'All locations';
    }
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
      category ??
      (this.activeCategory === 'all' || this.activeCategory === 'videos'
        ? undefined
        : this.activeCategory);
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
    const screenshotShortcut =
      event.key === 'PrintScreen' ||
      ((event.ctrlKey || event.metaKey) && ['s', 'p'].includes(event.key.toLowerCase())) ||
      (event.metaKey && event.shiftKey && ['3', '4', '5', '6'].includes(event.key));

    if (screenshotShortcut) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    if (this.isLightboxOpen && event.key === 'Escape') {
      this.closeLightbox();
    } else if (this.isLightboxOpen && event.key === 'ArrowLeft') {
      this.moveLightbox(-1);
    } else if (this.isLightboxOpen && event.key === 'ArrowRight') {
      this.moveLightbox(1);
    }
  }

  @HostListener('document:contextmenu', ['$event'])
  protected preventContextMenu(event: MouseEvent): void {
    event.preventDefault();
  }

  @HostListener('document:dragstart', ['$event'])
  protected preventDrag(event: DragEvent): void {
    if (event.target instanceof HTMLImageElement) {
      event.preventDefault();
    }
  }

  @HostListener('document:copy', ['$event'])
  protected preventCopy(event: ClipboardEvent): void {
    event.preventDefault();
  }

  protected handleVideoError(event: Event): void {
    const video = event.currentTarget;
    if (!(video instanceof HTMLVideoElement) || !video.error || video.dataset['errorNotified']) {
      return;
    }

    video.dataset['errorNotified'] = 'true';
    this.errorNotifications.show('An installation video could not be loaded. Please try again later.');
  }
}
