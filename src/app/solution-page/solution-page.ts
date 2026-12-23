import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocationContentService } from '../location-pages/location-content.service';
import { OUR_WORK_IMAGES } from '../our-works/our-works-images';
import type { OurWorkImage } from '../our-works/our-works-images';
import { SERVICE_SOLUTIONS } from '../home-content/service-solutions';
import type { ServiceSolution } from '../home-content/service-solutions';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';

@Component({
  selector: 'app-solution-page',
  standalone: true,
  imports: [RouterLink, SiteVisitDialog],
  templateUrl: './solution-page.html',
  styleUrl: './solution-page.css',
})
export class SolutionPage implements AfterViewInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly locationContent = inject(LocationContentService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly solutionSlug = this.route.snapshot.data['solutionSlug'];

  protected readonly solution = this.getSolution(this.solutionSlug);
  protected readonly locationNames = this.locationContent.locations.map(({ name }) => name);
  protected readonly installationPhotos = OUR_WORK_IMAGES.filter(
    ({ category }) => category === this.solution.id,
  );
  protected readonly referencePhotos: readonly OurWorkImage[] =
    this.solution.id === 'balcony-safety-nets'
      ? [{
          src: '/images/solutions/balcony-safety-net.png',
          alt: 'Balcony covered with safety netting overlooking the city',
          location: 'Balcony safety net installation',
          category: 'balcony-safety-nets',
        }]
      : this.solution.id === 'cricket-nets'
        ? [{
            src: '/images/solutions/cricket-net.png',
            alt: 'Cricket practice net installation',
            location: 'Cricket net installation',
            category: 'cricket-nets',
          }]
        : [];
  protected readonly featuredPhotos: readonly OurWorkImage[] =
    this.referencePhotos.length ? this.referencePhotos : this.installationPhotos.slice(0, 4);
  protected isMeasurementDialogOpen = false;
  private revealObserver?: IntersectionObserver;
  private scrollFrame?: number;
  private hero?: HTMLElement;
  private heroImage?: HTMLImageElement;
  private progressBar?: HTMLElement;
  private heroPointerMove?: (event: PointerEvent) => void;
  private heroPointerLeave?: () => void;
  private motionEnabled = false;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const root = this.host.nativeElement.querySelector('.solution-page') as HTMLElement | null;
    if (!root) {
      return;
    }

    this.motionEnabled = true;
    root.classList.add('motion-ready');

    const revealTargets = root.querySelectorAll(
      '.solution-description > *, .solution-section-heading, .solution-photo-grid figure, ' +
        '.solution-benefit-list li, .solution-specification-grid article, ' +
        '.solution-final-cta > *',
    ) as unknown as NodeListOf<HTMLElement>;
    revealTargets.forEach((target: HTMLElement) =>
      target.classList.add('motion-reveal'),
    );

    this.hero =
      (root.querySelector('.solution-hero') as HTMLElement | null) ?? undefined;
    this.heroImage =
      (root.querySelector('.solution-hero-image') as HTMLImageElement | null) ?? undefined;
    this.progressBar =
      (root.querySelector('.solution-scroll-progress span') as HTMLElement | null) ?? undefined;

    if ('IntersectionObserver' in window) {
      this.revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-motion-visible');
              this.revealObserver?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
      );
      revealTargets.forEach((target: HTMLElement) =>
        this.revealObserver?.observe(target),
      );
    } else {
      revealTargets.forEach((target: HTMLElement) =>
        target.classList.add('is-motion-visible'),
      );
    }

    this.heroPointerMove = (event: PointerEvent) => {
      if (!this.hero || event.pointerType === 'touch') {
        return;
      }

      const rect = this.hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      this.hero.style.setProperty('--hero-x', `${x * 10}px`);
      this.hero.style.setProperty('--hero-y', `${y * 8}px`);
    };
    this.heroPointerLeave = () => {
      this.hero?.style.setProperty('--hero-x', '0px');
      this.hero?.style.setProperty('--hero-y', '0px');
    };
    this.hero?.addEventListener('pointermove', this.heroPointerMove);
    this.hero?.addEventListener('pointerleave', this.heroPointerLeave);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.onScroll);
      if (this.scrollFrame !== undefined) {
        window.cancelAnimationFrame(this.scrollFrame);
      }
    }
    if (this.hero && this.heroPointerMove) {
      this.hero.removeEventListener('pointermove', this.heroPointerMove);
    }
    if (this.hero && this.heroPointerLeave) {
      this.hero.removeEventListener('pointerleave', this.heroPointerLeave);
    }
  }

  private readonly onScroll = (): void => {
    if (!this.motionEnabled || typeof window === 'undefined') {
      return;
    }

    if (this.scrollFrame !== undefined) {
      return;
    }

    this.scrollFrame = window.requestAnimationFrame(() => {
      this.scrollFrame = undefined;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      this.progressBar?.style.setProperty('transform', `scaleX(${progress})`);

      if (this.hero && this.heroImage) {
        const rect = this.hero.getBoundingClientRect();
        const offset = Math.min(42, Math.max(-12, -rect.top * 0.08));
        this.heroImage.style.setProperty('--hero-scroll', `${offset}px`);
      }
    });
  };

  protected openMeasurementDialog(): void {
    this.isMeasurementDialogOpen = true;
  }

  protected closeMeasurementDialog(): void {
    this.isMeasurementDialogOpen = false;
  }

  private getSolution(slug: unknown): ServiceSolution {
    const solution = SERVICE_SOLUTIONS.find((item) => item.slug === slug);

    if (!solution) {
      throw new Error(`No solution page is registered for slug "${String(slug)}".`);
    }

    return solution;
  }
}
