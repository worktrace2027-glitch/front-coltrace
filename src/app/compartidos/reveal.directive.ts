import {
  Directive, DestroyRef, ElementRef, afterNextRender, inject, input, numberAttribute, signal,
} from '@angular/core';

@Directive({
  selector: '[wtReveal]',
  host: {
    class: 'reveal',
    '[class.in]': 'visible()',
    '[style.transition-delay.ms]': 'retraso()',
  },
})
export class RevealDirective {
  readonly retraso = input(0, { alias: 'wtReveal', transform: (v: unknown) => numberAttribute(v, 0) });
  protected readonly visible = signal(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const io = new IntersectionObserver(
        entradas => {
          if (entradas.some(e => e.isIntersecting)) {
            this.visible.set(true);
            io.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      io.observe(el);
      destroyRef.onDestroy(() => io.disconnect());
    });
  }
}