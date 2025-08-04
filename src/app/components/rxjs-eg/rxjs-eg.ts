import { Component, ChangeDetectionStrategy } from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import { Input, Output, EventEmitter, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-rxjs-eg',
  standalone: true,
  imports: [],
  templateUrl: './rxjs-eg.html',
  styleUrl: './rxjs-eg.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RxjsEg {
  title = 'myApp';

  x = 0;
  data: any;

  ngOnInit() {
    this.x = 10;
    this.data = new BehaviorSubject(this.x);
  }

  changeTitle() {
    this.x = this.x + this.x;
    this.data.next(this.x);
  }

  @Input() input = 0;

  ngOnChangess(change: SimpleChanges) {
    console.log( change );
    console.log('change detected')
  }
}
