import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import {
  HYDERABAD_LOCATIONS,
  LocationContentService,
} from './location-pages/location-content.service';
import { OUR_WORK_IMAGES } from './our-works/our-works-images';
import { afterEach, vi } from 'vitest';

describe('App', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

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

  it('should toggle the animated menu button state', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;
    const menuButton = compiled.querySelector<HTMLButtonElement>('.menu-button');

    expect(menuButton?.querySelector('.menu-icon')).not.toBeNull();
    expect(menuButton?.getAttribute('aria-label')).toBe('Open menu');
    menuButton?.click();
    fixture.detectChanges();
    expect(menuButton?.classList.contains('is-open')).toBe(true);
    expect(menuButton?.getAttribute('aria-label')).toBe('Close menu');

    menuButton?.click();
    fixture.detectChanges();
    expect(menuButton?.classList.contains('is-open')).toBe(false);
    expect(menuButton?.getAttribute('aria-label')).toBe('Open menu');
  });

  it('should open the drawer on hover and show phone and WhatsApp shortcuts', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;
    const menuButton = compiled.querySelector<HTMLButtonElement>('.menu-button');

    const pointerEnter = new Event('pointerenter');
    Object.defineProperty(pointerEnter, 'pointerType', { value: 'mouse' });
    menuButton?.dispatchEvent(pointerEnter);
    fixture.detectChanges();
    expect(compiled.querySelector('.site-drawer')).not.toBeNull();

    menuButton?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.site-drawer')).not.toBeNull();

    expect(compiled.querySelector('.drawer-contact-link[href="tel:+917396203369"]')).not.toBeNull();
    expect(
      compiled.querySelector('.drawer-contact-link[href="https://wa.me/917396203369"]'),
    ).not.toBeNull();
    expect(compiled.querySelectorAll('.drawer-contact-link svg')).toHaveLength(2);
  });

  it('should show all six solution categories after the premium builders section', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;
    const buildersSection = compiled.querySelector('.builders-section');
    const categoriesSection = compiled.querySelector('.service-categories');

    expect(categoriesSection?.previousElementSibling).toBe(buildersSection);
    expect(compiled.querySelectorAll('.service-category-card')).toHaveLength(6);
    expect(
      [...compiled.querySelectorAll('.service-category-card h3')].map((heading) =>
        heading.textContent?.trim(),
      ),
    ).toEqual([
      'Balcony Grills',
      'Window Grills',
      'Staircase Grills',
      'Balcony Safety Nets',
      'Cricket Nets',
      'Cloth Hangers',
    ]);
    expect(
      [...compiled.querySelectorAll('.service-category-card img')].every((image) =>
        image.getAttribute('alt')?.length,
      ),
    ).toBe(true);
    expect(compiled.querySelectorAll('.service-category-card[href^="/solutions/"]')).toHaveLength(6);
    expect(compiled.querySelector('.service-categories')?.nextElementSibling?.classList.contains(
      'why-section-placeholder',
    )).toBe(true);
  });

  it('should render a solution page with project photos and a prefilled measurement request', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/solutions/window-grills');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.solution-page h1')?.textContent).toContain('Window Invisible Grills');
    expect(compiled.querySelector('#installation-title')?.textContent).toContain('Installation photos');
    expect(compiled.querySelectorAll('.solution-photo-grid figure').length).toBeGreaterThan(0);
    expect(compiled.querySelector('#solution-description-title')).not.toBeNull();
    expect(compiled.querySelector('#comparison-title')).not.toBeNull();
    expect(compiled.querySelector('#specifications-title')).not.toBeNull();

    compiled.querySelector<HTMLButtonElement>('.solution-primary-cta')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')?.textContent).toContain(
      'Get Your Free Quotation',
    );
    expect(compiled.querySelector<HTMLTextAreaElement>('textarea[name="requirement"]')?.value).toBe(
      'Window Invisible Grills',
    );
  });

  it('should render the shared footer with service-area and contact links', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-footer')).not.toBeNull();
    expect(compiled.querySelector('.footer-cta-link')?.getAttribute('href')).toBe('/contact');
    expect(compiled.querySelector('.footer-contact a[href="tel:+917396203369"]')).not.toBeNull();
    expect(compiled.querySelector('.footer-contact a[href="mailto:invisshield369@gmail.com"]')).not.toBeNull();
    expect(
      compiled.querySelector('.footer-locations a[href="/hyderabad/invisible-grills-in-gachibowli"]'),
    ).not.toBeNull();
    expect(compiled.querySelector('.footer-bottom')?.textContent).toContain(
      '© 2021 InvisShield',
    );
  });

  it('should keep the floating chatbot disabled in the application shell', async () => {
    const fixture = await renderApp();

    expect(fixture.nativeElement.querySelector('app-chatbot')).toBeNull();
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
    expect(compiled.querySelectorAll('.location-gallery img')).toHaveLength(
      OUR_WORK_IMAGES.filter(({ location }) => location === 'Gochibowli').length,
    );
  });

  it('should load the Why section on scroll and show the automatic hero carousel', async () => {
    class ImmediateIntersectionObserver implements IntersectionObserver {
      static observedTargets = 0;
      readonly root: Element | Document | null = null;
      readonly rootMargin = '';
      readonly scrollMargin = '';
      readonly thresholds: ReadonlyArray<number> = [];

      constructor(private readonly callback: IntersectionObserverCallback) {}

      observe(target: Element): void {
        ImmediateIntersectionObserver.observedTargets += 1;
        const bounds = target.getBoundingClientRect();
        this.callback(
          [
            {
              boundingClientRect: bounds,
              intersectionRatio: 1,
              intersectionRect: bounds,
              isIntersecting: true,
              rootBounds: null,
              target,
              time: 0,
            },
          ],
          this,
        );
      }

      disconnect(): void {}

      unobserve(): void {}

      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
    }

    const observerDescriptor = Object.getOwnPropertyDescriptor(window, 'IntersectionObserver');
    const videoPlaySpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue();
    vi.stubGlobal('IntersectionObserver', ImmediateIntersectionObserver);
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: ImmediateIntersectionObserver,
    });
    try {
      const fixture = await renderApp();
      const compiled = fixture.nativeElement as HTMLElement;

      expect(compiled.querySelector('.why-section-placeholder')).not.toBeNull();
      expect(ImmediateIntersectionObserver.observedTargets).toBeGreaterThan(0);
      await vi.waitFor(() => {
        fixture.detectChanges();
        expect(compiled.querySelectorAll('.why-card')).toHaveLength(6);
      });
      expect(compiled.querySelector('.why-brain-hub')).not.toBeNull();
      expect(compiled.querySelector('.why-project-photo')).toBeNull();
      expect(compiled.querySelector('.hero-copy h1')?.getAttribute('aria-label')).toBe(
        'Open views. Added safety.',
      );
      expect(compiled.querySelector('.hero-carousel button')).toBeNull();

      expect(compiled.querySelector('.why-visit-banner')).toBeNull();
    } finally {
      videoPlaySpy.mockRestore();
      if (observerDescriptor) {
        Object.defineProperty(window, 'IntersectionObserver', observerDescriptor);
      } else {
        Reflect.deleteProperty(window, 'IntersectionObserver');
      }
      vi.unstubAllGlobals();
    }
  });

  it('should provide unique descriptions for each Hyderabad location', () => {
    const descriptions = TestBed.inject(LocationContentService).locations.map(
      (location) => location.description,
    );

    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it('should show the location details and service sections on the Gachibowli page', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/hyderabad/invisible-grills-in-gachibowli');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.location-details h2')?.textContent).toContain(
      'Invisible Grills in Gachibowli',
    );
    expect(compiled.querySelectorAll('.location-details .benefit-list li')).toHaveLength(5);
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
    expect(compiled.textContent).toContain('Balcony Invisible Grills in Gachibowli');
    expect(compiled.textContent).toContain('Window Invisible Grills in Gachibowli');
    expect(compiled.textContent).toContain('Staircase Invisible Grills in Gachibowli');
    expect(compiled.textContent).toContain('Our Installation Process');
    expect(compiled.textContent).toContain('Materials & Specifications');
    expect(compiled.querySelector('.location-final-callout')).not.toBeNull();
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
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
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
    expect(compiled.querySelectorAll('.location-extra-section')).toHaveLength(6);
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

  it('should render the About page and allow its value cards to flip', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/about');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.about-page h1')?.textContent).toContain(
      'Invisible grills, thoughtfully made for modern homes',
    );
    expect(compiled.querySelectorAll('.value-card')).toHaveLength(5);

    const firstCard = compiled.querySelector<HTMLButtonElement>('.value-card');
    expect(firstCard?.getAttribute('aria-pressed')).toBe('false');
    firstCard?.click();
    fixture.detectChanges();
    expect(firstCard?.getAttribute('aria-pressed')).toBe('true');
    expect(firstCard?.classList.contains('is-flipped')).toBe(true);
    expect(router.url).toBe('/about');
  });

  it('should show all Our Works photos and filter by service', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/our-works');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.works-page h1')?.textContent).toContain('Good work.');
    expect(compiled.querySelectorAll('.work-card')).toHaveLength(OUR_WORK_IMAGES.length);
    expect(compiled.querySelectorAll('.works-category-chip')).toHaveLength(8);
    expect(compiled.querySelector('.work-card-context')?.textContent).toContain(
      'Open views, with a more reassuring boundary.',
    );
    expect(compiled.querySelector('app-why-invis-shield')).toBeNull();

    const categoryFilters = [...compiled.querySelectorAll<HTMLButtonElement>('.works-category-chip')];
    const windowGrillsFilter = categoryFilters.find((button) =>
      button.textContent?.includes('Window Grills'),
    );
    windowGrillsFilter?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.work-card')).toHaveLength(15);

    const sportsNetsFilter = categoryFilters.find((button) =>
      button.textContent?.includes('Sports Nets'),
    );
    sportsNetsFilter?.click();
    fixture.detectChanges();
    expect(compiled.querySelectorAll('.work-card')).toHaveLength(0);
    expect(compiled.querySelector('.works-empty-state')?.textContent).toContain(
      'cricket sports nets',
    );
    expect(router.url).toBe('/our-works');
  });

  it('should render the Contact page details and service categories', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/contact');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.contact-page h1')?.textContent).toContain(
      'Open views.',
    );
    expect(compiled.querySelector('.phone-method')?.getAttribute('href')).toBe(
      'tel:+917396203369',
    );
    expect(compiled.querySelector('.email-method')?.getAttribute('href')).toBe(
      'mailto:invisshield369@gmail.com',
    );
    expect(compiled.querySelectorAll('.social-icons [role="img"]')).toHaveLength(3);
    expect(compiled.querySelectorAll('.category-card')).toHaveLength(6);

    compiled.querySelector<HTMLButtonElement>('.contact-book-button')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).not.toBeNull();
    expect(compiled.querySelectorAll('select[name="location"] option')).toHaveLength(13);

    compiled.querySelector<HTMLButtonElement>('.cancel-button')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.category-action')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector<HTMLTextAreaElement>('textarea[name="requirement"]')?.value).toBe(
      'Balcony Invisible Grills',
    );
  });

  it('should open the site visit dialog with all locations and the current area selected', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/hyderabad/invisible-grills-in-manikonda');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.site-visit-trigger')?.click();
    fixture.detectChanges();

    const dialog = compiled.querySelector('[role="dialog"]');
    const locationSelect = compiled.querySelector<HTMLSelectElement>('select[name="location"]');
    expect(dialog).not.toBeNull();
    expect(compiled.querySelectorAll('select[name="location"] option')).toHaveLength(13);
    expect(locationSelect?.value).toBe('Manikonda');
    expect(dialog?.textContent).toContain('Get Your Free Quotation');
    expect(router.url).toBe('/hyderabad/invisible-grills-in-manikonda');
  });

  it('should use the shared site visit dialog from the homepage', async () => {
    const fixture = await renderApp();
    const compiled = fixture.nativeElement as HTMLElement;

    compiled.querySelector<HTMLButtonElement>('.site-visit-link')?.click();
    fixture.detectChanges();

    const locationSelect = compiled.querySelector<HTMLSelectElement>('select[name="location"]');
    expect(compiled.querySelector('[role="dialog"]')).not.toBeNull();
    expect(compiled.querySelectorAll('select[name="location"] option')).toHaveLength(13);
    expect(locationSelect?.value).toBe('');

    compiled.querySelector<HTMLButtonElement>('.cancel-button')?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('should stay on the current location when cancelling the site visit dialog', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/hyderabad/invisible-grills-in-manikonda');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.site-visit-trigger')?.click();
    fixture.detectChanges();
    compiled.querySelector<HTMLButtonElement>('.cancel-button')?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(router.url).toBe('/hyderabad/invisible-grills-in-manikonda');
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
    expect(compiled.querySelector('.location-hero h1')?.textContent).toContain('Manikonda');
  });

  it('should open WhatsApp with the completed site visit details', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    const openSpy = vi
      .spyOn(window, 'open')
      .mockReturnValue({ opener: null } as unknown as Window);
    await router.navigateByUrl('/hyderabad/invisible-grills-in-manikonda');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    compiled.querySelector<HTMLButtonElement>('.site-visit-trigger')?.click();
    fixture.detectChanges();

    const setField = (selector: string, value: string, eventName = 'input') => {
      const field = compiled.querySelector<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >(selector);
      if (!field) {
        throw new Error(`Missing form field: ${selector}`);
      }
      field.value = value;
      field.dispatchEvent(new Event(eventName, { bubbles: true }));
    };

    setField('input[name="name"]', 'Alex Morgan');
    setField('select[name="location"]', 'Narsingi', 'change');
    setField('textarea[name="requirement"]', 'Balcony invisible grills');
    setField('input[name="phone"]', '+919876543210');
    compiled.querySelector<HTMLButtonElement>('.submit-button')?.click();
    fixture.detectChanges();

    expect(openSpy).toHaveBeenCalledOnce();
    const whatsappUrl = new URL(String(openSpy.mock.calls[0][0]));
    const message = whatsappUrl.searchParams.get('text') ?? '';
    expect(whatsappUrl.hostname).toBe('wa.me');
    expect(message).toContain('Name: Alex Morgan');
    expect(message).not.toContain('Age:');
    expect(message).toContain('Location: Narsingi');
    expect(message).toContain('Requirement: Balcony invisible grills');
    expect(message).toContain('Phone number: +919876543210');
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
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

  it('should show photos from each location folder on its location page', async () => {
    const fixture = await renderApp();
    const router = TestBed.inject(Router);
    const compiled = fixture.nativeElement as HTMLElement;

    for (const location of HYDERABAD_LOCATIONS) {
      const folderName = location.name === 'Gachibowli' ? 'Gochibowli' : location.name;
      const expectedSources = OUR_WORK_IMAGES.filter(
        (image) => image.location === folderName,
      ).map(({ src }) => src);

      await router.navigateByUrl(`/hyderabad/invisible-grills-in-${location.slug}`);
      fixture.detectChanges();

      const gallerySources = Array.from(
        compiled.querySelectorAll<HTMLImageElement>('.location-gallery img'),
        (image) => image.getAttribute('src'),
      );

      expect(gallerySources).toEqual(expectedSources);
      expect(compiled.querySelector('.location-page .hero-image')?.getAttribute('src')).toBe(
        expectedSources[0],
      );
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
