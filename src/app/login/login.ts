import { Component } from '@angular/core';
import {Login} from './login.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginForm {
    model = new Login("", "", "", "", false);

    onSubmit(data:any) {
        console.log(data.value);
    }
}
