import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class App {
  getData() {
    return "from service";
  }
}
