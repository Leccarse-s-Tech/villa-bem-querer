import { isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, PLATFORM_ID, inject, viewChild } from '@angular/core';
import { ALBUM_SLIDES, NATURE_PILLARS } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-nature-experiences',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './nature-experiences.component.html',
})
export class NatureExperiencesComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('albumScroller');

  readonly pillars = NATURE_PILLARS;
  readonly slides = ALBUM_SLIDES;

  scrollAlbum(direction: -1 | 1): void {
    const el = this.scroller()?.nativeElement;
    if (!el || !isPlatformBrowser(this.platformId)) {
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: direction * 340,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }
}
