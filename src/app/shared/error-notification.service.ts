import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ErrorNotificationService {
  readonly message = signal('');
  private readonly whatsappNumber = '917396203369';
  private readonly supportEmail = 'invisshield369@gmail.com';

  show(message: string): void {
    this.message.set(message);
  }

  dismiss(): void {
    this.message.set('');
  }

  shareViaWhatsApp(): void {
    const message = this.message();
    if (!message || typeof window === 'undefined') {
      return;
    }

    const report = [
      'Hello InvisShield, I encountered an application error.',
      `Error: ${message}`,
      `Page: ${window.location.href}`,
    ].join('\n');
    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(report)}`,
      '_blank',
      'noopener,noreferrer',
    );
  }

  shareViaEmail(): void {
    const message = this.message();
    if (!message || typeof window === 'undefined') {
      return;
    }

    window.location.href = this.buildEmailUrl(message, window.location.href);
  }

  buildEmailUrl(message: string, pageUrl: string): string {
    const subject = encodeURIComponent('InvisShield application error report');
    const body = encodeURIComponent([
      'Hello InvisShield,',
      '',
      'I encountered an application error.',
      `Error: ${message}`,
      `Page: ${pageUrl}`,
    ].join('\n'));
    return `mailto:${this.supportEmail}?subject=${subject}&body=${body}`;
  }
}
