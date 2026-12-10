import { Component, signal } from '@angular/core';
import { BOTANICAL_SUITES, PHOTOS, VILLA_INFO } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-villa-suites',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './villa-suites.component.html',
})
export class VillaSuitesComponent {
  readonly info = VILLA_INFO;
  readonly poolPhoto = PHOTOS.poolChalet;
  readonly botanicalPhoto = PHOTOS.heliconia;
  readonly suites = BOTANICAL_SUITES;
  readonly activeIndex = signal(0);

  selectSuite(index: number): void {
    this.activeIndex.set(index);
  }
}
