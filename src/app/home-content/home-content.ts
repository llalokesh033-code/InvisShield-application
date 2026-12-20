import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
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

  protected readonly builderCopies = [false, true];

  private animationFrameId?: number;
  private lastFrameTime?: number;

  ngAfterViewInit(): void {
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
    if (this.animationFrameId !== undefined && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.animationFrameId);
    }
  }

  protected cancelSiteVisit(): void {
    this.isSiteVisitDialogOpen = false;
    void this.router.navigateByUrl('/');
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
