import { Component } from '@angular/core';
import { FEATURED_REVIEW, GRID_REVIEWS, VILLA_INFO } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-reviews-wall',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './reviews-wall.component.html',
})
export class ReviewsWallComponent {
  readonly info = VILLA_INFO;
  readonly featured = FEATURED_REVIEW;
  readonly reviews = GRID_REVIEWS;
  readonly stars = [1, 2, 3, 4, 5] as const;
}
