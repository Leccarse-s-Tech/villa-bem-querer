import { Component } from '@angular/core';
import { NATURE_EXPERIENCES, PHOTOS } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-nature-experiences',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './nature-experiences.component.html',
})
export class NatureExperiencesComponent {
  readonly verandaPhoto = PHOTOS.verandaGarden;
  readonly lakePhoto = PHOTOS.forestLake;
  readonly flowersPhoto = PHOTOS.whiteFlowersWall;
  readonly orchardPhoto = PHOTOS.orchardForest;
  readonly experiences = NATURE_EXPERIENCES;
}
