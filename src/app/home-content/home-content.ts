import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import { HeroCarousel } from '../hero-carousel/hero-carousel';
import { LocationContentService } from '../location-pages/location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';

interface Builder {
  name: string;
  href: string;
  logo: string;
  darkBackground?: boolean;
}

interface ServiceCategory {
  name: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-home-content',
  imports: [HeroCarousel, SiteVisitDialog],
  templateUrl: './home-content.html',
  styleUrl: './home-content.css',
})
export class HomeContent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly locationContent = inject(LocationContentService);
  @ViewChild('builderCarousel') private builderCarousel?: ElementRef<HTMLElement>;

  protected readonly locationNames = this.locationContent.locations.map(({ name }) => name);
  protected isSiteVisitDialogOpen = false;
  protected isWhySectionLoaded = false;
  @ViewChild('whySectionPlaceholder') private whySectionPlaceholder?: ElementRef<HTMLElement>;
  @ViewChild('whySectionOutlet', { read: ViewContainerRef })
  private whySectionOutlet?: ViewContainerRef;
  protected readonly builders: Builder[] = [
    {
      name: 'Prestige Group',
      href: 'https://www.prestigeconstructions.com/',
      logo: 'https://d1t2fddy6amcvs.cloudfront.net/images/logo.svg',
    },
    {
      name: 'Aparna Constructions',
      href: 'https://www.aparnaconstructions.com/',
      logo: 'https://www.google.com/s2/favicons?domain=aparnaconstructions.com&sz=256',
    },
    {
      name: 'Honer Homes',
      href: 'https://www.honerhomes.com/',
      logo: 'https://cdn.prod.website-files.com/676e7ec93e4c7060a1ec2bf3/676e7ec93e4c7060a1ec2fc4_BLUE%20256%20HONER%20HOMES.png',
    },
    {
      name: 'Lansum Properties',
      href: 'https://lansumproperties.com/',
      logo: 'https://lansumproperties.com/wp-content/uploads/2024/03/logo_new.svg',
    },
    {
      name: 'My Home Constructions',
      href: 'https://www.myhomeconstructions.com/',
      logo: 'https://www.myhomeconstructions.com/assets/myhome/logo.svg',
      darkBackground: true,
    },
    {
      name: 'Rajapushpa Properties',
      href: 'https://rajapushpa.in/',
      logo: 'https://www.google.com/s2/favicons?domain=rajapushpa.in&sz=256',
    },
    {
      name: 'Sumadhura Group',
      href: 'https://sumadhuragroup.com/',
      logo: 'https://sumadhuragroup.com/assets/logo.png',
    },
    {
      name: 'Brigade Group',
      href: 'https://www.brigadegroup.com/',
      logo: 'https://d1di04ifehjy6m.cloudfront.net/media/filer_public/7b/19/7b19c0ba-f6b0-43dc-9b2c-67a8ccf2fada/89x102_-_full_logo_1.svg',
    },
    {
      name: 'Auro Realty',
      href: 'https://aurorealty.com/',
      logo: 'https://aurorealty.com/images/black-logo.png',
    },
    {
      name: 'Mantri Developers',
      href: 'https://www.mantri.in/',
      logo: 'https://mantri.in/images/logo.png',
    },
  ];

  protected readonly serviceCategories: ServiceCategory[] = [
    {
      name: 'Balcony Grills',
      image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.34.42.jpeg',
      alt: 'Invisible grill installation on a high-rise balcony',
    },
    {
      name: 'Window Grills',
      image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.40.jpeg',
      alt: 'Invisible grill installation fitted to a window',
    },
    {
      name: 'Staircase Grills',
      image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.41.jpeg',
      alt: 'Invisible grill installation beside a staircase',
    },
    {
      name: 'Balcony Safety Nets',
      image: '/images/categories/balcony-safety-nets.svg',
      alt: 'Illustration of a balcony protected with a safety net',
    },
    {
      name: 'Cricket Nets',
      image: '/images/categories/cricket-nets.svg',
      alt: 'Illustration of a cricket practice net enclosure',
    },
    {
      name: 'Cloth Hangers',
      image: '/images/ourWork/Tellapur/WhatsApp%20Image%202026-12-20%20at%2018.35.07.jpeg',
      alt: 'Retractable clothes hanger installed on a balcony',
    },
  ];

  protected readonly builderCopies = [false, true];

  private animationFrameId?: number;
  private lastFrameTime?: number;
  private whySectionObserver?: IntersectionObserver;
  private whySectionLoad?: Promise<void>;
  private isDestroyed = false;

  ngAfterViewInit(): void {
    this.observeWhySection();

    if (
      typeof window === 'undefined' ||
      typeof window.requestAnimationFrame !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    this.animationFrameId = window.requestAnimationFrame(this.scrollBuilders);
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;
    this.whySectionObserver?.disconnect();

    if (this.animationFrameId !== undefined && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.animationFrameId);
    }
  }

  protected cancelSiteVisit(): void {
    this.isSiteVisitDialogOpen = false;
    void this.router.navigateByUrl('/');
  }

  private observeWhySection(): void {
    const placeholder = this.whySectionPlaceholder?.nativeElement;

    if (!placeholder || typeof window === 'undefined') {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      void this.loadWhySection();
      return;
    }

    this.whySectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some(({ isIntersecting }) => isIntersecting)) {
          this.whySectionObserver?.disconnect();
          this.whySectionObserver = undefined;
          void this.loadWhySection();
        }
      },
      { rootMargin: '550px 0px' },
    );
    this.whySectionObserver.observe(placeholder);
  }

  private loadWhySection(): Promise<void> {
    this.whySectionLoad ??= import('./why-invis-shield/why-invis-shield').then(
      ({ WhyInvisShield }) => {
        if (this.isDestroyed) {
          return;
        }

        if (!this.whySectionOutlet) {
          throw new Error('Why section outlet is unavailable.');
        }

        const section = this.whySectionOutlet.createComponent(WhyInvisShield);
        section.instance.visitRequested.subscribe(() => {
          this.isSiteVisitDialogOpen = true;
        });
        this.isWhySectionLoaded = true;
      },
    );

    return this.whySectionLoad;
  }

  private readonly scrollBuilders = (time: number): void => {
    const carousel = this.builderCarousel?.nativeElement;

    if (carousel && this.lastFrameTime !== undefined) {
      const elapsed = Math.min(time - this.lastFrameTime, 50);

      if (!document.hidden && !carousel.matches(':hover, :focus-within, :active')) {
        const cycleWidth = carousel.scrollWidth / this.builderCopies.length;

        if (cycleWidth > 0) {
          const nextScrollLeft = carousel.scrollLeft + elapsed * 0.15;
          carousel.scrollLeft = nextScrollLeft >= cycleWidth
            ? nextScrollLeft % cycleWidth
            : nextScrollLeft;
        }
      }
    }

    this.lastFrameTime = time;
    this.animationFrameId = window.requestAnimationFrame(this.scrollBuilders);
  };
}
