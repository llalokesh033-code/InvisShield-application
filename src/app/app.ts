import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Header } from './header/header';

@Component({
  imports: [Footer, Header, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit, OnDestroy {
  private readonly welcomeMessage =
    'Welcome to InvisShield, Invisible Grills in Hyderabad';
  private welcomeStarted = false;

  ngOnInit(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    window.addEventListener('pointerdown', this.playOnInteraction, { once: true });
    window.addEventListener('keydown', this.playOnInteraction, { once: true });
    window.speechSynthesis.addEventListener('voiceschanged', this.handleVoicesChanged);
    window.setTimeout(() => this.speakWelcome(), 500);
    window.setTimeout(() => this.speakWelcome(), 1500);
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.playOnInteraction);
      window.removeEventListener('keydown', this.playOnInteraction);
      window.speechSynthesis.removeEventListener('voiceschanged', this.handleVoicesChanged);
    }
  }

  private readonly handleVoicesChanged = (): void => {
    if (!this.welcomeStarted) {
      this.speakWelcome();
    }
  };

  private readonly playOnInteraction = (): void => {
    window.removeEventListener('pointerdown', this.playOnInteraction);
    window.removeEventListener('keydown', this.playOnInteraction);

    if (!this.welcomeStarted) {
      this.speakWelcome();
    }
  };

  private speakWelcome(): void {
    if (
      this.welcomeStarted ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(this.welcomeMessage);
    utterance.lang = 'en-IN';
    utterance.rate = 0.95;
    utterance.pitch = 1.1;

    const voices = window.speechSynthesis.getVoices();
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

    window.speechSynthesis.speak(utterance);
  }
}
