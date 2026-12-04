import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

@Directive({ selector: '[appCountUp]' })
export class CountUp implements AfterViewInit, OnDestroy {
  readonly appCountUp = input.required<number>();
  readonly suffix = input('');

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;
  private frame = 0;

  ngAfterViewInit() {
    this.el.textContent = '0' + this.suffix();
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      this.run();
    }, { threshold: 0.6 });
    this.observer.observe(this.el);
  }

  private run() {
    const to = this.appCountUp();
    const start = performance.now();
    const duration = 1500;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      this.el.textContent = Math.floor(to * p).toLocaleString('es-CO') + this.suffix();
      if (p < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
