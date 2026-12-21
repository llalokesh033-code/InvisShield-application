import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HYDERABAD_LOCATIONS } from '../location-pages/location-content.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css', './footer-responsive.css'],
})
export class Footer {
  protected readonly locations = HYDERABAD_LOCATIONS;
  protected readonly currentYear = new Date().getFullYear();
}
