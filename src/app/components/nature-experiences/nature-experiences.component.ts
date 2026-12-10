import { Component } from '@angular/core';
import { MOSAIC_EXPERIENCES } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-nature-experiences',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './nature-experiences.component.html',
})
export class NatureExperiencesComponent {
  readonly items = MOSAIC_EXPERIENCES;
}
