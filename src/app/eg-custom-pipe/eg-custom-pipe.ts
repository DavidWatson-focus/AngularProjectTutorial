import { Component } from '@angular/core';
import {CustomPipe} from '../pipes/custom-pipe';
import {SortPipe} from '../pipes/sort-pipe';

@Component({
  selector: 'app-eg-custom-pipe',
  imports: [CustomPipe, SortPipe],
  templateUrl: './eg-custom-pipe.html',
  styleUrl: './eg-custom-pipe.scss'
})
export class EgCustomPipe {
    cars=[
    {"name": "swift", "type": "hatchback", "price":810000},
    {"name": "dzire", "type": "hatchback", "price":880000},
    {"name": "ciaz", "type": "sedan", "price":1000000},
    {"name": "baleno", "type": "hatchback", "price":850000},
    {"name": "brezza", "type": "suv", "price":1400000},
    {"name": "fronx", "type": "hatchback", "price":1000000},
    {"name": "jimny", "type": "suv", "price":1300000}
  ];
}
