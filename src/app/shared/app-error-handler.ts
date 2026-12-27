import { ErrorHandler, Injectable, inject } from '@angular/core';
import { ErrorNotificationService } from './error-notification.service';

@Injectable()
export class AppErrorHandler implements ErrorHandler {
  private readonly notifications = inject(ErrorNotificationService);

  handleError(error: unknown): void {
    console.error(error);
    const detail =
      error instanceof Error && error.message
        ? error.message
        : typeof error === 'string'
          ? error
          : 'Unexpected application error';
    this.notifications.show(detail);
  }
}
