import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HYDERABAD_LOCATIONS } from '../location-pages/location-content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css', './footer-responsive.css'],
})
export class Footer implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private revealObserver?: IntersectionObserver;
  protected readonly locations = HYDERABAD_LOCATIONS;

  ngAfterViewInit(): void {
    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const root = this.host.nativeElement.querySelector<HTMLElement>('.site-footer');
    if (!root) {
      return;
    }

    const targets = root.querySelectorAll<HTMLElement>(
      '.footer-cta, .footer-main > *, .footer-bottom',
    );
    root.classList.add('footer-motion-ready');
    targets.forEach((target, index) => {
      target.classList.add('footer-motion-reveal');
      target.style.setProperty('--footer-reveal-delay', `${Math.min(index, 4) * 65}ms`);
    });

    this.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('footer-motion-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );
    targets.forEach((target) => this.revealObserver?.observe(target));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }
}
