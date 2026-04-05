import { Directive, HostListener, ElementRef } from '@angular/core';

@Directive({
  selector: '[appDisableAfterClick]', 
  standalone: true
})
export class DisableAfterClickDirective {

  constructor(private el: ElementRef) {}

  @HostListener('click')
  onClick() {
    const button = this.el.nativeElement;

    button.disabled = true;
    button.textContent = 'Processing…';

    setTimeout(() => {
      button.disabled = false;
      button.textContent = 'Register';
    }, 3000);
  }
}