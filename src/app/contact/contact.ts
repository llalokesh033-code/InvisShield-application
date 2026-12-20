import { Component, inject } from '@angular/core';
import { LocationContentService } from '../location-pages/location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';

interface ContactCategory {
  title: string;
  description: string;
  icon: 'balcony' | 'window' | 'staircase' | 'safety-net' | 'cricket-net' | 'hanger';
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [SiteVisitDialog],
  templateUrl: './contact.html',
})
export class Contact {
  private readonly locationContent = inject(LocationContentService);

  protected readonly locationNames = this.locationContent.locations.map(({ name }) => name);
  protected isSiteVisitDialogOpen = false;
  protected selectedRequirement = '';

  protected readonly categories: readonly ContactCategory[] = [
    {
      title: 'Balcony Invisible Grills',
      description: 'Add a discreet safety layer while keeping your balcony open to the view.',
      icon: 'balcony',
    },
    {
      title: 'Window Invisible Grills',
      description: 'Keep natural light and airflow while adding protection around windows.',
      icon: 'window',
    },
    {
      title: 'Staircase Invisible Grills',
      description: 'Explore a neat cable solution for staircase edges and open gaps.',
      icon: 'staircase',
    },
    {
      title: 'Balcony Safety Nets',
      description: 'Add a protective net barrier to balcony openings for added peace of mind.',
      icon: 'safety-net',
    },
    {
      title: 'Cricket Sports Nets',
      description: 'Create a defined practice area with durable nets for cricket and other sports.',
      icon: 'cricket-net',
    },
    {
      title: 'Ceiling Cloth Hangers & Wall Mounted Cloth Hangers',
      description: 'Make everyday drying easier with ceiling-mounted or wall-mounted hanger options.',
      icon: 'hanger',
    },
  ];

  protected openSiteVisitDialog(requirement = ''): void {
    this.selectedRequirement = requirement;
    this.isSiteVisitDialogOpen = true;
  }

  protected closeSiteVisitDialog(): void {
    this.isSiteVisitDialogOpen = false;
    this.selectedRequirement = '';
  }
}
