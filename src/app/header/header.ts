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
  private openedByHover = false;

  protected openDrawer(): void {
    this.openedByHover = false;
    this.isDrawerOpen = true;
    this.isHyderabadOpen = false;
  }

  protected openDrawerOnPointer(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }

    if (!this.isDrawerOpen) {
      this.openDrawer();
      this.openedByHover = true;
    }
  }

  protected toggleDrawer(): void {
    if (this.openedByHover) {
      this.openedByHover = false;
      return;
    }

    if (this.isDrawerOpen) {
      this.closeDrawer();
    } else {
      this.openDrawer();
    }
  }

  protected onDrawerMouseEnter(): void {
    this.openedByHover = false;
  }

  protected closeDrawer(): void {
    this.openedByHover = false;
    this.isDrawerOpen = false;
    this.isHyderabadOpen = false;
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeDrawer();
  }
}
