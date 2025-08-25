import { Directive, ElementRef, HostListener } from '@angular/core';
import { NG_VALIDATORS } from '@angular/forms';

@Directive({
  selector: '[appNoLeadingWhitespace]',
  standalone: true,
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: NoLeadingWhitespaceDirective,
      multi: true,
    },
  ],
})
export class NoLeadingWhitespaceDirective {

  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = this.el.nativeElement as HTMLInputElement;
    const trimmedValue = input.value.replace(/^\s+/, ''); 
    if (input.value !== trimmedValue) {
      input.value = trimmedValue;
      input.dispatchEvent(new Event('input')); 
    }
  }
}
