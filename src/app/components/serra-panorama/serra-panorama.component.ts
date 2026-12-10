import { Component } from '@angular/core';
import { PHOTOS } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-serra-panorama',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './serra-panorama.component.html',
})
export class SerraPanoramaComponent {
  readonly photo = PHOTOS.serraPanorama;
}
