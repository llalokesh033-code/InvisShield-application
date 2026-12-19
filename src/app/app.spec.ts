import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the shared header, phone link, and location', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('app-header')).not.toBeNull();
    expect(compiled.querySelector('.primary-navigation')).toBeNull();
    expect(compiled.querySelector('.phone-cta')?.getAttribute('href')).toBe('tel:+919966990967');
    expect(compiled.querySelector('.location-label')?.textContent).toContain('Hyderabad');
  });

  it('should render the floating chatbot component', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-chatbot')).not.toBeNull();
  });

  it('should render at least ten builder logos and an inaccessible carousel copy', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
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
