import { Component } from '@angular/core';

interface AboutValue {
  label: string;
  title: string;
  summary: string;
  detail: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html',
})
export class About {
  protected readonly values: readonly AboutValue[] = [
    {
      label: 'SAFETY',
      title: 'Safety that respects your view',
      summary: 'Add a discreet safety layer without making your home feel closed in.',
      detail:
        'Our cable-based grill solutions are planned for balconies, windows, and staircases, helping preserve light, airflow, and the open feel of your space.',
    },
    {
      label: 'CUSTOM FIT',
      title: 'Designed around your home',
      summary: 'Every opening has its own dimensions and requirements.',
      detail:
        'We measure the installation area and plan cable spacing and fixing details to suit your property rather than relying on a one-size-fits-all layout.',
    },
    {
      label: 'MATERIALS',
      title: 'Thoughtful material choices',
      summary: 'Strong cables and compatible fittings for everyday use.',
      detail:
        'We select suitable stainless-steel cables, mounting tracks, and accessories for the opening and installation conditions.',
    },
    {
      label: 'INSTALLATION',
      title: 'Careful from start to finish',
      summary: 'A clear process, from the first measurement to final checks.',
      detail:
        'Our installation process includes site assessment, layout planning, fitting, and a final review of alignment, tension, and finish.',
    },
    {
      label: 'OUR PROMISE',
      title: 'Made for everyday living',
      summary: 'Safety should feel natural, not restrictive.',
      detail:
        'Our mission is to make homes safer without compromising their design. Each installation is planned for its space and made to support everyday living.',
    },
  ];

  protected readonly flippedCards = new Set<number>();

  protected toggleCard(index: number): void {
    if (this.flippedCards.has(index)) {
      this.flippedCards.delete(index);
    } else {
      this.flippedCards.add(index);
    }
  }
}
