import { Component } from '@angular/core';
import { PHOTOS, VILLA_INFO } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './hero.component.html',
})
export class HeroComponent {
  readonly info = VILLA_INFO;
  readonly photo = PHOTOS.heroFacade;
}
