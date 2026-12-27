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
  private readonly welcomeMessage =
    'Welcome to InvisShield, Invisible Grills in Hyderabad';
  private welcomeStarted = false;

  ngOnInit(): void {
    window.addEventListener('invisshield:error', this.handleReportedError);
    const synthesis = this.getSpeechSynthesis();
    if (!synthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      return;
    }

    window.addEventListener('pointerdown', this.playOnInteraction, { once: true });
    window.addEventListener('keydown', this.playOnInteraction, { once: true });
    if (typeof synthesis.addEventListener === 'function') {
      synthesis.addEventListener('voiceschanged', this.handleVoicesChanged);
    }
    window.setTimeout(() => this.speakWelcome(), 500);
    window.setTimeout(() => this.speakWelcome(), 1500);
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.playOnInteraction);
      window.removeEventListener('keydown', this.playOnInteraction);
      window.removeEventListener('invisshield:error', this.handleReportedError);
      const synthesis = this.getSpeechSynthesis();
      if (typeof synthesis?.removeEventListener === 'function') {
        synthesis.removeEventListener('voiceschanged', this.handleVoicesChanged);
      }
    }
  }

  private getSpeechSynthesis(): SpeechSynthesis | undefined {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !window.speechSynthesis
    ) {
      return undefined;
    }
    return window.speechSynthesis;
  }

  private readonly handleVoicesChanged = (): void => {
    if (!this.welcomeStarted) {
      this.speakWelcome();
    }
  };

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

  private readonly playOnInteraction = (): void => {
    window.removeEventListener('pointerdown', this.playOnInteraction);
    window.removeEventListener('keydown', this.playOnInteraction);

    if (!this.welcomeStarted) {
      this.speakWelcome();
    }
  };

  private speakWelcome(): void {
    const synthesis = this.getSpeechSynthesis();
    if (
      this.welcomeStarted ||
      !synthesis ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      return;
    }

    synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(this.welcomeMessage);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1.1;

    const voices = synthesis.getVoices();
    const femaleVoiceNames =
      /\b(samantha|victoria|karen|moira|fiona|tessa|susan|zira|aria|jenny|sonia|ava|emma|serena|heather|siri|female|lekha|heera|priya|neerja|veena)\b/i;
    const femaleEnglishVoices = voices.filter(
      (voice) =>
        femaleVoiceNames.test(voice.name) &&
        voice.lang.toLowerCase().replace('_', '-').startsWith('en'),
    );

    utterance.voice =
      femaleEnglishVoices.find((voice) =>
        voice.lang.toLowerCase().replace('_', '-').startsWith('en-in'),
      ) ??
      femaleEnglishVoices[0] ??
      voices.find((voice) =>
        voice.lang.toLowerCase().replace('_', '-').startsWith('en-in'),
      ) ??
      voices.find((voice) =>
        voice.lang.toLowerCase().replace('_', '-').startsWith('en'),
      ) ??
      null;

    utterance.onstart = () => {
      this.welcomeStarted = true;
      window.removeEventListener('pointerdown', this.playOnInteraction);
      window.removeEventListener('keydown', this.playOnInteraction);
    };

    synthesis.speak(utterance);
  }
}
