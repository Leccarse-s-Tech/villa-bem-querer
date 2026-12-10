import { Component } from '@angular/core';
import { ArtisanTableComponent } from './components/artisan-table/artisan-table.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { MarqueeStripComponent } from './components/marquee-strip/marquee-strip.component';
import { NatureExperiencesComponent } from './components/nature-experiences/nature-experiences.component';
import { ReviewsWallComponent } from './components/reviews-wall/reviews-wall.component';
import { SerraPanoramaComponent } from './components/serra-panorama/serra-panorama.component';
import { VillaSuitesComponent } from './components/villa-suites/villa-suites.component';
import { VisitSectionComponent } from './components/visit-section/visit-section.component';
import { ScrollRootDirective } from './directives/scroll-driven.directive';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ScrollRootDirective,
    HeaderComponent,
    HeroComponent,
    MarqueeStripComponent,
    VillaSuitesComponent,
    ArtisanTableComponent,
    NatureExperiencesComponent,
    SerraPanoramaComponent,
    ReviewsWallComponent,
    VisitSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
})
export class App {}
