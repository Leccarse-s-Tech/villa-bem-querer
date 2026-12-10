import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, PLATFORM_ID, inject, viewChild } from '@angular/core';
import { FEATURED_REVIEW, GRID_REVIEWS, VILLA_INFO } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-reviews-wall',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './reviews-wall.component.html',
})
export class ReviewsWallComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('reviewsScroller');

  readonly info = VILLA_INFO;
  readonly featured = FEATURED_REVIEW;
  readonly reviews = GRID_REVIEWS;
  readonly stars = [1, 2, 3, 4, 5] as const;

  scrollReviews(direction: -1 | 1): void {
    const el = this.scroller()?.nativeElement;
    if (!el || !isPlatformBrowser(this.platformId)) {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: direction * 360,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }
}
