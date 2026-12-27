import { TestBed } from '@angular/core/testing';
import { ErrorNotificationService } from './error-notification.service';

describe('ErrorNotificationService', () => {
  it('builds an error email for the configured support address', () => {
    TestBed.configureTestingModule({});
    const service = TestBed.inject(ErrorNotificationService);
    const url = service.buildEmailUrl(
      'Test application error',
      'http://localhost:4200/contact',
    );

    expect(url.startsWith('mailto:invisshield369@gmail.com?')).toBe(true);
    expect(decodeURIComponent(url)).toContain('subject=InvisShield application error report');
    expect(decodeURIComponent(url)).toContain('Error: Test application error');
    expect(decodeURIComponent(url)).toContain('Page: http://localhost:4200/contact');
  });
});
