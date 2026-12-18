
import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

@Directive({
  selector: '[appTrendingMovie]',
  standalone: true
})
export class TrendingMovie {

  @Input() appTrendingMovie: number = 0;

  constructor(private element: ElementRef) {}

  ngOnChanges() {
    if (this.appTrendingMovie >= 8.5) {
      this.element.nativeElement.style.border = '3px solid #ffc107';
    } else {
      this.element.nativeElement.style.border = '1px solid #dee2e6';
    }
  }
}
