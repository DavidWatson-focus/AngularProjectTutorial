import { Component, Input, input, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './child.html',
  styleUrl: './child.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Child {
  // @Input() greet = "";
  greet1 = input("")

  @Output() changeValue = new EventEmitter<number>();
  counter = 0;

  changedValue() {
    this.counter = this.counter + 1;
    this.changeValue.emit(this.counter)
  }

  hybrid = true;
  nonhybrid = false;

  cars = ['Swift', 'baleno', 'fronx'];

  car = {name: 'Swift', power: 90, torque: 113};

  new_cars = [];

  cars_2=[
    {"name": "swift", "type": "hatchback", "price":810000},
    {"name": "dzire", "type": "hatchback", "price":880000},
    {"name": "ciaz", "type": "sedan", "price":1000000},
    {"name": "baleno", "type": "hatchback", "price":850000},
    {"name": "brezza", "type": "suv", "price":1400000},
    {"name": "fronx", "type": "hatchback", "price":1000000},
    {"name": "jimny", "type": "suv", "price":1300000}
  ];
  day = 3;
}
