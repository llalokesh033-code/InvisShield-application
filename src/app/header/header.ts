import { Component, HostListener, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocationContentService } from '../location-pages/location-content.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly locationContent = inject(LocationContentService);
  protected isDrawerOpen = false;
  protected isHyderabadOpen = false;
  protected readonly locations = this.locationContent.locations;

  protected openDrawer(): void {
    this.isDrawerOpen = true;
    this.isHyderabadOpen = false;
  }

  protected closeDrawer(): void {
    this.isDrawerOpen = false;
    this.isHyderabadOpen = false;
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeDrawer();
  }
}
