import { AfterViewInit, Directive, ElementRef, OnDestroy, inject, input } from '@angular/core';

@Directive({ selector: '[appReveal]', host: { class: 'reveal' } })
export class Reveal implements AfterViewInit, OnDestroy {
  readonly delay = input(0);

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngAfterViewInit() {
    this.el.style.transitionDelay = this.delay() + 'ms';
    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.el.classList.add('in');
      this.observer?.disconnect();
    }, { threshold: 0.15 });
    this.observer.observe(this.el);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
