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
    expect(locationLinks).toHaveLength(11);
    locationLinks[0].click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/hyderabad/invisible-grills-in-gachibowli');
    expect(compiled.querySelector('.site-drawer')).toBeNull();
    expect(compiled.querySelector('.welcome-section')).toBeNull();
    expect(compiled.querySelector('.location-hero h1')?.textContent).toContain('Gachibowli');
    expect(compiled.querySelectorAll('.location-gallery img')).toHaveLength(4);
  });

  it('should show an automatic hero carousel without manual controls', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.hero-copy h1')?.getAttribute('aria-label')).toBe(
      'Open views. Added safety.',
    );
    expect(compiled.querySelector('.hero-carousel button')).toBeNull();
  });

  it('should provide unique descriptions for each Hyderabad location', () => {
    const descriptions = TestBed.inject(LocationContentService).locations.map(
      (location) => location.description,
    );

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('should show Manikonda-only location details and additional content', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/hyderabad/invisible-grills-in-manikonda');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
      'Balcony Invisible Grills',
    );
    expect(compiled.querySelectorAll('.location-details .benefit-list li')).toHaveLength(5);
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(5);
    expect(compiled.textContent).toContain('Window Invisible Grills');
    expect(compiled.textContent).toContain('Our Installation Process');
    expect(compiled.textContent).toContain('Material Information');
    expect(compiled.querySelector('.details-heading a')?.getAttribute('href')).toContain(
      'google.com/maps',
    );

    await router.navigateByUrl('/hyderabad/invisible-grills-in-gachibowli');
    fixture.detectChanges();
    expect(compiled.querySelector('.location-extra-sections')).toBeNull();
  });

  it('should render Miyapur-specific grill content and map link', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/hyderabad/invisible-grills-in-miyapur');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
      'Invisible Grills in Miyapur',
    );
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
    expect(compiled.querySelectorAll('.location-extra-section .benefit-list li')).toHaveLength(
      18,
    );
    expect(compiled.querySelector('.details-heading a')?.textContent).toContain('Miyapur');
    expect(compiled.textContent).toContain('Contact InvisShield for invisible grill installation');

    await router.navigateByUrl('/hyderabad/invisible-grills-in-gachibowli');
    fixture.detectChanges();
    expect(compiled.querySelector('.location-extra-sections')).toBeNull();
  });

  it('should render Nanakaramguda-specific grill content and map link', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/hyderabad/invisible-grills-in-nanakaramguda');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
      'Invisible Grills in Nanakaramguda',
    );
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
    expect(compiled.querySelectorAll('.location-extra-section .benefit-list li')).toHaveLength(
      18,
    );
    expect(compiled.querySelector('.details-heading a')?.getAttribute('href')).toContain(
      '4.Nanakaramguda',
    );
    expect(compiled.textContent).toContain(
      'Choose InvisShield for invisible grills in Nanakaramguda.',
    );
  });

  it('should render location-specific grill content for the remaining Hyderabad areas', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    const compiled = fixture.nativeElement as HTMLElement;
    const locations = [
      {
        slug: 'financial-district',
        title: 'Invisible Grills in Financial District',
        mapQuery: '5.financial+district',
        callout: 'Searching for invisible grills in Financial District',
      },
      {
        slug: 'kokapet',
        title: 'Invisible Grills in Kokapet',
        mapQuery: '6.kokapet',
        callout: 'Make your Kokapet home safer',
      },
      {
        slug: 'kondapur',
        title: 'Invisible Grills in Kondapur',
        mapQuery: '7.kondapur',
        callout: 'Need invisible grills in Kondapur?',
      },
      {
        slug: 'madhapur',
        title: 'Invisible Grills in Madhapur',
        mapQuery: '8.+madhapur',
        callout: 'Looking for invisible grills in Madhapur',
      },
    ];

    for (const location of locations) {
      await router.navigateByUrl(`/hyderabad/invisible-grills-in-${location.slug}`);
      fixture.detectChanges();

      expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
        location.title,
      );
      expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
      expect(compiled.querySelectorAll('.location-extra-section .benefit-list li')).toHaveLength(
        18,
      );
      expect(compiled.querySelector('.details-heading a')?.getAttribute('href')).toContain(
        location.mapQuery,
      );
      expect(compiled.textContent).toContain(location.callout);
    }
  });

  it('should render the new Tellapur, Narsingi, and Nallagandla pages', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    const compiled = fixture.nativeElement as HTMLElement;
    const locations = [
      {
        slug: 'tellapur',
        title: 'Invisible Grills in Tellapur',
        mapQuery: 'Tellapur%2C%20Hyderabad',
        callout: 'Looking for invisible grills in Tellapur',
      },
      {
        slug: 'narsingi',
        title: 'Invisible Grills in Narsingi',
        mapQuery: 'Narsingi%2C%20Hyderabad',
        callout: 'Searching for invisible grills in Narsingi',
      },
      {
        slug: 'nallagandla',
        title: 'Invisible Grills in Nallagandla',
        mapQuery: 'Nallagandla%2C%20Hyderabad',
        callout: 'Looking for invisible grills in Nallagandla',
      },
    ];

    for (const location of locations) {
      await router.navigateByUrl(`/hyderabad/invisible-grills-in-${location.slug}`);
      fixture.detectChanges();

      expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
        location.title,
      );
      expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
      expect(compiled.querySelectorAll('.location-extra-section .benefit-list li')).toHaveLength(
        18,
      );
      expect(compiled.querySelector('.details-heading a')?.getAttribute('href')).toContain(
        location.mapQuery,
      );
      expect(compiled.textContent).toContain(location.callout);
    }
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
