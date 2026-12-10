import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VILLA_INFO } from '../../data/villa.data';
import { ScrollSectionDirective } from '../../directives/scroll-driven.directive';

@Component({
  selector: 'app-visit-section',
  standalone: true,
  imports: [ScrollSectionDirective],
  templateUrl: './visit-section.component.html',
})
export class VisitSectionComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly info = VILLA_INFO;
  readonly safeMapUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    VILLA_INFO.mapsEmbedUrl,
  );
}
