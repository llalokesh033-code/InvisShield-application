import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { LocationContentService } from './location-pages/location-content.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    })
      .compileComponents();
  });

  async function renderApp() {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return fixture;
  }

  it('should create the app', async () => {
    const fixture = await renderApp();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the shared header, phone link, and location', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-header')).not.toBeNull();
    expect(compiled.querySelector('.menu-button')).not.toBeNull();
    expect(compiled.querySelector('.phone-cta')?.getAttribute('href')).toBe('tel:+917396203369');
    expect(compiled.querySelector('.mobile-phone-link')?.getAttribute('href')).toBe('tel:+917396203369');
    expect(compiled.querySelector('.mobile-whatsapp-link')?.getAttribute('href')).toBe(
      'https://wa.me/917396203369',
    );
    expect(compiled.querySelector('.location-label')?.textContent).toContain('Hyderabad');
  });

  it('should render the floating chatbot component', async () => {
    const fixture = await renderApp();

    expect(fixture.nativeElement.querySelector('app-chatbot')).not.toBeNull();
  });

  it('should open the Hyderabad locations and navigate to a location route', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.menu-button')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.hyderabad-link')?.click();
    fixture.detectChanges();

    const locationLinks = compiled.querySelectorAll<HTMLAnchorElement>('.location-list a');
    expect(locationLinks).toHaveLength(8);
    locationLinks[0].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/hyderabad/invisible-grills-in-gachibowli');
    expect(compiled.querySelector('.site-drawer')).toBeNull();
    expect(compiled.querySelector('.welcome-section')).toBeNull();
    expect(compiled.querySelector('.location-hero h1')?.textContent).toContain('Gachibowli');
    expect(compiled.querySelectorAll('.location-gallery img')).toHaveLength(4);
  });

  it('should provide unique descriptions for each Hyderabad location', () => {
    const descriptions = TestBed.inject(LocationContentService).locations.map(
      (location) => location.description,
    );

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('should render at least ten builder logos and an inaccessible carousel copy', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;
    const primaryLogos = compiled.querySelectorAll(
      '.builder-group:not([aria-hidden="true"]) .builder-card img',
    );
    const clonedCards = compiled.querySelectorAll(
      '.builder-group[aria-hidden="true"] .builder-card[tabindex="-1"]',
    );

    expect(compiled.querySelector('.welcome-section h1')?.textContent).toContain('InvisShield');
    expect(primaryLogos.length).toBeGreaterThanOrEqual(10);
    expect(clonedCards.length).toBe(primaryLogos.length);
  });
});
