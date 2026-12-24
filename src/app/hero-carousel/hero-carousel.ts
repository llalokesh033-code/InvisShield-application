import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';

interface HeroWord {
  text: string;
  highlighted?: boolean;
}

interface HeroSlide {
  image: string;
  imageAlt: string;
  imagePosition: string;
  heading: string;
  headingWords: readonly HeroWord[];
  contextBefore: string;
  contextHighlight: string;
  contextAfter: string;
}

@Component({
  selector: 'app-hero-carousel',
  templateUrl: './hero-carousel.html',
  styleUrl: './hero-carousel.css',
})
export class HeroCarousel implements AfterViewInit, OnDestroy {
  protected readonly slides: readonly HeroSlide[] = [
    {
      image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.36.05.jpeg',
      imageAlt: 'Bright balcony with invisible grilles and a green city view',
      imagePosition: 'center 54%',
      heading: 'Open views. Added safety.',
      headingWords: [
        { text: 'Open' },
        { text: 'views.' },
        { text: 'Added', highlighted: true },
        { text: 'safety.', highlighted: true },
      ],
      contextBefore: 'InvisShield ',
      contextHighlight: 'invisible grilles',
      contextAfter: ' for balconies and windows.',
    },
    {
      image: '/images/hero/balcony-city-view.png',
      imageAlt: 'High-rise balcony with invisible grilles and a city view',
      imagePosition: 'center 60%',
      heading: 'Keep the skyline in sight.',
      headingWords: [
        { text: 'Keep' },
        { text: 'the' },
        { text: 'skyline', highlighted: true },
        { text: 'in' },
        { text: 'sight.' },
      ],
      contextBefore: 'Custom stainless-steel cables. ',
      contextHighlight: 'Clear city views.',
      contextAfter: '',
    },
    {
      image: '/images/hero/balcony-night-corner.png',
      imageAlt: 'Balcony fitted with vertical safety cables overlooking city lights',
      imagePosition: 'center 55%',
      heading: 'Invisible Grills in Hyderabad, Designed for Modern Living',
      headingWords: [
        { text: 'Invisible' },
        { text: 'Grills' },
        { text: 'in' },
        { text: 'Hyderabad,' },
        { text: 'Designed' },
        { text: 'for' },
        { text: 'Modern', highlighted: true },
        { text: 'Living', highlighted: true },
      ],
      contextBefore: 'Made-to-measure ',
      contextHighlight: 'grille solutions',
      contextAfter: ' from InvisShield.',
    },
    {
      image: '/images/hero/balcony-day-view.png',
      imageAlt: 'Daytime balcony with discreet safety grilles and an open skyline view',
      imagePosition: 'center 50%',
      heading: 'Feel at ease outdoors.',
      headingWords: [
        { text: 'Feel' },
        { text: 'at', highlighted: true },
        { text: 'ease', highlighted: true },
        { text: 'outdoors.' },
      ],
      contextBefore: 'A discreet safety layer for ',
      contextHighlight: 'Hyderabad homes.',
      contextAfter: '',
    },
  ];

  protected readonly activeSlideIndex = signal(0);
  protected readonly previousSlideIndex = signal(-1);
  private slideTimer?: number;
  private transitionTimer?: number;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      return;
    }

    this.slideTimer = window.setInterval(() => this.showNextSlide(), 3500);
  }

  ngOnDestroy(): void {
    if (typeof window !== 'undefined') {
      if (this.slideTimer !== undefined) {
        window.clearInterval(this.slideTimer);
      }

      if (this.transitionTimer !== undefined) {
        window.clearTimeout(this.transitionTimer);
      }
    }
  }

  private showNextSlide(): void {
    const activeIndex = this.activeSlideIndex();
    this.previousSlideIndex.set(activeIndex);
    this.activeSlideIndex.set((activeIndex + 1) % this.slides.length);

    if (this.transitionTimer !== undefined) {
      window.clearTimeout(this.transitionTimer);
    }

    this.transitionTimer = window.setTimeout(() => {
      this.previousSlideIndex.set(-1);
      this.transitionTimer = undefined;
    }, 1000);
  }
}
