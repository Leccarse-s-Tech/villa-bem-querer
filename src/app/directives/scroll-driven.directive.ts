import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ScrollDrivenEngine {
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly sections = new Set<HTMLElement>();

  private active = false;
  private rafScheduled = false;
  private rafId: number | null = null;
  private motionQuery: MediaQueryList | null = null;
  private listenerAttached = false;

  private readonly onScrollOrResize = (): void => {
    if (this.rafScheduled) {
      return;
    }
    this.rafScheduled = true;
    this.rafId = window.requestAnimationFrame(() => {
      this.rafScheduled = false;
      this.rafId = null;
      this.updateAll();
    });
  };

  private readonly onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      this.detachListeners();
      this.resetVariables();
    } else {
      this.attachListeners();
      this.updateAll();
    }
  };

  init(): void {
    if (!isPlatformBrowser(this.platformId) || this.active) {
      return;
    }
    this.active = true;
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.ngZone.runOutsideAngular(() => {
      this.motionQuery?.addEventListener('change', this.onMotionPreferenceChange);
      if (!this.motionQuery?.matches) {
        this.attachListeners();
        this.updateAll();
      }
    });
  }

  registerSection(element: HTMLElement): () => void {
    if (!isPlatformBrowser(this.platformId)) {
      return () => undefined;
    }
    this.init();
    this.sections.add(element);
    if (!this.motionQuery?.matches) {
      this.ngZone.runOutsideAngular(() => {
        this.updateSection(element, window.innerHeight || 1);
      });
    }
    return () => {
      this.sections.delete(element);
    };
  }

  private attachListeners(): void {
    if (this.listenerAttached) {
      return;
    }
    this.listenerAttached = true;
    window.addEventListener('scroll', this.onScrollOrResize, { passive: true });
    window.addEventListener('resize', this.onScrollOrResize, { passive: true });
  }

  private detachListeners(): void {
    if (!this.listenerAttached) {
      return;
    }
    this.listenerAttached = false;
    window.removeEventListener('scroll', this.onScrollOrResize);
    window.removeEventListener('resize', this.onScrollOrResize);
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.rafScheduled = false;
  }

  private resetVariables(): void {
    const root = this.document.documentElement;
    root.style.setProperty('--scroll-progress', '0');
    this.sections.forEach((section) => {
      section.style.setProperty('--section-progress', '0.5');
    });
  }

  private updateAll(): void {
    const root = this.document.documentElement;
    const viewportHeight = window.innerHeight || 1;
    const maxScroll = Math.max(root.scrollHeight - viewportHeight, 1);
    const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    root.style.setProperty('--scroll-progress', progress.toFixed(4));
    this.sections.forEach((section) => {
      this.updateSection(section, viewportHeight);
    });
  }

  private updateSection(section: HTMLElement, viewportHeight: number): void {
    const rect = section.getBoundingClientRect();
    const span = viewportHeight + rect.height;
    const raw = span > 0 ? (viewportHeight - rect.top) / span : 0.5;
    const clamped = Math.min(Math.max(raw, 0), 1);
    section.style.setProperty('--section-progress', clamped.toFixed(4));
  }
}

@Directive({
  selector: '[appScrollRoot]',
  standalone: true,
})
export class ScrollRootDirective {
  private readonly engine = inject(ScrollDrivenEngine);

  constructor() {
    afterNextRender(() => {
      this.engine.init();
    });
  }
}

@Directive({
  selector: '[appScrollSection]',
  standalone: true,
})
export class ScrollSectionDirective {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly engine = inject(ScrollDrivenEngine);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const cleanup = this.engine.registerSection(this.elementRef.nativeElement);
      this.destroyRef.onDestroy(cleanup);
    });
  }
}
