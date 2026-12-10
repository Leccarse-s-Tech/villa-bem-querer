import { Component } from '@angular/core';
import { MARQUEE_THEMES } from '../../data/villa.data';

@Component({
  selector: 'app-marquee-strip',
  standalone: true,
  templateUrl: './marquee-strip.component.html',
})
export class MarqueeStripComponent {
  readonly themes = MARQUEE_THEMES;
}
