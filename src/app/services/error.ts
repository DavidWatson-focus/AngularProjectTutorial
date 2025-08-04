import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Error {
  constructor() {}

  printError(msg: string) {
    console.log(msg);
  }
}
