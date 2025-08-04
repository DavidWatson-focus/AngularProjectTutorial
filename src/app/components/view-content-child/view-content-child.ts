import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { signal } from '@angular/core';
import { effect } from '@angular/core';

@Component({
  selector: 'app-view-content-child',
  imports: [],
  templateUrl: './view-content-child.html',
  styleUrl: './view-content-child.scss'
})

export class ViewContentChild {
  @Input() message: string = "";

  counter = signal(0);
  ngOnInit() {
    console.log( this.counter() );
    setInterval( this.increase.bind(this) , 1000);
  }

  increase() {
    this.counter.update(i=>i+1);
  }
  constructor() {
    effect(() => console.log(`Counter changed : ${this.counter()}`))
  }
}
