import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NATURE_SHOWCASE } from '../../data/villa.data';

@Component({
  selector: 'app-nature-experiences',
  standalone: true,
  templateUrl: './nature-experiences.component.html',
})
export class NatureExperiencesComponent {
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);
  private readonly runwayRef = viewChild<ElementRef<HTMLElement>>('runway');

  readonly slides = NATURE_SHOWCASE;
  readonly activeIndex = signal(0);
  readonly isInteractive = signal(false);

  private manualLockUntil = 0;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      let rafId: number | null = null;

      const syncState = (): void => {
        const enabled = !media.matches && window.innerWidth >= 1024;
        if (enabled !== this.isInteractive()) {
          this.ngZone.run(() => this.isInteractive.set(enabled));
        }
        if (!enabled) {
          return;
        }
        const runway = this.runwayRef()?.nativeElement;
        if (!runway) {
          return;
        }
        const rect = runway.getBoundingClientRect();
        const stickyOffset = 74;
        const travelSpan = Math.max(rect.height - (window.innerHeight - stickyOffset), 1);
        const travel = Math.min(Math.max((stickyOffset - rect.top) / travelSpan, 0), 0.9999);
        const scaled = travel * this.slides.length;
        const idx = Math.min(this.slides.length - 1, Math.floor(scaled));
        const localProgress = Math.min(Math.max(scaled - idx, 0.08), 1);

        runway.style.setProperty('--active-slide-progress', localProgress.toFixed(4));

        if (performance.now() >= this.manualLockUntil && idx !== this.activeIndex()) {
          this.ngZone.run(() => this.activeIndex.set(idx));
        }
      };

      const onScrollOrResize = (): void => {
        if (rafId !== null) {
          return;
        }
        rafId = window.requestAnimationFrame(() => {
          rafId = null;
          syncState();
        });
      };

      const onMediaChange = (): void => {
        syncState();
      };

      this.ngZone.runOutsideAngular(() => {
        syncState();
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize, { passive: true });
        media.addEventListener('change', onMediaChange);
      });

      this.destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
        media.removeEventListener('change', onMediaChange);
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
        }
      });
    });
  }

  selectSlide(index: number): void {
    const clamped = Math.min(Math.max(index, 0), this.slides.length - 1);
    this.activeIndex.set(clamped);

    if (!isPlatformBrowser(this.platformId) || !this.isInteractive()) {
      return;
    }
    const runway = this.runwayRef()?.nativeElement;
    if (!runway) {
      return;
    }
    const stickyOffset = 74;
    const travelSpan = Math.max(runway.offsetHeight - (window.innerHeight - stickyOffset), 1);
    const runwayTop = window.scrollY + runway.getBoundingClientRect().top - stickyOffset;
    const targetY = runwayTop + ((clamped + 0.18) / this.slides.length) * travelSpan;
    this.manualLockUntil = performance.now() + 650;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }

  stepSlide(delta: -1 | 1): void {
    const next = (this.activeIndex() + delta + this.slides.length) % this.slides.length;
    this.selectSlide(next);
  }
}
