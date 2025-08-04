import { Component } from '@angular/core';
import {CommonModule} from '@angular/common'

@Component({
  selector: 'app-ex-switch',
  imports: [CommonModule],
  templateUrl: './ex-switch.html',
  styleUrl: './ex-switch.scss'
})
export class ExSwitch {
  day = 3;
}
