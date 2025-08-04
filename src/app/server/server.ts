import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-server',
  imports: [ FormsModule ],
  templateUrl: './server.html',
  styleUrl: './server.scss',
  // standalone: true
})
export class Server {
  title = 'ngApp';
  car = {name: "Swift", power: 90};
  align="right";
  hidden="display:block;"
  reverseString = function(x: string) {
    return x.split('').reverse().join('');
  }
  name = "";
  sayHi() {
    this.name = "Hello user"
  }
}
