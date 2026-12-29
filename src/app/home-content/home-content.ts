import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  ViewContainerRef,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { HeroCarousel } from '../hero-carousel/hero-carousel';
import { LocationContentService } from '../location-pages/location-content.service';
import { SiteVisitDialog } from '../site-visit-dialog/site-visit-dialog';
import { SERVICE_SOLUTIONS } from './service-solutions';
import { ErrorNotificationService } from '../shared/error-notification.service';
import { INSTALLATION_VIDEOS } from '../shared/installation-videos';

interface Builder {
  name: string;
  href: string;
  logo: string;
  darkBackground?: boolean;
}

@Component({
  selector: 'app-home-content',
  imports: [HeroCarousel, RouterLink, SiteVisitDialog],
  templateUrl: './home-content.html',
  styleUrl: './home-content.css',
})
export class HomeContent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly locationContent = inject(LocationContentService);
  private readonly errorNotifications = inject(ErrorNotificationService);
  @ViewChild('builderCarousel') private builderCarousel?: ElementRef<HTMLElement>;
  @ViewChild('homeVideoGrid') private homeVideoGrid?: ElementRef<HTMLElement>;

  protected readonly locationNames = this.locationContent.locations.map(({ name }) => name);
  protected isSiteVisitDialogOpen = false;
  protected isWhySectionLoaded = false;
  @ViewChild('whySectionPlaceholder') private whySectionPlaceholder?: ElementRef<HTMLElement>;
  @ViewChild('whySectionOutlet', { read: ViewContainerRef })
  private whySectionOutlet?: ViewContainerRef;
  protected readonly builders: Builder[] = [
    {
      name: 'Prestige Group',
      href: 'https://www.prestigeconstructions.com/',
      logo: 'https://d1t2fddy6amcvs.cloudfront.net/images/logo.svg',
    },
    {
      name: 'Aparna Constructions',
      href: 'https://www.aparnaconstructions.com/',
      logo: 'https://www.google.com/s2/favicons?domain=aparnaconstructions.com&sz=256',
    },
    {
      name: 'Honer Homes',
      href: 'https://www.honerhomes.com/',
      logo: 'https://cdn.prod.website-files.com/676e7ec93e4c7060a1ec2bf3/676e7ec93e4c7060a1ec2fc4_BLUE%20256%20HONER%20HOMES.png',
    },
    {
      name: 'Lansum Properties',
      href: 'https://lansumproperties.com/',
      logo: 'https://lansumproperties.com/wp-content/uploads/2024/03/logo_new.svg',
    },
    {
      name: 'My Home Constructions',
      href: 'https://www.myhomeconstructions.com/',
      logo: 'https://www.myhomeconstructions.com/assets/myhome/logo.svg',
      darkBackground: true,
    },
    {
      name: 'Rajapushpa Properties',
      href: 'https://rajapushpa.in/',
      logo: 'https://www.google.com/s2/favicons?domain=rajapushpa.in&sz=256',
    },
    {
      name: 'Sumadhura Group',
      href: 'https://sumadhuragroup.com/',
      logo: 'https://sumadhuragroup.com/assets/logo.png',
    },
    {
      name: 'Brigade Group',
      href: 'https://www.brigadegroup.com/',
      logo: 'https://d1di04ifehjy6m.cloudfront.net/media/filer_public/7b/19/7b19c0ba-f6b0-43dc-9b2c-67a8ccf2fada/89x102_-_full_logo_1.svg',
    },
    {
      name: 'Auro Realty',
      href: 'https://aurorealty.com/',
      logo: 'https://aurorealty.com/images/black-logo.png',
    },
    {
      name: 'Mantri Developers',
      href: 'https://www.mantri.in/',
      logo: 'https://mantri.in/images/logo.png',
    },
  ];

  protected readonly serviceCategories = SERVICE_SOLUTIONS;
  protected readonly homeVideos = INSTALLATION_VIDEOS;

  protected readonly staticReviews = [
    { name: 'Hyderabad homeowner', location: 'Gachibowli', text: 'The balcony installation was neat and well planned. The team explained the options clearly and completed the work professionally.' },
    { name: 'Hyderabad homeowner', location: 'Miyapur', text: 'Very satisfied with the finish and attention to detail. The invisible grills keep the balcony open while adding a reassuring layer of safety.' },
    { name: 'Hyderabad homeowner', location: 'Kondapur', text: 'Good coordination from measurement to installation. The windows look tidy and the team kept the work area clean.' },
    { name: 'Hyderabad homeowner', location: 'Narsingi', text: 'Helpful service, prompt updates and a clean installation. The final result matches the house well and feels secure.' },
    { name: 'Hyderabad homeowner', location: 'Kokapet', text: 'The team arrived on time and gave us a clear quotation before starting. The balcony grills look strong and almost invisible.' },
    { name: 'Hyderabad homeowner', location: 'Nallagandla', text: 'Excellent workmanship and regular updates throughout the project. Our windows now feel safer without blocking the view.' },
    { name: 'Hyderabad homeowner', location: 'Tellapur', text: 'Professional from the first call to the final inspection. The installation was quick and the work area was left clean.' },
    { name: 'Hyderabad homeowner', location: 'Madhapur', text: 'We appreciated the thoughtful measurements and careful fitting. The result is neat, secure and exactly what we expected.' },
    { name: 'Hyderabad homeowner', location: 'Manikonda', text: 'A smooth and reliable experience. The team answered every question and completed the balcony work with great attention.' },
    { name: 'Hyderabad homeowner', location: 'Nanakaramguda', text: 'The invisible grills blend nicely with our apartment. Customer communication was helpful and the finish is excellent.' },
    { name: 'Hyderabad homeowner', location: 'Financial District', text: 'Very professional team and precise installation. The safety solution is discreet and the open view has been preserved.' },
    { name: 'Hyderabad homeowner', location: 'KPHB', text: 'The quotation was transparent and the work was completed as promised. Happy with the clean and sturdy installation.' },
    { name: 'Hyderabad homeowner', location: 'Banjara Hills', text: 'Great service and a high-quality finish. The team took care around the existing interiors and fixtures.' },
    { name: 'Hyderabad homeowner', location: 'Jubilee Hills', text: 'The window grills are subtle and practical. Scheduling was easy and the installation team was courteous.' },
    { name: 'Hyderabad homeowner', location: 'Hitech City', text: 'From measurement to fitting, everything was organized. The final balcony result feels secure and looks tidy.' },
    { name: 'Hyderabad homeowner', location: 'Attapur', text: 'Good workmanship and responsive support. They explained maintenance and safety details before leaving.' },
    { name: 'Hyderabad homeowner', location: 'Ameenpur', text: 'We are happy with the quality and finish. The team worked efficiently and kept disruption to a minimum.' },
    { name: 'Hyderabad homeowner', location: 'Chandanagar', text: 'Clear communication, careful installation and a neat outcome. The grills do not obstruct our balcony view.' },
    { name: 'Hyderabad homeowner', location: 'Kompally', text: 'A dependable team with excellent attention to detail. The final fitting was strong, aligned and clean.' },
    { name: 'Hyderabad homeowner', location: 'LB Nagar', text: 'The team was punctual and professional. The window solution is secure and looks much better than traditional grills.' },
    { name: 'Hyderabad homeowner', location: 'Gachibowli', text: 'The installation process was well managed and the team handled our questions patiently. Very satisfied with the result.' },
    { name: 'Hyderabad homeowner', location: 'Miyapur', text: 'Neat work, prompt service and good quality materials. We would recommend them for balcony safety solutions.' },
    { name: 'Hyderabad homeowner', location: 'Kondapur', text: 'Strong, tidy and unobtrusive. The team confirmed every detail before completing the window installation.' },
    { name: 'Hyderabad homeowner', location: 'Narsingi', text: 'The balcony looks open and secure after the fitting. Service and cleanup were both handled professionally.' },
    { name: 'Hyderabad homeowner', location: 'Kokapet', text: 'Our experience was positive from the site visit onward. The final finish was precise and visually clean.' },
    { name: 'Hyderabad homeowner', location: 'Nallagandla', text: 'Responsive team and quality workmanship. The invisible grills give us safety without making the balcony feel closed.' },
    { name: 'Hyderabad homeowner', location: 'Tellapur', text: 'Clear advice, careful measurements and on-time completion. We are pleased with the overall service.' },
    { name: 'Hyderabad homeowner', location: 'Madhapur', text: 'The team was courteous and completed the job efficiently. The installation complements our apartment well.' },
    { name: 'Hyderabad homeowner', location: 'Manikonda', text: 'Good product quality and a very tidy installation. Communication before and during the visit was excellent.' },
    { name: 'Hyderabad homeowner', location: 'Nanakaramguda', text: 'The windows feel secure and the grills remain visually discreet. A well-executed and professional job.' },
    { name: 'Hyderabad homeowner', location: 'Financial District', text: 'Quick response and a smooth site visit. The team delivered exactly as discussed and left the area spotless.' },
    { name: 'Hyderabad homeowner', location: 'Begumpet', text: 'Helpful guidance on the best layout for our balcony. The finished work is strong and neatly aligned.' },
    { name: 'Hyderabad homeowner', location: 'Suncity', text: 'A clean and hassle-free installation experience. The team was punctual and explained the product clearly.' },
    { name: 'Hyderabad homeowner', location: 'Sainikpuri', text: 'Excellent coordination and careful workmanship. We appreciate how the grills preserve the view.' },
    { name: 'Hyderabad homeowner', location: 'Secunderabad', text: 'Professional team, fair quotation and quality finish. The balcony installation was completed within the agreed schedule.' },
    { name: 'Hyderabad homeowner', location: 'Serilingampally', text: 'The team listened to our requirements and suggested a practical solution. The final fitting looks excellent.' },
    { name: 'Hyderabad homeowner', location: 'Mehdipatnam', text: 'Good service and fast follow-up. The window grills are sturdy, tidy and far less intrusive than expected.' },
    { name: 'Hyderabad homeowner', location: 'Shamshabad', text: 'We were impressed by the care taken during measurement and fitting. The result is secure and visually minimal.' },
    { name: 'Hyderabad homeowner', location: 'Uppal', text: 'The installation team was friendly and efficient. Everything was completed neatly and explained clearly.' },
    { name: 'Hyderabad homeowner', location: 'Patancheru', text: 'Reliable communication and quality work from start to finish. The balcony feels safer while still looking open.' },
    { name: 'Hyderabad homeowner', location: 'Alwal', text: 'The team provided clear options and completed the window fitting without delays. The finish is clean and professional.' },
    { name: 'Hyderabad homeowner', location: 'AS Rao Nagar', text: 'Good service from the initial measurement to final installation. The balcony now feels much safer.' },
    { name: 'Hyderabad homeowner', location: 'Bachupally', text: 'We liked the careful planning and tidy work. The grills are strong while remaining almost unnoticeable.' },
    { name: 'Hyderabad homeowner', location: 'Beeramguda', text: 'The quotation was explained clearly and the team arrived as scheduled. The final result is neat.' },
    { name: 'Hyderabad homeowner', location: 'Bowenpally', text: 'Professional handling of the full process. The window installation is aligned and visually minimal.' },
    { name: 'Hyderabad homeowner', location: 'Bolarum', text: 'Helpful staff and responsive support. The installation is secure and was completed with care.' },
    { name: 'Hyderabad homeowner', location: 'Dilsukhnagar', text: 'The team kept us informed and the work was completed efficiently. We are satisfied with the finish.' },
    { name: 'Hyderabad homeowner', location: 'ECIL', text: 'A practical solution for our balcony, fitted neatly and with minimal disruption to the household.' },
    { name: 'Hyderabad homeowner', location: 'Erragadda', text: 'Good workmanship and courteous installers. The grills blend well with our apartment design.' },
    { name: 'Hyderabad homeowner', location: 'Falaknuma', text: 'Clear communication and careful fitting. The balcony view remains open and the area feels secure.' },
    { name: 'Hyderabad homeowner', location: 'Hafeezpet', text: 'The team measured accurately and completed the work on schedule. Quality is evident in the final finish.' },
    { name: 'Hyderabad homeowner', location: 'Jeedimetla', text: 'We appreciated the prompt follow-up and transparent pricing. The window grills look excellent.' },
    { name: 'Hyderabad homeowner', location: 'Khajaguda', text: 'Very organized installation and a clean work area afterward. The result feels sturdy and discreet.' },
    { name: 'Hyderabad homeowner', location: 'Kothaguda', text: 'The installers were polite and detail-oriented. We are happy with the completed balcony safety system.' },
    { name: 'Hyderabad homeowner', location: 'Krishna Nagar', text: 'Fast response and a smooth site assessment. The final installation matches what was promised.' },
    { name: 'Hyderabad homeowner', location: 'Kushaiguda', text: 'Good coordination and strong workmanship. The window fitting is neat and unobtrusive.' },
    { name: 'Hyderabad homeowner', location: 'Lingampally', text: 'The team explained maintenance and safety details clearly. The balcony is now both open and secure.' },
    { name: 'Hyderabad homeowner', location: 'Malkajgiri', text: 'Reliable service and an excellent finish. The grills are almost invisible from a distance.' },
    { name: 'Hyderabad homeowner', location: 'Moosapet', text: 'Measurements were precise and the installation was handled professionally. No major disruption at home.' },
    { name: 'Hyderabad homeowner', location: 'Neredmet', text: 'A well-managed job with good communication. The team left the area clean after fitting.' },
    { name: 'Hyderabad homeowner', location: 'Padmarao Nagar', text: 'The final result looks clean and strong. We received useful guidance before the work began.' },
    { name: 'Hyderabad homeowner', location: 'Pragathi Nagar', text: 'The team was punctual and respectful of our schedule. Our windows now feel more secure.' },
    { name: 'Hyderabad homeowner', location: 'Quthbullapur', text: 'Quality product and careful installation. The team answered all our questions patiently.' },
    { name: 'Hyderabad homeowner', location: 'Rajendra Nagar', text: 'Good experience overall, from quotation to completion. The balcony finish is tidy and practical.' },
    { name: 'Hyderabad homeowner', location: 'Ramachandrapuram', text: 'Professional service and prompt updates. The invisible grills preserve our open view.' },
    { name: 'Hyderabad homeowner', location: 'Sanath Nagar', text: 'The installation was precise and well coordinated. We are pleased with the workmanship.' },
    { name: 'Hyderabad homeowner', location: 'Somajiguda', text: 'The team was attentive to details and completed the work as discussed. Very clean outcome.' },
    { name: 'Hyderabad homeowner', location: 'Tolichowki', text: 'Clear advice and a neat final fitting. The team worked efficiently and kept the area organized.' },
    { name: 'Hyderabad homeowner', location: 'Vanasthalipuram', text: 'Strong, subtle and professionally installed. Communication throughout was reliable.' },
    { name: 'Hyderabad homeowner', location: 'Yousufguda', text: 'The site visit was informative and the final work exceeded our expectations for a tidy finish.' },
    { name: 'Hyderabad homeowner', location: 'Zamistanpur', text: 'Good service, careful installers and a straightforward process. The balcony looks secure and uncluttered.' },
    { name: 'Hyderabad homeowner', location: 'Gajularamaram', text: 'The team handled measurements and fitting efficiently. We are happy with the quality and presentation.' },
    { name: 'Hyderabad homeowner', location: 'Hyder Nagar', text: 'Responsive support and a clean installation. The grills feel secure without dominating the view.' },
    { name: 'Hyderabad homeowner', location: 'Kismatpur', text: 'Everything was explained clearly and the work was completed promptly. The finish is excellent.' },
    { name: 'Hyderabad homeowner', location: 'Kompally', text: 'We appreciated the care taken around our existing fixtures. The final balcony result is neat.' },
    { name: 'Hyderabad homeowner', location: 'Kukatpally', text: 'Professional team and dependable scheduling. The window installation looks aligned and sturdy.' },
    { name: 'Hyderabad homeowner', location: 'Mallapur', text: 'A smooth experience with helpful communication. The grills are discreet and add everyday reassurance.' },
    { name: 'Hyderabad homeowner', location: 'Meerpet', text: 'Good quality work and a tidy cleanup afterward. The team answered our maintenance questions.' },
    { name: 'Hyderabad homeowner', location: 'Nagole', text: 'The quotation matched the delivered work and the installers were punctual. Overall a positive experience.' },
    { name: 'Hyderabad homeowner', location: 'Peerzadiguda', text: 'Neat, strong and carefully fitted. The team kept us updated during the installation.' },
    { name: 'Hyderabad homeowner', location: 'Pocharam', text: 'Clear process and professional workmanship. Our balcony feels safer while still being open.' },
    { name: 'Hyderabad homeowner', location: 'Tarnaka', text: 'The team was courteous and the work area was left tidy. We are satisfied with the window solution.' },
    { name: 'Hyderabad homeowner', location: 'Trimulgherry', text: 'A reliable and organized installation. The final fit complements the apartment and feels secure.' },
  ] as const;

  private readonly reviewNames = [
    'Ananya Reddy', 'Arjun Sharma', 'Diya Patel', 'Karthik Rao', 'Meera Nair',
    'Rahul Verma', 'Sneha Gupta', 'Vikram Singh', 'Pooja Iyer', 'Nikhil Kumar',
    'Riya Desai', 'Sanjay Reddy', 'Keerthi Rao', 'Aditya Joshi', 'Nisha Kapoor',
    'Manish Agarwal', 'Shalini Menon', 'Pranav Shah', 'Lavanya Reddy', 'Abhishek Jain',
    'Divya Sharma', 'Rohit Mehta', 'Aishwarya Nair', 'Varun Reddy', 'Tanvi Patel',
    'Harish Kumar', 'Swathi Rao', 'Kiran Babu', 'Neha Agarwal', 'Siddharth Jain',
    'Priya Reddy', 'Rakesh Varma', 'Madhavi Iyer', 'Deepak Singh', 'Bhavya Kapoor',
    'Suresh Babu', 'Lakshmi Prasad', 'Anil Kumar', 'Geeta Reddy', 'Vasanth Rao',
    'Ramya Nair', 'Ajay Sharma', 'Sindhu Patel', 'Naveen Reddy', 'Pallavi Gupta',
    'Rajesh Kumar', 'Ishita Shah', 'Ganesh Rao', 'Shruti Menon', 'Vishal Mehta',
    'Anusha Reddy', 'Mohit Jain', 'Preethi Nair', 'Ravi Teja', 'Kavya Sharma',
    'Sandeep Reddy', 'Juhi Patel', 'Tarun Kumar', 'Nandini Rao', 'Vijay Singh',
    'Revathi Iyer', 'Ashwin Babu', 'Sonia Kapoor', 'Mohan Rao', 'Harini Reddy',
    'Yash Patel', 'Krishna Kumar', 'Aparna Nair', 'Balaji Reddy', 'Namrata Shah',
    'Chaitanya Rao', 'Radhika Gupta', 'Sunil Varma', 'Pavan Kumar', 'Gayatri Reddy',
    'Hemant Jain', 'Trisha Nair', 'Satish Babu', 'Urvashi Patel', 'Nitin Sharma',
    'Vaishnavi Rao', 'Rohan Mehta', 'Neeraja Reddy',
  ];

  private readonly fourStarReviewIndexes = new Set([5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82]);

  private readonly reviewPhotos: Record<number, string> = {
    0: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=120&h=120&q=85',
    2: 'https://images.unsplash.com/photo-1619895862022-09114b41f16f?auto=format&fit=crop&w=120&h=120&q=85',
    5: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=120&h=120&q=85',
    8: 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&w=120&h=120&q=85',
    11: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?auto=format&fit=crop&w=120&h=120&q=85',
    14: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=120&h=120&q=85',
    18: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=120&h=120&q=85',
    23: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=85',
    29: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&h=120&q=85',
    35: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=120&h=120&q=85',
    42: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=120&h=120&q=85',
    50: 'https://images.unsplash.com/photo-1531386450457-7d6a5ee7d8c4?auto=format&fit=crop&w=120&h=120&q=85',
  };

  protected reviewName(index: number): string {
    return this.reviewNames[index] ?? `InvisShield customer ${index + 1}`;
  }

  protected reviewPhoto(index: number): string | undefined {
    return this.reviewPhotos[index];
  }

  protected reviewInitial(index: number): string {
    return this.reviewName(index).charAt(0).toUpperCase();
  }

  protected reviewDate(index: number): string {
    const firstReviewDate = Date.UTC(2022, 0, 1);
    const latestReviewDate = Date.UTC(2026, 11, 24);
    const reviewCount = this.staticReviews.length;
    const date = new Date(
      firstReviewDate +
        ((latestReviewDate - firstReviewDate) * index) / Math.max(reviewCount - 1, 1),
    );
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date);
  }

  protected reviewRating(index: number): number {
    return this.fourStarReviewIndexes.has(index) ? 4 : 5;
  }

  protected reviewAriaLabel(index: number): string {
    return `${this.reviewRating(index)} out of 5 stars`;
  }

  protected readonly builderCopies = [false, true];

  private animationFrameId?: number;
  private lastFrameTime?: number;
  private whySectionObserver?: IntersectionObserver;
  private builderCarouselObserver?: IntersectionObserver;
  private videoPlaybackObserver?: IntersectionObserver;
  private whySectionLoad?: Promise<void>;
  private categoryImageTimer?: number;
  private readonly categoryImageIndexes = signal<Record<string, number>>({});
  private readonly videoMutedStates = signal<Record<string, boolean>>({});
  private readonly videoPlayingStates = signal<Record<string, boolean>>({});
  private readonly userSelectedAudioSource = signal<string | undefined>(undefined);
  private isDestroyed = false;
  private readonly handleVideoFullscreenChange = (): void => {
    this.isVideoFullscreen.set(document.fullscreenElement !== null);
  };
  protected readonly isVideoFullscreen = signal(false);

  ngAfterViewInit(): void {
    this.observeWhySection();
    this.observeHomeVideos();
    if (typeof document !== 'undefined') {
      document.addEventListener('fullscreenchange', this.handleVideoFullscreenChange);
    }
    if (typeof window !== 'undefined') {
      this.categoryImageTimer = window.setInterval(() => {
        const nextIndexes = { ...this.categoryImageIndexes() };
        for (const category of this.serviceCategories) {
          const nextIndex = (nextIndexes[category.slug] ?? 0) + 1;
          nextIndexes[category.slug] = nextIndex % category.galleryImages.length;
        }
        this.categoryImageIndexes.set(nextIndexes);
      }, 3200);
    }

    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const carousel = this.builderCarousel?.nativeElement;
    if (!carousel || typeof IntersectionObserver === 'undefined') {
      this.animationFrameId = window.requestAnimationFrame(this.scrollBuilders);
      return;
    }

    this.builderCarouselObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && this.animationFrameId === undefined) {
        this.lastFrameTime = undefined;
        this.animationFrameId = window.requestAnimationFrame(this.scrollBuilders);
      } else if (!entry.isIntersecting && this.animationFrameId !== undefined) {
        window.cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = undefined;
        this.lastFrameTime = undefined;
      }
    });
    this.builderCarouselObserver.observe(carousel);
  }

  ngOnDestroy(): void {
    this.isDestroyed = true;
    this.whySectionObserver?.disconnect();
    this.builderCarouselObserver?.disconnect();
    this.videoPlaybackObserver?.disconnect();
    if (typeof document !== 'undefined') {
      document.removeEventListener('fullscreenchange', this.handleVideoFullscreenChange);
    }

    if (this.animationFrameId !== undefined && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.animationFrameId);
    }
    if (this.categoryImageTimer !== undefined && typeof window !== 'undefined') {
      window.clearInterval(this.categoryImageTimer);
    }
  }

  protected categoryImageIndex(category: (typeof SERVICE_SOLUTIONS)[number]): number {
    return this.categoryImageIndexes()[category.slug] ?? 0;
  }

  protected activeCategoryImage(category: (typeof SERVICE_SOLUTIONS)[number]): string {
    return category.galleryImages[this.categoryImageIndex(category)];
  }

  protected cancelSiteVisit(): void {
    this.isSiteVisitDialogOpen = false;
    void this.router.navigateByUrl('/');
  }

  protected toggleVideo(event: Event): void {
    const button = event.currentTarget as HTMLButtonElement;
    const video = button.closest('.home-video-card')?.querySelector('video');
    if (!(video instanceof HTMLVideoElement)) return;

    if (video.paused) {
      void video.play().then(() => {
        const source = video.getAttribute('src');
        if (source) {
          this.videoPlayingStates.update((states) => ({ ...states, [source]: true }));
        }
      }).catch(() => {
        const source = video.getAttribute('src');
        if (source) {
          this.videoPlayingStates.update((states) => ({ ...states, [source]: false }));
        }
        this.errorNotifications.show('This video could not be played. Please try again.');
      });
    } else {
      video.pause();
      const source = video.getAttribute('src');
      if (source) {
        this.videoPlayingStates.update((states) => ({ ...states, [source]: false }));
      }
    }
  }

  protected isVideoPlaying(source: string): boolean {
    return this.videoPlayingStates()[source] ?? false;
  }

  protected handleVideoError(event: Event): void {
    const video = event.currentTarget as HTMLVideoElement;
    if (video.error) {
      this.errorNotifications.show('A video could not be loaded. Please refresh the page.');
    }
  }

  protected toggleVideoMute(event: Event): void {
    const button = event.currentTarget as HTMLButtonElement;
    const video = button.closest('.home-video-card')?.querySelector('video');
    if (!(video instanceof HTMLVideoElement)) return;

    const shouldUnmute = video.muted;
    const grid = button.closest('.home-video-grid');
    const mutedStates: Record<string, boolean> = {};

    grid?.querySelectorAll('video').forEach((otherVideo) => {
      const source = otherVideo.getAttribute('src');
      if (!source) return;

      otherVideo.muted = otherVideo === video ? !shouldUnmute : true;
      mutedStates[source] = otherVideo.muted;
    });

    if (!grid) {
      video.muted = !shouldUnmute;
      const source = video.getAttribute('src');
      if (source) mutedStates[source] = video.muted;
    }

    this.videoMutedStates.update((states) => ({ ...states, ...mutedStates }));
    const source = video.getAttribute('src');
    if (shouldUnmute && source) {
      this.userSelectedAudioSource.set(source);
    } else if (this.userSelectedAudioSource() === source) {
      this.userSelectedAudioSource.set(undefined);
    }
  }

  protected isVideoMuted(source: string): boolean {
    return this.videoMutedStates()[source] ?? true;
  }

  protected toggleVideoFullscreen(event: Event): void {
    const button = event.currentTarget as HTMLButtonElement;
    const card = button.closest('.home-video-card');
    if (!(card instanceof HTMLElement)) return;

    if (document.fullscreenElement === card) {
      void document.exitFullscreen().catch(() => {
        this.errorNotifications.show('Fullscreen could not be exited.');
      });
    } else if (document.fullscreenElement) {
      void document.exitFullscreen()
        .then(() => card.requestFullscreen())
        .catch(() => this.errorNotifications.show('Fullscreen is not available in this browser.'));
    } else {
      void card.requestFullscreen().catch(() => {
        this.errorNotifications.show('Fullscreen is not available in this browser.');
      });
    }
  }

  private observeHomeVideos(): void {
    const grid = this.homeVideoGrid?.nativeElement;
    if (!grid || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.videoPlaybackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target.querySelector('video');
          if (!(video instanceof HTMLVideoElement)) continue;

          const source = video.getAttribute('src');
          if (!source) continue;

          if (entry.isIntersecting) {
            if (this.userSelectedAudioSource() !== source) {
              video.muted = true;
              this.videoMutedStates.update((states) => ({ ...states, [source]: true }));
            }
            void video.play().then(() => {
              this.videoPlayingStates.update((states) => ({ ...states, [source]: true }));
            }).catch(() => {
              this.videoPlayingStates.update((states) => ({ ...states, [source]: false }));
            });
          } else {
            video.pause();
            video.muted = true;
            this.videoMutedStates.update((states) => ({ ...states, [source]: true }));
            this.videoPlayingStates.update((states) => ({ ...states, [source]: false }));
            if (this.userSelectedAudioSource() === source) {
              this.userSelectedAudioSource.set(undefined);
            }
          }
        }
      },
      { threshold: 0.35 },
    );

    grid.querySelectorAll('.home-video-card').forEach((card) => {
      this.videoPlaybackObserver?.observe(card);
    });
  }

  private observeWhySection(): void {
    const placeholder = this.whySectionPlaceholder?.nativeElement;

    if (!placeholder || typeof window === 'undefined') {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      void this.loadWhySection().catch(() => {
        this.errorNotifications.show('Additional home content could not be loaded.');
      });
      return;
    }

    this.whySectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some(({ isIntersecting }) => isIntersecting)) {
          this.whySectionObserver?.disconnect();
          this.whySectionObserver = undefined;
          void this.loadWhySection().catch(() => {
            this.errorNotifications.show('Additional home content could not be loaded.');
          });
        }
      },
      { rootMargin: '550px 0px' },
    );
    this.whySectionObserver.observe(placeholder);
  }

  private loadWhySection(): Promise<void> {
    this.whySectionLoad ??= import('./why-invis-shield/why-invis-shield').then(
      ({ WhyInvisShield }) => {
        if (this.isDestroyed) {
          return;
        }

        if (!this.whySectionOutlet) {
          throw new Error('Why section outlet is unavailable.');
        }

        const section = this.whySectionOutlet.createComponent(WhyInvisShield);
        this.isWhySectionLoaded = true;
      },
    );

    return this.whySectionLoad;
  }

  private readonly scrollBuilders = (time: number): void => {
    const carousel = this.builderCarousel?.nativeElement;

    if (carousel && this.lastFrameTime !== undefined) {
      const elapsed = Math.min(time - this.lastFrameTime, 50);

      if (!document.hidden && !carousel.matches(':hover, :focus-within, :active')) {
        const cycleWidth = carousel.scrollWidth / this.builderCopies.length;

        if (cycleWidth > 0) {
          const nextScrollLeft = carousel.scrollLeft + elapsed * 0.15;
          carousel.scrollLeft = nextScrollLeft >= cycleWidth
            ? nextScrollLeft % cycleWidth
            : nextScrollLeft;
        }
      }
    }

    this.lastFrameTime = time;
    this.animationFrameId = window.requestAnimationFrame(this.scrollBuilders);
  };
}
