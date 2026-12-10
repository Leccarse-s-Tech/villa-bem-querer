import { Component } from '@angular/core';
import { VILLA_INFO } from '../../data/villa.data';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  readonly info = VILLA_INFO;
}
