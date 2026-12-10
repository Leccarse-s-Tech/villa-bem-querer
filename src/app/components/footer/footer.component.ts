import { Component } from '@angular/core';
import { VILLA_INFO } from '../../data/villa.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  readonly info = VILLA_INFO;
}
