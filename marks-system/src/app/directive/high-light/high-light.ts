import { Directive,ElementRef,Renderer2, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighLight]',
})
export class HighLight {
  constructor(private el:ElementRef,private render:Renderer2){}

@HostListener('mouseenter')
onMouseEnter(){
  this.render.setStyle(this.el.nativeElement,"backgroundcolor","yellow")
  this.render.setStyle(this.el.nativeElement,"color","red")

}

}
