import { Component } from '@angular/core';
import { CommonModule  } from '@angular/common';

@Component({
  selector: 'app-eg-style',
  imports: [CommonModule],
  templateUrl: './eg-style.html',
  styleUrl: './eg-style.scss'
})
export class EgStyle {
  blue = '#00f'
  date = new Date();
}
