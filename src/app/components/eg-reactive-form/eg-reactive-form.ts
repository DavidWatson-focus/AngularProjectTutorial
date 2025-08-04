import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { FormControl, FormArray, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';

import {FormBuilder} from '@angular/forms';

@Component({
  selector: 'app-eg-reactive-form',
  imports: [ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './eg-reactive-form.html',
  styleUrl: './eg-reactive-form.scss',
  // encapsulation: ViewEncapsulation.None
})
export class EgReactiveForm {
  title = "ngApp";

  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.minLength(3)]), pass: new FormControl(null, [Validators.required, Validators.minLength(6)])
  });

  loginUser() {
    console.log(this.loginForm.status);
    console.log(this.loginForm.value);
    console.log(this.loginForm.valid);
  };

  loginForm2: FormGroup;

  constructor(private fb: FormBuilder) {
    this.loginForm2 = this.fb.group({
      email: ['', [Validators.required, Validators.minLength(4)]],
      pass: ['', [Validators.required, Validators.minLength(6)]]
    })
  }

  setVal() { this.loginForm2.setValue({email:"aa@bb", pass: '1234'})}
  patchVal() { this.loginForm2.patchValue({email: "aa@bb"})}
}
