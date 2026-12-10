import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';
import { VILLA_INFO } from '../../data/villa.data';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  readonly info = VILLA_INFO;
  readonly scrolled = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      const sync = (): void => {
        const next = window.scrollY > 40;
        if (next !== this.scrolled()) {
          this.ngZone.run(() => this.scrolled.set(next));
        }
      };
      this.ngZone.runOutsideAngular(() => {
        sync();
        window.addEventListener('scroll', sync, { passive: true });
      });
      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', sync);
      });
    });
  }
}
