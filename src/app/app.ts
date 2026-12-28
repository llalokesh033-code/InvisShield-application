import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';
import { ErrorNotificationService } from './shared/error-notification.service';

@Component({
  imports: [Footer, Header, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  private readonly errorNotifications = inject(ErrorNotificationService);
  protected readonly errorMessage = this.errorNotifications.message;
  protected dismissError = (): void => this.errorNotifications.dismiss();
  protected shareErrorWhatsApp = (): void => this.errorNotifications.shareViaWhatsApp();
  protected shareErrorEmail = (): void => this.errorNotifications.shareViaEmail();

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      window.addEventListener('invisshield:error', this.handleReportedError);
    }
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('invisshield:error', this.handleReportedError);
    }
  }

  private readonly handleReportedError = (event: Event): void => {
    const detail = (event as CustomEvent<unknown>).detail;
    this.errorNotifications.show(
      typeof detail === 'string' && detail.trim()
        ? detail
        : detail instanceof Error
          ? detail.message
          : 'Test application error',
    );
  };
}
