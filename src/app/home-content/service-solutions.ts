import type { OurWorkCategoryId } from '../our-works/our-works-images';

export interface ServiceSolution {
  readonly id: OurWorkCategoryId;
  readonly slug: string;
  readonly name: string;
  readonly cardTitle: string;
  readonly cardDescription: string;
  readonly seoSentence: string;
  readonly image: string;
  readonly galleryImages: readonly string[];
  readonly alt: string;
  readonly summary: string;
  readonly description: string;
  readonly icon: 'balcony' | 'window' | 'staircase' | 'safety-net' | 'cricket-net' | 'hanger';
  readonly benefits: readonly string[];
  readonly specifications: readonly { readonly name: string; readonly detail: string }[];
}

const grillSpecifications = [
  {
    name: 'Stainless-steel cables',
    detail: '316-grade options in 2 mm and 2.5 mm thicknesses.',
  },
  {
    name: 'Mounting system',
    detail: 'Coated aluminium tracks with stainless-steel anchors and fasteners.',
  },
  {
    name: 'System capacity',
    detail: 'Designed force capacity up to 400 kg under specified test conditions.',
  },
] as const;

export const SERVICE_SOLUTIONS: readonly ServiceSolution[] = [
  {
    id: 'balcony-grills',
    slug: 'balcony-grills',
    name: 'Balcony Invisible Grills',
    cardTitle: 'Balcony Grills',
    cardDescription: 'Child Safety Invisible Grills in Hyderabad',
    seoSentence: 'Choose Balcony Invisible Grills for a discreet, made-to-measure safety solution that keeps your balcony views open.',
    image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.36.05.jpeg',
    galleryImages: [
      '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.36.05.jpeg',
      '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.42.jpeg',
      '/images/ourWork/Manikonda/WhatsApp%20Image%202026-12-20%20at%2018.35.50.jpeg',
      '/images/ourWork/Narsingi/WhatsApp%20Image%202026-12-20%20at%2018.35.33.jpeg',
    ],
    alt: 'Invisible grill cables fitted to a high-rise balcony',
    summary: 'A discreet cable barrier designed around your balcony and the view beyond it.',
    description:
      'Balcony invisible grills use slim stainless-steel cables fitted to a measured layout. We assess the opening, fixing surfaces, and your preferred finish before preparing a quotation for your home.',
    icon: 'balcony',
    benefits: [
      'Keep the balcony visually open while adding a protective boundary.',
      'Plan cable spacing and fixing details around the opening.',
      'Choose a layout that works with the balcony structure and finish.',
    ],
    specifications: grillSpecifications,
  },
  {
    id: 'window-grills',
    slug: 'window-grills',
    name: 'Window Invisible Grills',
    cardTitle: 'Window Grills',
    cardDescription: 'Modern Window Invisible Grills',
    seoSentence: 'Our Invisible Window Grills provide a slim, modern safety barrier while preserving natural light and clear window views.',
    image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.40.jpeg',
    galleryImages: [
      '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.40.jpeg',
      '/images/ourWork/Narsingi/WhatsApp%20Image%202026-12-20%20at%2018.35.21.jpeg',
      '/images/ourWork/Tellapur/WhatsApp%20Image%202026-12-20%20at%2018.34.45.jpeg',
      '/images/ourWork/Kondapur/WhatsApp%20Image%202026-12-20%20at%2018.35.39.jpeg',
    ],
    alt: 'Window opening protected with fine invisible grill cables',
    summary: 'A measured window-grill layout that keeps light and sightlines in focus.',
    description:
      'Window invisible grills are planned to suit each frame and opening. Our team checks the fixing surface, measurements, and cable arrangement before recommending a suitable system.',
    icon: 'window',
    benefits: [
      'A slim cable appearance that keeps window views less obstructed.',
      'Layout tailored to the dimensions and fixing points of each window.',
      'Compatible tracks and fasteners selected for the installation surface.',
    ],
    specifications: grillSpecifications,
  },
  {
    id: 'staircase-grills',
    slug: 'staircase-grills',
    name: 'Staircase Invisible Grills',
    cardTitle: 'Staircase Grills',
    cardDescription: 'Safe & Stylish Staircase Invisible Grills',
    seoSentence: 'Staircase Safety Grills offer a strong, streamlined barrier planned around your staircase layout and fixing surfaces.',
    image: '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.41.jpeg',
    galleryImages: [
      '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.35.41.jpeg',
      '/images/ourWork/Tellapur/WhatsApp%20Image%202026-12-20%20at%2018.36.19.jpeg',
      '/images/ourWork/Narsingi/WhatsApp%20Image%202026-12-20%20at%2018.34.51.jpeg',
      '/images/ourWork/Miyapur/WhatsApp%20Image%202026-12-20%20at%2018.35.49.jpeg',
    ],
    alt: 'Staircase fitted with a fine vertical invisible grill system',
    summary: 'A cable system planned for staircase edges, landings, and open gaps.',
    description:
      'Staircase installations need careful attention to changing angles, landings, and fixing surfaces. We measure the area and plan the cable layout and mounting details to suit the staircase.',
    icon: 'staircase',
    benefits: [
      'Plan around staircase angles, landings, and open edges.',
      'Maintain a lighter visual feel than a bulky barrier.',
      'Specify cable spacing and fixing details for the measured area.',
    ],
    specifications: grillSpecifications,
  },
  {
    id: 'balcony-safety-nets',
    slug: 'balcony-safety-nets',
    name: 'Balcony Safety Nets',
    cardTitle: 'Balcony Safety Nets',
    cardDescription: 'High Rise Apartments',
    seoSentence: 'We provide Balcony Safety Nets Hyderabad homeowners can use for a measured net barrier suited to the balcony opening.',
    image: '/images/solutions/balcony-safety-net.png',
    galleryImages: [
      '/images/solutions/balcony-safety-net.png',
    ],
    alt: 'Balcony covered with safety netting overlooking the city',
    summary: 'A net barrier planned to suit the opening, intended use, and fixing points.',
    description:
      'Balcony safety nets can be considered for openings where a net-style barrier is preferred. The area, mesh, edge support, and fixing method should be confirmed for the property and intended use before installation.',
    icon: 'safety-net',
    benefits: [
      'A flexible barrier option for suitable balcony openings.',
      'Plan net coverage around the opening and available fixing points.',
      'Confirm the mesh and fixing approach before work begins.',
    ],
    specifications: [
      {
        name: 'Net material and mesh',
        detail: 'Material, mesh size, and edge finish to be confirmed in the quotation.',
      },
      {
        name: 'Fixing method',
        detail: 'Selected after checking the opening, substrate, and installation access.',
      },
      {
        name: 'Use and coverage',
        detail: 'Coverage is planned for the measured opening and agreed use.',
      },
    ],
  },
  {
    id: 'cricket-nets',
    slug: 'cricket-nets',
    name: 'Cricket Nets',
    cardTitle: 'Cricket Nets',
    cardDescription: 'Professional Cricket Practice Nets',
    seoSentence: 'Our Cricket Net Installation Hyderabad service plans the practice area, enclosure, support, and fixing details around your available space.',
    image: '/images/solutions/cricket-net.png',
    galleryImages: [
      '/images/solutions/cricket-net.png',
    ],
    alt: 'Cricket practice net installation',
    summary: 'A practice enclosure planned around your available space and playing needs.',
    description:
      'Cricket net installations are planned around the practice area, access, and surrounding structures. We can assess the space and discuss the netting and support arrangement before preparing a quotation.',
    icon: 'cricket-net',
    benefits: [
      'Define a practice area to suit the available space.',
      'Plan enclosure dimensions and access points before installation.',
      'Discuss netting, support, and fixing requirements for the site.',
    ],
    specifications: [
      {
        name: 'Netting',
        detail: 'Material and mesh details are confirmed for the agreed practice use.',
      },
      {
        name: 'Support and fixing',
        detail: 'Frame or fixing approach is selected after assessing the site.',
      },
      {
        name: 'Enclosure dimensions',
        detail: 'Final measurements and clearances are recorded in the quotation.',
      },
    ],
  },
  {
    id: 'cloth-hangers',
    slug: 'cloth-hangers',
    name: 'Cloth Hangers',
    cardTitle: 'Cloth Hangers',
    cardDescription: 'Smart & Durable Cloth Hangers',
    seoSentence: 'Choose Ceiling Cloth Hangers Hyderabad residents can use to create a practical, durable drying area in balconies and utility spaces.',
    image: '/images/ourWork/Tellapur/WhatsApp%20Image%202026-12-20%20at%2018.35.07.jpeg',
    galleryImages: [
      '/images/ourWork/Tellapur/WhatsApp%20Image%202026-12-20%20at%2018.35.07.jpeg',
    ],
    alt: 'Cloth hanger installation mounted in a residential balcony',
    summary: 'A practical ceiling or wall-mounted drying solution measured for your space.',
    description:
      'Ceiling-mounted and wall-mounted cloth hangers can make better use of balcony and utility areas. We check the available mounting surface, clearances, and preferred configuration before recommending an option.',
    icon: 'hanger',
    benefits: [
      'Use overhead or wall space for everyday clothes drying.',
      'Choose a layout that suits the room and mounting surface.',
      'Confirm clearances and fixing requirements before installation.',
    ],
    specifications: [
      {
        name: 'Mounting style',
        detail: 'Ceiling-mounted or wall-mounted options, subject to the site assessment.',
      },
      {
        name: 'Dimensions and clearances',
        detail: 'Measured to suit the available space and movement around it.',
      },
      {
        name: 'Components and fixings',
        detail: 'Model-specific materials and compatible fixings confirmed in the quotation.',
      },
    ],
  },
];
