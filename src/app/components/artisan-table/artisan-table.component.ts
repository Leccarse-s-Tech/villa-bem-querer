import { Component } from '@angular/core';
import { PHOTOS, TABLE_MOMENTS } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-artisan-table',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './artisan-table.component.html',
})
export class ArtisanTableComponent {
  readonly tablePhoto = PHOTOS.crochetTable;
  readonly moments = TABLE_MOMENTS;
}
