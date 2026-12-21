import { Component } from '@angular/core';

interface WhyInvisShieldPoint {
  title: string;
  description: string;
  icon: 'clarity' | 'visit' | 'materials' | 'value' | 'promise' | 'care';
  details?: readonly string[];
}

@Component({
  selector: 'app-why-invis-shield-cards',
  standalone: true,
  templateUrl: './why-invis-shield-cards.html',
  styleUrls: [
    './why-invis-shield-cards.css',
    './why-invis-shield-cards-motion.css',
    './why-invis-shield-cards-network.css',
    './why-invis-shield-cards-colors.css',
    './why-invis-shield-cards-brain-motion.css',
    './why-invis-shield-cards-hover.css',
  ],
})
export class WhyInvisShieldCards {
  protected readonly points: readonly WhyInvisShieldPoint[] = [
    {
      title: 'Clarity before commitment',
      description:
        'We explain the available options, materials, and installation plan before work begins.',
      icon: 'clarity',
    },
    {
      title: 'A site visit that listens',
      description:
        'We assess your openings, understand your priorities, and recommend a suitable layout.',
      icon: 'visit',
    },
    {
      title: 'Materials chosen with care',
      description:
        'We discuss cable and fitting options for your space, use, and preferred finish.',
      icon: 'materials',
    },
    {
      title: 'Compare the complete solution',
      description: 'A quote is easier to compare when the details are clear:',
      icon: 'value',
      details: ['Cable grade and thickness', 'Spacing and layout', 'Tracks, anchors, and fitting'],
    },
    {
      title: 'A promise you can check',
      description:
        'Know what is included, what to expect on installation day, and what gets checked at handover.',
      icon: 'promise',
    },
    {
      title: 'Here from first visit to final fit',
      description:
        'Our team keeps you informed through measuring, planning, installation, and final inspection.',
      icon: 'care',
    },
  ];
}
