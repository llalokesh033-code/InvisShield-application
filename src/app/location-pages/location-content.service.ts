import { Injectable } from '@angular/core';

export interface LocationGalleryImage {
  src: string;
  alt: string;
}

export interface LocationPageContent {
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  images: readonly LocationGalleryImage[];
}

const galleryImages: readonly LocationGalleryImage[] = [
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Contemporary residential exterior',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    alt: 'Bright modern apartment interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern home with an open, airy layout',
  },
  {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    alt: 'Comfortable contemporary living space',
  },
  {
    src: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=80',
    alt: 'Modern architecture and residential buildings',
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    alt: 'High-rise buildings in an urban setting',
  },
];

const locationDescriptions = {
  gachibowli:
    'In Gachibowli’s high-rise homes, balconies can be a favourite place to relax and enjoy the view. InvisShield measures each opening and fits discreet stainless-steel cables to add a safety barrier without making the space feel closed in.',
  manikonda:
    'From apartment balconies to home windows, Manikonda properties have different layouts and dimensions. Our team plans each invisible-grill installation around the opening, with a neat finish designed to preserve natural light and everyday views.',
  miyapur:
    'Make better use of your Miyapur balcony with an unobtrusive safety solution. InvisShield provides made-to-measure grille systems for residential spaces, with installation planned to suit your balcony or window rather than relying on a one-size-fits-all fit.',
  nanakaramguda:
    'For homes in Nanakaramguda, invisible grills offer a subtle way to add reassurance around open balconies and windows. We take measurements on site, discuss the layout with you, and install slim cables that keep the exterior looking clean.',
  'financial-district':
    'Keep the skyline in view from your Financial District apartment. InvisShield’s stainless-steel cable systems are fitted to the specific dimensions of your balcony or window, adding a discreet safety layer while maintaining an open, modern appearance.',
  kokapet:
    'Kokapet homes often feature spacious balconies and large windows that benefit from a carefully planned safety barrier. We design each installation around your home, keeping the cable layout minimal so the outdoor view remains a part of the room.',
  kondapur:
    'Whether you live in a Kondapur apartment or an independent home, the right grille should fit the space precisely. Our team helps plan invisible-grill coverage for balconies and windows, with a low-profile finish that blends into your home.',
  madhapur:
    'Bring added peace of mind to your Madhapur home without blocking the light or view. InvisShield installs custom stainless-steel cables around balcony and window openings, coordinating the design and measurements with your available space.',
} as const;

export const HYDERABAD_LOCATIONS: readonly LocationPageContent[] = [
  {
    slug: 'gachibowli',
    name: 'Gachibowli',
    description: locationDescriptions.gachibowli,
    heroImage: galleryImages[5].src,
    images: [galleryImages[0], galleryImages[1], galleryImages[4], galleryImages[2]],
  },
  {
    slug: 'manikonda',
    name: 'Manikonda',
    description: locationDescriptions.manikonda,
    heroImage: galleryImages[0].src,
    images: [galleryImages[1], galleryImages[2], galleryImages[5], galleryImages[3]],
  },
  {
    slug: 'miyapur',
    name: 'Miyapur',
    description: locationDescriptions.miyapur,
    heroImage: galleryImages[4].src,
    images: [galleryImages[2], galleryImages[3], galleryImages[0], galleryImages[5]],
  },
  {
    slug: 'nanakaramguda',
    name: 'Nanakaramguda',
    description: locationDescriptions.nanakaramguda,
    heroImage: galleryImages[5].src,
    images: [galleryImages[3], galleryImages[4], galleryImages[1], galleryImages[0]],
  },
  {
    slug: 'financial-district',
    name: 'Financial District',
    description: locationDescriptions['financial-district'],
    heroImage: galleryImages[5].src,
    images: [galleryImages[4], galleryImages[5], galleryImages[2], galleryImages[1]],
  },
  {
    slug: 'kokapet',
    name: 'Kokapet',
    description: locationDescriptions.kokapet,
    heroImage: galleryImages[0].src,
    images: [galleryImages[5], galleryImages[0], galleryImages[3], galleryImages[2]],
  },
  {
    slug: 'kondapur',
    name: 'Kondapur',
    description: locationDescriptions.kondapur,
    heroImage: galleryImages[4].src,
    images: [galleryImages[0], galleryImages[2], galleryImages[4], galleryImages[3]],
  },
  {
    slug: 'madhapur',
    name: 'Madhapur',
    description: locationDescriptions.madhapur,
    heroImage: galleryImages[5].src,
    images: [galleryImages[2], galleryImages[1], galleryImages[3], galleryImages[5]],
  },
];

@Injectable({ providedIn: 'root' })
export class LocationContentService {
  readonly locations = HYDERABAD_LOCATIONS;

  getLocation(slug: string): LocationPageContent | undefined {
    return this.locations.find((location) => location.slug === slug);
  }
}
