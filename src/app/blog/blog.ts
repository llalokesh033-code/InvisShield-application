import {
  ChangeDetectorRef,
  Component,
  NgZone,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ErrorNotificationService } from '../shared/error-notification.service';

interface BloggerPost {
  title: string;
  summary: string;
  url: string;
  published: string;
  image?: string;
  author: string;
  external: boolean;
}

interface FeedEntry {
  title?: { $t?: string };
  summary?: { $t?: string };
  content?: { $t?: string };
  link?: readonly { rel?: string; href?: string }[];
  published?: { $t?: string };
  author?: readonly { name?: { $t?: string } }[];
  media$thumbnail?: { url?: string };
}

@Component({
  selector: 'app-blog',
  standalone: true,
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private readonly errorNotifications = inject(ErrorNotificationService);
  protected readonly bloggerUrl = 'https://invisshieldinvisblegrills.blogspot.com';
  protected isLoading = false;
  protected isLiveFeed = false;
  protected posts: readonly BloggerPost[] = [];

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      void this.loadBloggerPosts();
    }
  }

  protected async loadBloggerPosts(): Promise<void> {
    this.ngZone.run(() => {
      this.isLoading = true;
    });

    const callbackName = `__invisShieldBloggerCallback_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const browserWindow = window as unknown as Record<string, unknown>;
    const script = document.createElement('script');
    let settled = false;

    const finish = (hasError = false) => {
      if (settled) {
        return;
      }

      settled = true;
      delete browserWindow[callbackName];
      script.remove();
      this.ngZone.run(() => {
        this.isLoading = false;
        this.changeDetectorRef.detectChanges();
      });
      if (hasError) {
        this.errorNotifications.show('The Blogger feed could not be loaded. Please try again later.');
      }
    };

    browserWindow[callbackName] = (data: { feed?: { entry?: readonly FeedEntry[] } }) => {
      if (settled) {
        return;
      }

      settled = true;
      const entries = (data?.feed?.entry ?? []) as readonly FeedEntry[];
      const livePosts = entries.map((entry) => this.toPost(entry)).filter(Boolean) as BloggerPost[];

      this.ngZone.run(() => {
        if (livePosts.length) {
          this.posts = livePosts;
          this.isLiveFeed = true;
        }
        this.isLoading = false;
        this.changeDetectorRef.detectChanges();
      });
      delete browserWindow[callbackName];
      script.remove();
    };

    script.onerror = () => finish(true);
    window.setTimeout(() => finish(true), 6000);
    script.src =
      `${this.bloggerUrl}/feeds/posts/default?alt=json-in-script&max-results=100&callback=${callbackName}`;
    document.head.append(script);
  }

  protected formatDate(value: string): string {
    if (!value) {
      return 'InvisShield editorial';
    }

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? 'InvisShield editorial'
      : new Intl.DateTimeFormat('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }).format(date);
  }

  private toPost(entry: FeedEntry): BloggerPost | null {
    const url =
      entry.link?.find(({ rel }) => rel === 'alternate')?.href ??
      entry.link?.find(({ rel }) => rel === 'self')?.href ??
      this.bloggerUrl;
    const html = entry.content?.$t ?? entry.summary?.$t ?? '';
    const summary = this.stripHtml(html).slice(0, 190);

    if (!entry.title?.$t) {
      return null;
    }

    return {
      title: entry.title.$t,
      summary: summary || 'Read the latest InvisShield guidance from our Blogger publication.',
      url,
      published: entry.published?.$t ?? '',
      image:
        entry.media$thumbnail?.url ??
        this.extractImage(html) ??
        '/images/ourWork/Financial%20District/WhatsApp%20Image%202026-12-20%20at%2018.36.05.jpeg',
      author: entry.author?.[0]?.name?.$t ?? 'InvisShield',
      external: true,
    };
  }

  private stripHtml(html: string): string {
    const documentText = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/\s+/g, ' ')
      .trim();
    return documentText;
  }

  private extractImage(html: string): string | undefined {
    const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
    return match?.[1];
  }
}
