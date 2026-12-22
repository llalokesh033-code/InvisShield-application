import { Component, inject } from '@angular/core';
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
export class SolutionPage {
  private readonly route = inject(ActivatedRoute);
  private readonly locationContent = inject(LocationContentService);
  private readonly solutionSlug = this.route.snapshot.data['solutionSlug'];

  protected readonly solution = this.getSolution(this.solutionSlug);
  protected readonly locationNames = this.locationContent.locations.map(({ name }) => name);
  protected readonly installationPhotos = OUR_WORK_IMAGES.filter(
    ({ category }) => category === this.solution.id,
  );
  protected readonly featuredPhotos = this.installationPhotos.slice(0, 4);
  protected readonly projects = [
    ...new Map(this.installationPhotos.map((photo) => [photo.location, photo])).values(),
  ];
  protected isMeasurementDialogOpen = false;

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
